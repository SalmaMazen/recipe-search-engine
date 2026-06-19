import pandas as pd
import re
import os
import time
import nltk
from nltk.tokenize import WordPunctTokenizer
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from gensim.models import Word2Vec
from flask import Flask, request, jsonify
from flask_cors import CORS

nltk.download('stopwords', quiet=True)
nltk.download('wordnet', quiet=True)

import pyterrier as pt
if not pt.started():
    pt.init(boot_packages=["com.github.terrierteam:terrier-prf:-SNAPSHOT"])

from deep_translator import GoogleTranslator
from rapidfuzz import process
import warnings
warnings.filterwarnings("ignore") 

def clean_text(text):
    text = str(text).lower()
    text = re.sub(r'[^a-z\s]', '', text)
    stop_words = set(stopwords.words('english'))
    lemmatizer = WordNetLemmatizer()
    tokenizer = WordPunctTokenizer()
    tokens = tokenizer.tokenize(text)
    cleaned_tokens = []
    for word in tokens:
        if word not in stop_words:
            cleaned_tokens.append(lemmatizer.lemmatize(word))
    return cleaned_tokens

def fix_typos(tokens, vocabulary, threshold=80):
    fixed = []
    for token in tokens:
        if token in vocabulary:
            fixed.append(token)
        else:
            match = process.extractOne(token, vocabulary, score_cutoff=threshold)
            if match:
                fixed.append(match[0])
            else:
                fixed.append(token)
    return fixed

def expand_with_embeddings(query_tokens, w2v_model, topn=1):
    expanded_tokens = list(query_tokens)
    for word in query_tokens:
        if word in w2v_model.wv:
            similar_words = w2v_model.wv.most_similar(word, topn=topn)
            for sim_word, _ in similar_words:
                if sim_word not in expanded_tokens:
                    expanded_tokens.append(sim_word)
    return expanded_tokens

def run_system():
    df = pd.read_csv('recipes.csv')
    df['Full_Text'] = df['Title'].astype(str) + " " + df['Ingredients'].astype(str) + " " + df['Instructions'].astype(str)
    df['Processed_Text'] = df['Full_Text'].apply(clean_text)
    df['processed_string'] = df['Processed_Text'].apply(lambda x: " ".join(x))
    df['docno'] = df.index.astype(str)

    index_folder = os.path.abspath("DatasetIndex")
    if os.path.exists(index_folder) and os.path.exists(os.path.join(index_folder, "data.properties")):
        index = pt.IndexFactory.of(index_folder)
    else:
        indexer = pt.DFIndexer(index_folder, overwrite=True)
        index_ref = indexer.index(df["processed_string"], df["docno"])
        index = pt.IndexFactory.of(index_ref)

    bm25 = pt.BatchRetrieve(index, wmodel="BM25", num_results=100)
    rm3_expander = pt.rewrite.RM3(index, fb_terms=5, fb_docs=5)
    rm3_pipeline = bm25 >> rm3_expander >> bm25
    w2v_model = Word2Vec(sentences=df['Processed_Text'].tolist(), vector_size=100, window=5, min_count=1, sg=1)
    vocabulary = set(word for tokens in df['Processed_Text'] for word in tokens)
    return df, rm3_pipeline, w2v_model, vocabulary

def ui_search(query, df, search_pipeline, w2v_model, vocabulary, top_k=100):
    start_time = time.time()
    tokens = clean_text(query)
    tokens = fix_typos(tokens, vocabulary)
    tokens = expand_with_embeddings(tokens, w2v_model)    
    query_str = " ".join(tokens)
    if not query_str.strip():
        return [], 0.0
    results = search_pipeline.search(query_str)
    ui_results = []
    for _, row in results.head(top_k).iterrows():
        doc_idx = int(row['docno'])
        ui_results.append({
            "doc_id": doc_idx,
            "title": df['Title'].iloc[doc_idx],
            "snippet": df['Full_Text'].iloc[doc_idx][:150] + "...",
            "score": round(row['score'], 3)
        })
    execution_time = round(time.time() - start_time, 4)
    return ui_results, execution_time


app = Flask(__name__)
CORS(app)

df, pipeline, w2v_model, vocabulary = run_system()
print("READY")


@app.route('/search')
def search():
    query = request.args.get('q', '')
    if not query:
        return jsonify([])
    results, speed = ui_search(query, df, pipeline, w2v_model, vocabulary, top_k=16)
    
    enriched = []
    for r in results:
        row = df.iloc[r['doc_id']]
        enriched.append({
            "title": r['title'],
            "score": r['score'],
            "image_name": str(row['Image_Name']),
            "ingredients": str(row['Ingredients']),
            "instructions": str(row['Instructions']),
        })
    return jsonify(enriched)

@app.route('/translate', methods=['POST'])
def translate():
    data = request.json
    text = data.get('text', '')
    target_lang = data.get('target_lang', 'english')
    direction = data.get('direction', 'to_english')
    
    lang_codes = {'Arabic': 'ar', 'Spanish': 'es', 'english': 'en'}
    
    if direction == 'to_english':
        translated = GoogleTranslator(source='auto', target='en').translate(text)
    else:
        target_code = lang_codes.get(target_lang, 'en')
        translated = GoogleTranslator(source='en', target=target_code).translate(text)
    
    return jsonify({"translated": translated})

if __name__ == '__main__':
    app.run(port=5000)