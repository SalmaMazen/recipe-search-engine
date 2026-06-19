import { useState, useCallback, useEffect } from "react";

const translations = {
  en: {
    name: "English",
    dir: "ltr",
    searchPlaceholder: "Search recipes… e.g. chicken, pasta, dessert",
    searchBtn: "Search",
    resultsFor: (q) => `Results for "${q}"`,
    noResults: "No recipes found. Try a different keyword.",
    loading: "Searching…",
    translating: "Please wait…",
    backBtn: "← Back to search",
    ingredients: "Ingredients",
    instructions: "Instructions",
    score: "Relevance",
    noImage: "No image available",
  },
  ar: {
    name: "العربية",
    dir: "rtl",
    searchPlaceholder: "ابحث عن وصفات… مثلاً: دجاج، معكرونة، حلويات",
    searchBtn: "بحث",
    resultsFor: (q) => `نتائج البحث عن "${q}"`,
    noResults: "لم يتم العثور على وصفات. جرّب كلمة مختلفة.",
    loading: "جارٍ البحث…",
    translating: "يرجى الانتظار…",
    backBtn: "→ العودة إلى البحث",
    ingredients: "المكوّنات",
    instructions: "طريقة التحضير",
    score: "الصلة",
    noImage: "لا تتوفر صورة",
  },
  es: {
    name: "Español",
    dir: "ltr",
    searchPlaceholder: "Busca recetas… p.ej. pollo, pasta, postre",
    searchBtn: "Buscar",
    resultsFor: (q) => `Resultados para "${q}"`,
    noResults: "No se encontraron recetas. Intenta con otra palabra.",
    loading: "Buscando…",
    translating: "Por favor espera…",
    backBtn: "← Volver a la búsqueda",
    ingredients: "Ingredientes",
    instructions: "Instrucciones",
    score: "Relevancia",
    noImage: "Sin imagen disponible",
  },
};

const COLORS = {
  primary: "#EDE79D",
  primaryDark: "#C9C36A",
  primaryDarker: "#9E9940",
  bg: "#FDFCF0",
  surface: "#FBF8E8",
  border: "#E0DA8A",
  text: "#3D3A1A",
  textMuted: "#7A7540",
  accent: "#6B6520",
  cardHover: "#F5F2D0",
};

const IMG_BASE = "/Food Images/";

function RecipeImage({ imageName, title, style = {} }) {
  const [err, setErr] = useState(false);
  const src = `${IMG_BASE}${imageName}.jpg`;
  if (err || !imageName) {
    return (
      <div
        style={{
          width: "100%",
          aspectRatio: "4/3",
          background: `linear-gradient(135deg, ${COLORS.primary}55 0%, ${COLORS.primaryDark}33 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          ...style,
        }}
      >
        <span style={{ fontSize: 40, opacity: 0.5 }}>🍽</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={title}
      onError={() => setErr(true)}
      style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block", ...style }}
    />
  );
}

function LogoPlaceholder() {
  return (
    <img
      src="/logo.svg"
      alt="logo"
      style={{
        width: 52,
        height: 52,
        objectFit: "contain",
      }}
    />
  );
}

function LanguageSwitcher({ lang, setLang }) {
  return (
    <div style={{ display: "flex", gap: 6 }}>
      {Object.entries(translations).map(([code, t]) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          style={{
            padding: "4px 10px",
            borderRadius: 20,
            border: `1.5px solid ${lang === code ? COLORS.primaryDarker : COLORS.border}`,
            background: lang === code ? COLORS.primary : "transparent",
            color: lang === code ? COLORS.accent : COLORS.textMuted,
            fontWeight: lang === code ? 600 : 400,
            fontSize: 13,
            cursor: "pointer",
            transition: "all 0.18s",
            fontFamily: code === "ar" ? "Arial, sans-serif" : "inherit",
          }}
        >
          {t.name}
        </button>
      ))}
    </div>
  );
}


function SearchBar({ t, onSearch, loading }) {
  const [q, setQ] = useState("");

  const handleSubmit = () => {
    if (q.trim()) onSearch(q.trim());
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width="100%" viewBox="0 0 680 360" style={{ overflow: "visible", maxWidth: 680 }}>
        <style>{`
          .sh { fill: #D94F2B; }
          .shd { fill: #B83A1A; }
          .shl { fill: #E8663D; }
          .cl { fill: #C94020; }
          .cld { fill: #A32E10; }
          .ant { fill: none; stroke: #B83A1A; stroke-width: 4; stroke-linecap: round; }
          .leg { fill: #C94020; }
        `}</style>
        <path className="ant" d="M 268 68 Q 200 30 155 10"/>
        <path className="ant" d="M 412 68 Q 480 30 525 10"/>
        <circle fill="#B83A1A" cx="155" cy="10" r="5"/>
        <circle fill="#B83A1A" cx="525" cy="10" r="5"/>
        <path className="ant" strokeWidth="2.5" d="M 255 75 Q 215 45 195 25"/>
        <path className="ant" strokeWidth="2.5" d="M 425 75 Q 465 45 485 25"/>
        <rect className="sh" x="145" y="65" width="390" height="110" rx="55"/>
        <rect className="shl" x="158" y="72" width="200" height="35" rx="20"/>
        <path fill="none" stroke="#B83A1A" strokeWidth="2" d="M 280 68 L 280 172"/>
        <path fill="none" stroke="#B83A1A" strokeWidth="2" d="M 340 65 L 340 175"/>
        <path fill="none" stroke="#B83A1A" strokeWidth="2" d="M 400 68 L 400 172"/>
        <rect className="sh"  x="285" y="170" width="110" height="36" rx="14"/>
        <rect className="sh"  x="295" y="202" width="90"  height="32" rx="12"/>
        <rect className="sh"  x="308" y="230" width="64"  height="28" rx="10"/>
        <rect className="shd" x="318" y="254" width="44"  height="22" rx="8"/>
        <path fill="none" stroke="#B83A1A" strokeWidth="1.5" d="M 288 204 Q 340 200 392 204"/>
        <path fill="none" stroke="#B83A1A" strokeWidth="1.5" d="M 298 232 Q 340 228 382 232"/>
        <ellipse className="shd" cx="340" cy="288" rx="30" ry="20"/>
        <ellipse className="sh"  cx="340" cy="285" rx="20" ry="13"/>
        <ellipse className="shd" cx="297" cy="280" rx="26" ry="16" transform="rotate(-25 297 280)"/>
        <ellipse className="sh"  cx="295" cy="277" rx="17" ry="11" transform="rotate(-25 295 277)"/>
        <ellipse className="shd" cx="272" cy="265" rx="20" ry="13" transform="rotate(-45 272 265)"/>
        <ellipse className="sh"  cx="270" cy="263" rx="13" ry="8"  transform="rotate(-45 270 263)"/>
        <ellipse className="shd" cx="383" cy="280" rx="26" ry="16" transform="rotate(25 383 280)"/>
        <ellipse className="sh"  cx="385" cy="277" rx="17" ry="11" transform="rotate(25 385 277)"/>
        <ellipse className="shd" cx="408" cy="265" rx="20" ry="13" transform="rotate(45 408 265)"/>
        <ellipse className="sh"  cx="410" cy="263" rx="13" ry="8"  transform="rotate(45 410 263)"/>
        <path className="leg" d="M 210 158 Q 195 180 185 205 Q 183 211 190 212 Q 196 213 199 207 Q 208 184 220 163 Z"/>
        <path className="leg" d="M 250 168 Q 238 192 232 218 Q 230 225 237 225 Q 243 225 246 218 Q 251 194 260 172 Z"/>
        <path className="leg" d="M 470 158 Q 485 180 495 205 Q 497 211 490 212 Q 484 213 481 207 Q 472 184 460 163 Z"/>
        <path className="leg" d="M 430 168 Q 442 192 448 218 Q 450 225 443 225 Q 437 225 434 218 Q 429 194 420 172 Z"/>
        <path className="cl"  d="M 148 100 Q 100 90 72 78 Q 58 72 55 82 Q 52 92 65 98 Q 78 104 95 100 Q 110 97 145 110 Z"/>
        <path className="cl"  d="M 72 78 Q 48 62 32 55 Q 20 50 18 60 Q 16 70 28 75 Q 40 80 55 80 Z"/>
        <path className="cld" d="M 65 98 Q 42 98 25 92 Q 13 88 14 98 Q 15 108 28 110 Q 42 112 58 106 Q 65 103 65 98 Z"/>
        <path className="cl"  d="M 532 100 Q 580 90 608 78 Q 622 72 625 82 Q 628 92 615 98 Q 602 104 585 100 Q 570 97 535 110 Z"/>
        <path className="cl"  d="M 608 78 Q 632 62 648 55 Q 660 50 662 60 Q 664 70 652 75 Q 640 80 625 80 Z"/>
        <path className="cld" d="M 615 98 Q 638 98 655 92 Q 667 88 666 98 Q 665 108 652 110 Q 638 112 622 106 Q 615 103 615 98 Z"/>
      </svg>

      <div style={{
        marginTop: "-265px",  
        width: 360,
        display: "flex",
        alignItems: "center",
        gap: 8,
        background: "#fff",
        border: `2px solid ${COLORS.border}`,
        borderRadius: 32,
        padding: "10px 16px",
        boxSizing: "border-box",
        position: "relative",
        zIndex: 10,
        boxShadow: `0 2px 12px ${COLORS.primary}44`,
      }}>
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder={t.searchPlaceholder}
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            fontSize: 15,
            background: "transparent",
            color: COLORS.text,
            fontFamily: "Georgia, serif",
            direction: t.dir,
            textAlign: t.dir === "rtl" ? "right" : "left",
          }}
        />
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            background: COLORS.primaryDark,
            border: "none",
            borderRadius: "50%",
            width: 32,
            height: 32,
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
            color: "#fff",
            fontWeight: 700,
            fontSize: 16,
            flexShrink: 0,
          }}
        >
          {loading ? "…" : "🔍"}
        </button>
      </div>
    </div>
  );
}


function RecipeCard({ recipe, t, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={() => onClick(recipe)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? COLORS.cardHover : "#fff",
        border: `1.5px solid ${hovered ? COLORS.primaryDark : COLORS.border}`,
        borderRadius: 16,
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.2s",
        transform: hovered ? "translateY(-3px)" : "none",
        boxShadow: hovered
          ? `0 8px 24px ${COLORS.primary}55`
          : `0 2px 8px ${COLORS.primary}22`,
      }}
    >
      <div style={{ overflow: "hidden" }}>
        <RecipeImage
          imageName={recipe.Image_Name}
          title={recipe.Title}
          style={{
            transform: hovered ? "scale(1.04)" : "scale(1)",
            transition: "transform 0.3s",
          }}
        />
      </div>
      <div style={{ padding: "12px 14px 14px" }}>
        <p
          style={{
            margin: 0,
            fontSize: 14,
            fontWeight: 600,
            color: COLORS.text,
            lineHeight: 1.4,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            direction: t.dir,
            textAlign: t.dir === "rtl" ? "right" : "left",
            fontFamily: t.dir === "rtl" ? "'Noto Sans Arabic', sans-serif" : "Georgia, serif",
          }}
        >
          {recipe.Title}
        </p>
        <p
          style={{
            margin: "6px 0 0",
            fontSize: 11,
            color: COLORS.textMuted,
            direction: t.dir,
            textAlign: t.dir === "rtl" ? "right" : "left",
          }}
        >
          {t.score}: {recipe.score}
        </p>
      </div>
    </div>
  );
}

function DetailPage({ recipe, t, onBack, loading }) {
  let ingredients = [];
  try {
    ingredients = JSON.parse(recipe.Ingredients.replace(/'/g, '"'));
  } catch {
    ingredients = recipe.Ingredients
      .replace(/^\[|\]$/g, '')
      .split(/،|,/)
      .map(s => s.trim())
      .filter(Boolean);
  }

  const instructions = (recipe.Instructions || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div
      style={{
        maxWidth: 780,
        margin: "0 auto",
        padding: "0 0 60px",
        direction: t.dir,
        position: "relative",
      }}
    >
      {loading && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(253, 252, 240, 0.85)",
            display: "flex",
            alignItems: "flex-start",
            paddingTop: 100,
            justifyContent: "center",
            zIndex: 50,
            borderRadius: 20,
          }}
        >
          <p
            style={{
              fontSize: 16,
              color: COLORS.textMuted,
              fontWeight: 600,
            }}
          >
            {t.translating}
          </p>
        </div>
      )}
      <button
        onClick={onBack}
        style={{
          background: "transparent",
          border: `1.5px solid ${COLORS.border}`,
          color: COLORS.textMuted,
          padding: "8px 18px",
          borderRadius: 24,
          cursor: "pointer",
          fontSize: 14,
          marginBottom: 24,
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          transition: "all 0.15s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = COLORS.primary;
          e.currentTarget.style.color = COLORS.accent;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.color = COLORS.textMuted;
        }}
      >
        {t.backBtn}
      </button>

      <div
        style={{
          background: "#fff",
          borderRadius: 20,
          border: `1.5px solid ${COLORS.border}`,
          overflow: "hidden",
          boxShadow: `0 4px 24px ${COLORS.primary}33`,
        }}
      >
        <div style={{ position: "relative" }}>
          <RecipeImage
            imageName={recipe.Image_Name}
            title={recipe.Title}
            style={{ aspectRatio: "16/9", maxHeight: 360 }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background: "linear-gradient(transparent, rgba(0,0,0,0.55))",
              padding: "40px 28px 20px",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 26,
                fontWeight: 700,
                color: "#fff",
                lineHeight: 1.3,
                textShadow: "0 1px 4px rgba(0,0,0,0.4)",
                textAlign: t.dir === "rtl" ? "right" : "left",
                fontFamily: t.dir === "rtl" ? "'Noto Sans Arabic', sans-serif" : "Georgia, serif",
              }}
            >
              {recipe.Title}
            </h1>
          </div>
        </div>

        <div style={{ padding: "28px 32px" }}>
          <section style={{ marginBottom: 32 }}>
            <h2
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: COLORS.accent,
                marginBottom: 14,
                paddingBottom: 8,
                borderBottom: `2px solid ${COLORS.primary}`,
                textAlign: t.dir === "rtl" ? "right" : "left",
                fontFamily: t.dir === "rtl" ? "'Noto Sans Arabic', sans-serif" : "Georgia, serif",
              }}
            >
              {t.ingredients}
            </h2>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                gap: "8px 20px",
              }}
            >
              {ingredients.map((ing, i) => (
                <li
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 8,
                    fontSize: 14,
                    color: COLORS.text,
                    lineHeight: 1.5,
                    direction: t.dir,
                    fontFamily: t.dir === "rtl" ? "'Noto Sans Arabic', sans-serif" : "Georgia, serif",
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: COLORS.primaryDark,
                      flexShrink: 0,
                      marginTop: 6,
                    }}
                  />
                  {ing}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: COLORS.accent,
                marginBottom: 14,
                paddingBottom: 8,
                borderBottom: `2px solid ${COLORS.primary}`,
                textAlign: t.dir === "rtl" ? "right" : "left",
              }}
            >
              {t.instructions}
            </h2>
            <ol
              style={{
                padding: t.dir === "rtl" ? "0 20px 0 0" : "0 0 0 20px",
                margin: 0,
              }}
            >
              {instructions.map((step, i) => (
                <li
                  key={i}
                  style={{
                    fontSize: 14,
                    color: COLORS.text,
                    lineHeight: 1.75,
                    marginBottom: 12,
                    direction: t.dir,
                    textAlign: t.dir === "rtl" ? "right" : "left",
                    fontFamily: t.dir === "rtl" ? "'Noto Sans Arabic', sans-serif" : "Georgia, serif",

                  }}
                >
                  {step}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [query, setQuery] = useState("");
  const [rawResults, setRawResults] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const t = translations[lang];

  const translateText = async (text, targetLang, direction) => {
    const response = await fetch("http://localhost:5000/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, target_lang: targetLang, direction }),
    });
    const data = await response.json();
    return data.translated;
  };

const translateResults = useCallback(
    async (englishResults, targetLangCode) => {
      if (targetLangCode === "en" || englishResults.length === 0) {
        return englishResults;
      }
      const langNames = { ar: "Arabic", es: "Spanish" };
      const targetLang = langNames[targetLangCode];
      return Promise.all(
        englishResults.map(async (item) => {
          const [title, ingredients, instructions] = await Promise.all([
            translateText(item.Title, targetLang, "from_english"),
            translateText(item.Ingredients, targetLang, "from_english"),
            translateText(item.Instructions, targetLang, "from_english"),
          ]);
          return { ...item, Title: title, Ingredients: ingredients, Instructions: instructions };
        })
      );
    },
    []
  );

  const handleSearch = useCallback(
    async (q) => {
      setLoading(true);
      setSearched(false);
      setSelectedIndex(null);
      setQuery(q);

      try {
        let searchQuery = q;
        if (lang !== "en") {
          searchQuery = await translateText(q, "english", "to_english");
        }

        const response = await fetch(
          `http://localhost:5000/search?q=${encodeURIComponent(searchQuery)}`
        );
        const parsed = await response.json();

        const english = parsed.map((item) => ({
          Title: item.title,
          Image_Name: item.image_name,
          Ingredients: item.ingredients,
          Instructions: item.instructions,
          score: item.score,
        }));

        setRawResults(english);
        const displayResults = await translateResults(english, lang);
        setResults(displayResults);
      } catch (e) {
        console.error(e);
        setRawResults([]);
        setResults([]);
      } finally {
        setLoading(false);
        setSearched(true);
      }
    },
    [lang, translateResults]
  );

  useEffect(() => {
    if (!searched || rawResults.length === 0) return;
    let cancelled = false;
    setLoading(true);
    translateResults(rawResults, lang)
      .then((translated) => {
        if (!cancelled) setResults(translated);
      })
      .catch((e) => console.error(e))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.bg,
        fontFamily: "'Georgia', serif",
        color: COLORS.text,
      }}
    >
      <header
        style={{
          background: "#fff",
          borderBottom: `2px solid ${COLORS.primary}`,
          padding: "0 24px",
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: `0 2px 16px ${COLORS.primary}33`,
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            height: 68,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              cursor: "pointer",
            }}
            onClick={() => {
              setSelectedIndex(null);
              setSearched(false);
              setResults([]);
            }}
          >
            <LogoPlaceholder />
            <div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.accent,
                  lineHeight: 1.1,
                }}
              >
                RecipeSearch
              </div>
              <div style={{ fontSize: 11, color: COLORS.textMuted }}>
                {t.appTagline}
              </div>
            </div>
          </div>
          <LanguageSwitcher lang={lang} setLang={setLang} />
        </div>
      </header>

      <main style={{ padding: "40px 24px" }}>
        {selectedIndex !== null && results[selectedIndex] ? (
          <DetailPage
            recipe={results[selectedIndex]}
            t={t}
            loading={loading}
            onBack={() => setSelectedIndex(null)}
          />
        ) : (
          <>
            {!searched && (
              <div
                style={{
                  textAlign: "center",
                  marginBottom: 40,
                  padding: "20px 0",
                }}
              >
                <h1
                  style={{
                    fontSize: 32,
                    fontWeight: 700,
                    color: COLORS.accent,
                    margin: "0 0 8px",
                  }}
                >
                  {t.appTagline}
                </h1>
                <p
                  style={{
                    color: COLORS.textMuted,
                    fontSize: 15,
                    margin: "0 0 32px",
                  }}
                >
                  {t.tryExamples}
                </p>
              </div>
            )}

            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <SearchBar t={t} onSearch={handleSearch} loading={loading} />

              {loading && (
                <p
                  style={{
                    textAlign: "center",
                    color: COLORS.textMuted,
                    marginTop: 20,
                    fontSize: 15,
                  }}
                >
                  {t.loading}
                </p>
              )}

              {searched && !loading && (
                <div style={{ marginTop: 36 }}>
                  <p
                    style={{
                      color: COLORS.textMuted,
                      fontSize: 14,
                      marginBottom: 20,
                      direction: t.dir,
                    }}
                  >
                    {results.length > 0
                      ? t.resultsFor(query)
                      : t.noResults}
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(210px, 1fr))",
                      gap: 20,
                    }}
                  >
                    {results.map((r, i) => (
                      <RecipeCard
                        key={i}
                        recipe={r}
                        t={t}
                        onClick={() => setSelectedIndex(i)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
