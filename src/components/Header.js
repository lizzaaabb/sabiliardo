'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLang } from './LanguageContext'
import Sidebar from './Sidebar'
import '../styles/Header.css'

function Header() {
  const { lang, setLang, t } = useLang()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`header-container ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <button
            className={`menu-btn ${isSidebarOpen ? 'is-open' : ''}`}
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open menu"
          >
            <span></span>
            <span></span>
          </button>

          <Link href="/" className="logo">
            <span className="logo-word">Sabiliardo</span>
            <span className="logo-diamond" aria-hidden="true"></span>
            <span className="logo-word">Billiard</span>
          </Link>

          <nav className="nav-links">
            <Link href="/" className="nav-link">{t.home}</Link>
          </nav>

          <div className="header-actions">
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

            <Link href="/login" className="login-link">{t.login}</Link>
            <Link href="/register" className="register-btn">{t.register}</Link>
            <Link href="/book" className="book-btn">{t.book}</Link>
          </div>
        </div>
      </header>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  )
}

export default Header