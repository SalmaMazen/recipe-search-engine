# 🦞 RecipeSearch — Multilingual Recipe Search Engine

A full-stack information retrieval system that lets users search through 13,500+ recipes in English, Arabic, and Spanish.

---

## 📸 Screenshots

![Home Page](screenshots/screenshot-home.png)
![Search Results](screenshots/screenshot-results.png)
![Recipe Detail](screenshots/screenshot-detail.png)

---

## 🔍 How It Works

The user types a query in any supported language. The system:
1. Translates the query to English if needed
2. Preprocesses it (tokenization, stopword removal, lemmatization)
3. Expands it using Word2Vec semantic embeddings
4. Searches the index using BM25 + RM3 relevance feedback
5. Returns ranked results translated back to the user's language
6. Handles typos using fuzzy matching (rapidfuzz)

---

## 🛠️ Tech Stack

| Layer           | Technology                                                |
|-----------------|-----------------------------------------------------------|
| IR Engine       | PyTerrier (BM25 + RM3)                                    |
| Query Expansion | Word2Vec (Gensim)                                         |
| Preprocessing   | NLTK (tokenization, stopwords, lemmatization)             |
| Backend         | Python, Flask                                             |
| Frontend        | React.js                                                  |
| Translation     | Google Translate (deep-translator)                        |
| Dataset         | 13,500+ recipes (Title, Ingredients, Instructions, Image) |

---

## 📊 Evaluation Results

Evaluated on 10 queries using Precision, Recall, F1 and retrieval speed:

| Query          | Precision | Recall |  F1   |  Time   |
|----------------|-----------|--------|-------|---------|
| chicken recipe |   0.450   |  0.205 | 0.281 | 0.0613s |
| garlic pasta   |   0.700   |  0.042 | 0.079 | 0.0350s |
| dessert        |   0.500   |  0.114 | 0.185 | 0.0306s |
| potato         |   0.950   |  0.018 | 0.035 | 0.0449s |
| vegan salad    |   0.050   |  0.500 | 0.091 | 0.0364s |
| beef stew      |   0.150   |  0.103 | 0.122 | 0.0363s |
| chocolate cake |   0.900   |  0.082 | 0.150 | 0.0396s |
| soup           |   0.450   |  0.018 | 0.035 | 0.0325s |
| grilled cheese |   0.450   |  0.065 | 0.114 | 0.0283s |
| pancakes       |   0.750   |  0.125 | 0.214 | 0.0491s |

---

## 📦 Dataset

This project uses the **Food Ingredients and Recipe Dataset with Images** from Kaggle.

🔗 [Download the dataset here](https://www.kaggle.com/datasets/pes12017000148/food-ingredients-and-recipe-dataset-with-images)

After downloading:
1. Place `recipes.csv` in the project root folder
2. Place the `Food Images` folder in the project root folder

Your folder structure should look like this:

```
recipe-search-engine/
├── app.py
├── recipes.csv          ← put it here
├── Food Images/         ← put it here
└── recipe-ui/
```

---

## ⚙️ Setup Instructions

### Prerequisites
Make sure you have these installed before starting:
- [Python 3.13](https://www.python.org/downloads/)
- [Node.js](https://nodejs.org/)
- [Java JDK 17](https://jdk.java.net/java-se-ri/17-MR1) — required by PyTerrier
- [Apache Maven](https://maven.apache.org/download.cgi) — required by PyTerrier

### Step 1 — Clone the repo
```
git clone https://github.com/SalmaMazen/recipe-search-engine.git
cd recipe-search-engine
```

### Step 2 — Set up Java and Maven
Extract both into a folder (e.g. `C:\DevTools`) and set environment variables:
```
$env:JAVA_HOME = "C:\DevTools\jdk-17"
$env:Path += ";C:\DevTools\jdk-17\bin;C:\DevTools\maven\bin"
```

### Step 3 — Install the PyTerrier plugin
```
git clone https://github.com/terrierteam/terrier-prf/
cd terrier-prf
mvn install
cd ..
```

### Step 4 — Install Python dependencies
```
pip install -r requirements.txt
```

### Step 5 — Install React dependencies
```
cd recipe-ui
npm install
cd ..
```

### Step 6 — Copy images for the UI
Copy the `Food Images` folder into `recipe-ui/public/` so it becomes:
```
recipe-ui/public/Food Images/
```

### Step 7 — Start the Flask server
Open a terminal and run:
```
python app.py
```
Wait for **READY** to appear before moving on.

### Step 8 — Start the React frontend
Open a second terminal and run:
```
cd recipe-ui
npm start
```

The app will open automatically at `http://localhost:3000`

> **Note:** The search index (`DatasetIndex/`) will be built automatically the first time you run `app.py`. This may take a few minutes.

---

## 📁 Project Structure

```
recipe-search-engine/
├── app.py                   # Flask API server
├── engine_evaluation.ipynb  # IR evaluation notebook
├── requirements.txt         # Python dependencies
├── recipes.csv              # Dataset (not included, see above)
├── Food Images/             # Recipe images (not included, see above)
└── recipe-ui/               # React frontend
    ├── public/
    │   ├── logo.svg
    │   └── favicon.svg
    └── src/
        └── App.js
```

---

## 🌍 Supported Languages
- 🇬🇧 English
- 🇸🇦 Arabic (with RTL support)
- 🇪🇸 Spanish
