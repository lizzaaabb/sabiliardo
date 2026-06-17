'use client'
import React from 'react'
import Link from 'next/link'
import { useLang } from './LanguageContext'
import '../styles/Sidebar.css'

function Sidebar({ isOpen, onClose }) {
  const { lang, setLang, t } = useLang()
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'visible' : ''}`}
        onClick={onClose}
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-top">
          <Link href="/" className="sidebar-logo" onClick={onClose}>
            <span className="logo-word">RAIL</span>
            <span className="logo-diamond" aria-hidden="true"></span>
            <span className="logo-word">CUE</span>
          </Link>
          <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          <Link href="/" onClick={onClose}>{t.home}</Link>
          <Link href="/login" onClick={onClose}>{t.login}</Link>
          <Link href="/register" onClick={onClose}>{t.register}</Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="lang-switch" role="group" aria-label="Language">
            <button
              className={`lang-text ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <span className="lang-divider" aria-hidden="true"></span>
            <button
              className={`lang-text ${lang === 'ka' ? 'active' : ''}`}
              onClick={() => setLang('ka')}
            >
              ქა
            </button>
          </div>

          <Link href="/book" onClick={onClose} className="sidebar-book">
            {t.book}
          </Link>
        </div>
      </aside>
    </>
  )
}

export default Sidebar