import { useState } from 'react'; 
import './App.css';
import Intro from './components/Intro';
import Profile from './components/Profile';
import Game from './components/Game';

export default function App() {
  const [page, setPage] = useState('intro');

  return (
    <div className="container">
      <nav className="nav">
  <button 
    className={page === 'intro' ? 'active' : ''} 
    onClick={() => setPage('intro')}
  >
    網站介紹
  </button>
  <button 
    className={page === 'profile' ? 'active' : ''} 
    onClick={() => setPage('profile')}
  >
    個人簡介
  </button>
  <button 
    className={page === 'game' ? 'active' : ''} 
    onClick={() => setPage('game')}
  >
    小遊戲
  </button>
</nav>

      <main className="content">
        {page === 'intro' && <Intro />}
        {page === 'profile' && <Profile />}
        {page === 'game' && <Game />}
      </main>
      
      <footer className="footer">
        <p>© 2026 范權榮 | NQU 國立金門大學 | React + TypeScript Midterm Project</p>
      </footer>
    </div>
  );
}