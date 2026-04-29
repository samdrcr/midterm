export default function Profile() {
  return (
    <div className="fade-in">
      <h1>👤 個人簡介 (My Profile)</h1>
      
      <div style={{ borderLeft: '4px solid #3498db', paddingLeft: '20px', marginBottom: '30px' }}>
        <h3>關於我 (About Me)</h3>
        <p>
          我是范權榮，目前專注於網頁前端開發技術。
          我熱衷於透過程式碼解決問題，並致力於創造美觀且直覺的使用者介面。
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <div>
          <h4>🚀 專業技能 (Skills)</h4>
          <ul>
            <li>前端框架: React, Vue</li>
            <li>程式語言: JavaScript, TypeScript</li>
            <li>排版設計: CSS Grid, Flexbox, Tailwind CSS</li>
            <li>工具應用: Git, GitHub, VS Code</li>
          </ul>
        </div>
        
        <div>
          <h4>📚 學習目標 (Goals)</h4>
          <ul>
            <li>深入研究後端 API 整合</li>
            <li>學習 UI/UX 設計原則</li>
            <li>掌握主流的狀態管理工具 (如 Redux, Zustand)</li>
          </ul>
        </div>
      </div>

      <hr style={{ margin: '30px 0', opacity: '0.2' }} />
      
      <h4>📬 聯絡資訊</h4>
      <p>GitHub: <a href="https://github.com/samdrcr" target="_blank" rel="noreferrer">github.com/samdrcr</a></p>
      <p>Email: s111210557@student.nqu.edu.tw</p>
    </div>
  );
}