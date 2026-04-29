// src/components/JokesApp.jsx

import { useState, useEffect } from 'react';
import JokeCard from './JokeCard';

const CATEGORIES = ['Any', 'Programming', 'Misc', 'Pun', 'Spooky', 'Christmas'];

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px 20px',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    fontSize: '42px',
    color: 'white',
    textAlign: 'center',
    margin: '0 0 6px',
    textShadow: '0 2px 10px rgba(0,0,0,0.2)',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    marginBottom: '32px',
    fontSize: '15px',
  },
  controls: {
    display: 'flex',
    gap: '10px',
    marginBottom: '28px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  catBtn: {
    padding: '8px 18px',
    borderRadius: '20px',
    border: '2px solid rgba(255,255,255,0.3)',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 'bold',
    transition: 'all 0.2s',
    backgroundColor: 'transparent',
    color: 'white',
  },
  catBtnActive: {
    backgroundColor: 'white',
    color: '#7c3aed',
    border: '2px solid white',
  },
  cardWrapper: {
    width: '100%',
    maxWidth: '600px',
    display: 'flex',
    justifyContent: 'center',
    minHeight: '200px',
  },
  nextBtn: {
    marginTop: '24px',
    padding: '16px 40px',
    backgroundColor: 'white',
    color: '#7c3aed',
    border: 'none',
    borderRadius: '14px',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
    transition: 'all 0.2s',
  },
  loading: {
    color: 'white',
    fontSize: '24px',
    padding: '60px',
  },
  error: {
    backgroundColor: 'rgba(239,68,68,0.2)',
    color: 'white',
    padding: '20px 30px',
    borderRadius: '14px',
    textAlign: 'center',
    marginBottom: '20px',
  },
  counter: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: '13px',
    marginTop: '16px',
  },
  favoritesSection: {
    marginTop: '48px',
    width: '100%',
    maxWidth: '700px',
  },
  favTitle: {
    color: 'white',
    fontSize: '22px',
    marginBottom: '16px',
    textAlign: 'center',
  },
  favItem: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: '12px',
    padding: '16px 20px',
    marginBottom: '10px',
    color: 'white',
    fontSize: '14px',
    lineHeight: '1.6',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '10px',
    backdropFilter: 'blur(4px)',
  },
  removeBtn: {
    background: 'none',
    border: 'none',
    color: 'rgba(255,255,255,0.5)',
    cursor: 'pointer',
    fontSize: '18px',
    flexShrink: 0,
  },
};

function JokesApp() {

  // ── ORIGINAL STATE'LAR ─────────────────────────
  const [joke, setJoke] = useState(null);
  const [category, setCategory] = useState('Any');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [jokeCount, setJokeCount] = useState(0);

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('joke-favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [showFavorites, setShowFavorites] = useState(false);

  // ✅ MASHQ 2 — 10 TA HAZIL
  const [jokesList, setJokesList] = useState([]);
  const [index, setIndex] = useState(0);

  // ✅ MASHQ 3 — REAKSIYA
  const [reactions, setReactions] = useState({});

  // ── FETCH ─────────────────────────
  async function fetchJoke(cat) {
    setLoading(true);
    setError('');

    const selectedCat = cat || category;

    try {
      const response = await fetch(
        `https://v2.jokeapi.dev/joke/${selectedCat}?amount=10&blacklistFlags=nsfw,racist,sexist&lang=en`
      );

      if (!response.ok) throw new Error('Hazil olib bo\'lmadi');

      const data = await response.json();

      const list = data.jokes || [data];

      setJokesList(list);
      setIndex(0);
      setJoke(list[0]);
      setJokeCount(prev => prev + 1);

    } catch (err) {
      setError('😢 ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchJoke();
  }, []);

  useEffect(() => {
    localStorage.setItem('joke-favorites', JSON.stringify(favorites));
  }, [favorites]);

  // ── NAVIGATION ─────────────────────────
  function nextJoke() {
    if (index < jokesList.length - 1) {
      const i = index + 1;
      setIndex(i);
      setJoke(jokesList[i]);
    }
  }

  function prevJoke() {
    if (index > 0) {
      const i = index - 1;
      setIndex(i);
      setJoke(jokesList[i]);
    }
  }

  // ── FAVORITE ─────────────────────────
  function toggleFavorite() {
    if (!joke) return;

    const text = joke.type === 'single'
      ? joke.joke
      : `${joke.setup} — ${joke.delivery}`;

    setFavorites(prev => {
      const isAlready = prev.some(f => f.id === joke.id);
      return isAlready
        ? prev.filter(f => f.id !== joke.id)
        : [...prev, { id: joke.id, text, category: joke.category }];
    });
  }

  function handleCategoryChange(cat) {
    setCategory(cat);
    fetchJoke(cat);
  }

  function removeFavorite(id) {
    setFavorites(prev => prev.filter(f => f.id !== id));
  }

  const isFavorite = joke ? favorites.some(f => f.id === joke.id) : false;

  // ✅ REAKSIYA
  function handleReact(r) {
    setReactions(prev => ({
      ...prev,
      [joke.id]: r
    }));
  }

  // ── RENDER ─────────────────────────
  return (
    <div style={styles.page}>

      <h1 style={styles.title}>😂 Hazillar Generatori</h1>
      <p style={styles.subtitle}>
        Har kuni yangi hazil — kayfiyatingizni ko'taring!
      </p>

      <div style={styles.controls}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            style={{
              ...styles.catBtn,
              ...(category === cat ? styles.catBtnActive : {}),
            }}
            onClick={() => handleCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {error && <div style={styles.error}>{error}</div>}

      <div style={styles.cardWrapper}>
        {loading ? (
          <div style={styles.loading}>😄 Hazil yuklanmoqda...</div>
        ) : (
          <JokeCard
            joke={joke}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            onCopy={() => {}}
            onReact={handleReact}
            reaction={reactions[joke?.id]}
          />
        )}
      </div>

      {/* ✅ INDEX */}
      <div style={styles.counter}>
        {index + 1} / {jokesList.length}
      </div>

      {/* ✅ NAV BUTTONS */}
      <div style={{ marginTop: '10px' }}>
        <button style={styles.nextBtn} onClick={prevJoke}>⬅ Oldingi</button>
        <button style={styles.nextBtn} onClick={nextJoke}>Keyingi ➡</button>
      </div>

      <div style={styles.counter}>
        Bugun {jokeCount} ta hazil ko'rdingiz 🎉
      </div>

      {/* FAVORITES (ASLI O'ZGARMAGAN) */}
      {favorites.length > 0 && (
        <div style={styles.favoritesSection}>

          <button
            style={{
              ...styles.catBtn,
              border: '2px solid white',
              marginBottom: '16px',
              display: 'block',
              margin: '0 auto 16px',
            }}
            onClick={() => setShowFavorites(!showFavorites)}
          >
            ❤️ Sevimlilar ({favorites.length}) {showFavorites ? '▲' : '▼'}
          </button>

          {showFavorites && (
            <>
              <div style={styles.favTitle}>❤️ Sevimli Hazillarim</div>
              {favorites.map(fav => (
                <div key={fav.id} style={styles.favItem}>
                  <div>
                    <span style={{
                      fontSize: '11px',
                      backgroundColor: 'rgba(255,255,255,0.15)',
                      padding: '2px 8px',
                      borderRadius: '10px',
                      display: 'inline-block',
                      marginBottom: '6px',
                    }}>
                      {fav.category}
                    </span>
                    <div>{fav.text}</div>
                  </div>
                  <button
                    style={styles.removeBtn}
                    onClick={() => removeFavorite(fav.id)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </>
          )}
        </div>
      )}

    </div>
  );
}

export default JokesApp;