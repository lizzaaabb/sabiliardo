'use client'
import React, { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

const translations = {
  en: {
    home: 'Home',
    book: 'Book a Table',
    login: 'Log In',
    register: 'Sign Up',
  },
  ka: {
    home: 'მთავარი',
    book: 'დაჯავშნა',
    login: 'შესვლა',
    register: 'რეგისტრაცია',
  },
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')

  const t = translations[lang]

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLang must be used within a LanguageProvider')
  }
  return context
}