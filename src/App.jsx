import React, { useState } from 'react'
import './App.css'

function App() {
  const [phrase, setPhrase] = useState(null)
  const [couplet, setCouplet] = useState(null)
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState('')

  const fetchPhrase = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/phrases')
      const data = await res.json()
      setPhrase(data)
    } catch (error) {
      console.error('Error fetching phrase:', error)
      showToast('載入吉祥話失敗')
    } finally {
      setLoading(false)
    }
  }

  const fetchCouplet = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/couplets')
      const data = await res.json()
      setCouplet(data)
    } catch (error) {
      console.error('Error fetching couplet:', error)
      showToast('載入對聯失敗')
    } finally {
      setLoading(false)
    }
  }

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2000)
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    showToast('已複製到剪貼板 ✓')
  }

  const shareToWeChat = (text) => {
    // 在實際應用中，可以集成微信分享 SDK
    showToast('分享功能開發中...')
  }

  return (
    <div className="container">
      <header className="header">
        <h1>🐴 馬年吉祥話與對聯生成器</h1>
        <p>與資策會一起迎接馬年好運</p>
      </header>

      <main className="main">
        {/* 吉祥話區塊 */}
        <section className="section">
          <h2>✨ 馬上有 · 吉祥話</h2>
          <button 
            className="btn btn-primary" 
            onClick={fetchPhrase}
            disabled={loading}
          >
            {loading ? '生成中...' : '生成吉祥話'}
          </button>
          
          {phrase && (
            <div className="card phrase-card">
              <div className="phrase-text">{phrase.text}</div>
              <div className="phrase-desc">{phrase.description}</div>
              <div className="card-actions">
                <button 
                  className="btn btn-secondary" 
                  onClick={() => copyToClipboard(phrase.text)}
                >
                  📋 複製
                </button>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => shareToWeChat(phrase.text)}
                >
                  分享
                </button>
              </div>
            </div>
          )}
        </section>

        {/* 對聯區塊 */}
        <section className="section">
          <h2>🎊 馬年對聯</h2>
          <button 
            className="btn btn-primary" 
            onClick={fetchCouplet}
            disabled={loading}
          >
            {loading ? '生成中...' : '生成對聯'}
          </button>
          
          {couplet && (
            <div className="card couplet-card">
              <div className="couplet-label">上聯</div>
              <div className="couplet-text">{couplet.up}</div>
              
              <div className="divider"></div>
              
              <div className="couplet-label">下聯</div>
              <div className="couplet-text">{couplet.down}</div>
              
              <div className="couplet-desc">主題：{couplet.desc}</div>
              
              <div className="card-actions">
                <button 
                  className="btn btn-secondary" 
                  onClick={() => copyToClipboard(`${couplet.up}\n${couplet.down}`)}
                >
                  📋 複製對聯
                </button>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => shareToWeChat(`${couplet.up}\n${couplet.down}`)}
                >
                  分享
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

export default App
