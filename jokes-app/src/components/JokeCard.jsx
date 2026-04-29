// src/components/JokeCard.jsx

import { useState } from 'react';

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '36px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    textAlign: 'center',
    maxWidth: '600px',
    width: '100%',
    border: '2px solid transparent',
    transition: 'all 0.3s ease',
  },
  category: {
    display: 'inline-block',
    padding: '4px 14px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
    marginBottom: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  jokeText: {
    fontSize: '22px',
    color: '#1e293b',
    lineHeight: '1.6',
    marginBottom: '16px',
    fontWeight: '500',
  },
  delivery: {
    fontSize: '20px',
    color: '#7c3aed',
    lineHeight: '1.6',
    fontWeight: 'bold',
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '2px dashed #e9d5ff',
  },
  actions: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '28px',
    flexWrap: 'wrap',
    fontFamily: 'Arial, sans-serif',
  },
  actionBtn: {
    padding: '10px 20px',
    borderRadius: '10px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.2s',
  },
  flag: {
    display: 'inline-block',
    padding: '4px 10px',
    backgroundColor: '#fef9c3',
    color: '#854d0e',
    borderRadius: '8px',
    fontSize: '12px',
    fontFamily: 'Arial, sans-serif',
    marginBottom: '12px',
  },
};

// Kategoriya ranglari
const CATEGORY_COLORS = {
  Programming: { bg: '#eff6ff', color: '#1d4ed8' },
  Misc: { bg: '#f0fdf4', color: '#15803d' },
  Dark: { bg: '#1e1e2e', color: '#c084fc' },
  Pun: { bg: '#fff7ed', color: '#c2410c' },
  Spooky: { bg: '#1e293b', color: '#94a3b8' },
  Christmas: { bg: '#fef2f2', color: '#dc2626' },
  Any: { bg: '#f5f3ff', color: '#7c3aed' },
};

function JokeCard({
  joke,
  isFavorite,
  onToggleFavorite,
  onCopy,
  onReact,
  reaction
}) {
  const [copied, setCopied] = useState(false);

  if (!joke) return null;

  const catColor = CATEGORY_COLORS[joke.category] || CATEGORY_COLORS['Any'];

  const text = joke.type === 'single'
    ? joke.joke
    : `${joke.setup}\n— ${joke.delivery}`;

  // Nusxalash
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onCopy(text);
    }
  }

  // ✅ MASHQ 1 — ULASHISH
  function handleShare() {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`
    );
  }

  return (
    <div style={{
      ...styles.card,
      borderColor: isFavorite ? '#f59e0b' : 'transparent',
    }}>

      {/* KATEGORIYA */}
      <span style={{ ...styles.category, ...catColor }}>
        {joke.category}
      </span>

      {/* FLAG */}
      {joke.flags && Object.entries(joke.flags)
        .filter(([, value]) => value === true)
        .map(([key]) => (
          <div key={key} style={styles.flag}>
            ⚠️ {key}
          </div>
        ))
      }

      {/* HAZIL */}
      {joke.type === 'single' ? (
        <div style={styles.jokeText}>{joke.joke}</div>
      ) : (
        <>
          <div style={styles.jokeText}>{joke.setup}</div>
          <div style={styles.delivery}>💡 {joke.delivery}</div>
        </>
      )}

      {/* TUGMALAR */}
      <div style={styles.actions}>

        <button
          style={{
            ...styles.actionBtn,
            backgroundColor: isFavorite ? '#fef3c7' : '#f8fafc',
            color: isFavorite ? '#d97706' : '#64748b',
          }}
          onClick={onToggleFavorite}
        >
          {isFavorite ? '❤️ Sevimli' : '🤍 Sevimlilarga'}
        </button>

        <button
          style={{
            ...styles.actionBtn,
            backgroundColor: copied ? '#dcfce7' : '#f8fafc',
            color: copied ? '#16a34a' : '#64748b',
          }}
          onClick={handleCopy}
        >
          {copied ? '✅ Nusxalandi!' : '📋 Nusxalash'}
        </button>

        {/* ✅ ULASHISH */}
        <button
          style={styles.actionBtn}
          onClick={handleShare}
        >
          🐦 Ulashish
        </button>

      </div>

      {/* ✅ MASHQ 3 — REAKSIYA */}
      <div style={{ marginTop: '20px' }}>
        {['😂','😄','😐','😑'].map(r => (
          <button
            key={r}
            onClick={() => onReact(r)}
            style={{
              fontSize: '20px',
              margin: '4px',
              background: reaction === r ? '#ddd' : 'transparent',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            {r}
          </button>
        ))}
      </div>

    </div>
  );
}

export default JokeCard;