export default function Intro() {
  return (
    <div className="fade-in">
      <header style={{ marginBottom: '40px' }}>
        <h1>🌐 網站開發架構與設計願景 (System Overview)</h1>
        <p style={{ fontSize: '1.2rem', color: '#fff', opacity: 0.9 }}>
          這是一個結合了現代前端技術棧（React + TypeScript）與沉浸式使用者介面的互動式專案。
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        {/* 左側：開發背景 */}
        <section className="glass-inner" style={{ padding: '25px', borderRadius: '20px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <h3 style={{ color: 'var(--primary)', marginTop: 0 }}>🚀 開發技術堆棧 (Tech Stack)</h3>
          <p>本專案核心採用 <strong>Vite 5.0</strong> 作為建置引擎，並深度整合以下技術：</p>
          <ul>
            <li><strong>React 18:</strong> 利用聲明式 UI 進行組件化開發，優化 DOM 渲染效能。</li>
            <li><strong>TypeScript 5.x:</strong> 導入嚴格型別檢查，確保資料流 (Data Flow) 的安全性與可維護性。</li>
            <li><strong>CSS 3 + Glassmorphism:</strong> 捨棄重量級框架，純手工打造磨砂玻璃質感 UI。</li>
          </ul>
        </section>

        {/* 右側：設計哲學 */}
        <section className="glass-inner" style={{ padding: '25px', borderRadius: '20px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <h3 style={{ color: 'var(--accent)', marginTop: 0 }}>🎨 UI/UX 設計理念</h3>
          <p>視覺設計專注於「數位透明度」與「流暢感」：</p>
          <ul>
            <li><strong>微互動 (Micro-interactions):</strong> 所有按鈕與卡片皆具備彈簧式縮放效果，提升回饋感。</li>
            <li><strong>響應式策略:</strong> 透過 CSS Grid 與 Flexbox 確保在不同尺寸螢幕下的完美佈局。</li>
            <li><strong>深色模式優化:</strong> 採用 #0f172a 作為底色，降低長時間閱讀的視覺壓力。</li>
          </ul>
        </section>
      </div>

      <hr style={{ margin: '40px 0', borderColor: 'rgba(255,255,255,0.1)' }} />

      {/* 下方：核心功能深入描述 */}
      <section>
        <h3>🎮 核心亮點：記憶力互動系統</h3>
        <p>
          網站內建的記憶力遊戲不僅僅是消遣，它更是一個展示 React 邏輯處理能力的實驗場。我們在其中實作了：
        </p>
        <div style={{ padding: '0 20px' }}>
          <p>
            <strong>1. 狀態鎖定機制 (Locking Logic):</strong> <br />
            當玩家翻開兩張卡片時，系統會自動鎖定點擊功能，防止在比對期間因快速點擊造成的程式邏輯錯誤 (Race Conditions)。
          </p>
          <p>
            <strong>2. 非同步自動歸位:</strong> <br />
            利用 <code>useEffect</code> 監聽玩家選擇，並透過 <code>setTimeout</code> 達成優雅的非同步視覺延遲。
          </p>
          <p>
            <strong>3. 隨機化算法:</strong> <br />
            每次點擊「重新開始」時，系統會動態生成一副全新的洗牌序列，確保遊戲的不可預測性。
          </p>
        </div>
      </section>

      {/* 底部備註 */}
      <footer style={{ marginTop: '50px', padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '15px', textAlign: 'center' }}>
        <p style={{ fontSize: '0.9rem', color: '#94a3b8', margin: 0 }}>
          💡 <strong>專案狀態：</strong> 此版本已針對 Vite 部署環境優化，完全通過 GitHub Actions 自動化測試與 Pages 靜態託管驗證。
        </p>
      </footer>
    </div>
  );
}