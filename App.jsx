import React, { useState } from 'react';

const styles = {
  app: { fontFamily: 'Arial, sans-serif', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f6f7fb' },
  card: { width: '360px', maxWidth: '95%', background: 'white', borderRadius: '16px', boxShadow: '0 6px 20px rgba(20,20,50,0.08)', padding: '20px', textAlign: 'center' },
  title: { fontSize: '20px', marginBottom: '12px' },
  btn: { display: 'inline-block', padding: '12px 18px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontSize: '16px' },
  aisultanBtn: { background: '#2f80ed', color: 'white', marginTop: '12px' },
  backBtn: { background: '#eee', color: '#333', marginTop: '14px' },
  avatarWrap: { display: 'flex', justifyContent: 'center', marginTop: '18px' },
  caption: { marginTop: '10px', color: '#666' }
};

function Page1({ onTo2, onTo3 }){
  return (
    <div style={styles.card}>
      <div style={styles.title}>RemontKZ — Page 1</div>
      <p>Бұл беттен 2‑ші және 3‑ші беттерге өту керек.</p>
      <button aria-label="Айсұлтан батырмасы" style={{...styles.btn, ...styles.aisultanBtn}} onClick={onTo2}>
        Айсұлтан
      </button>
      <div style={styles.avatarWrap}>
        <button aria-label="Қара домалақ адам" onClick={onTo3} style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}>
          <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
            <circle cx="60" cy="60" r="50" fill="#111" />
            <path d="M40 74c6 8 34 8 40 0" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />
            <circle cx="45" cy="50" r="5" fill="#fff" />
            <circle cx="75" cy="50" r="5" fill="#fff" />
          </svg>
        </button>
      </div>
      <div style={styles.caption}><small>Айсұлтан батырмасын басса — Page 2. Қара домалақты басса — Page 3.</small></div>
    </div>
  );
}

function Page2({ onBack }){
  return (
    <div style={styles.card}>
      <div style={styles.title}>Page 2 — Айсұлтан</div>
      <p>Бұл 2‑ші бет. Мұнда Айсұлтанға қатысты контент болуы мүмкін.</p>
      <button style={{...styles.btn, ...styles.backBtn}} onClick={onBack}>Артқа</button>
    </div>
  );
}

function Page3({ onBack }){
  return (
    <div style={styles.card}>
      <div style={styles.title}>Page 3 — Қара домалақ адам</div>
      <p>Бұл 3‑ші бет. Қара домалақ адамның бейнесін басқанда келуге болады.</p>
      <button style={{...styles.btn, ...styles.backBtn}} onClick={onBack}>Артқа</button>
    </div>
  );
}

export default function App(){
  const [page, setPage] = useState(1);
  return (
    <div style={styles.app}>
      {page === 1 && <Page1 onTo2={() => setPage(2)} onTo3={() => setPage(3)} />}
      {page === 2 && <Page2 onBack={() => setPage(1)} />}
      {page === 3 && <Page3 onBack={() => setPage(1)} />}
    </div>
  );
}
