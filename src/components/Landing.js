'use client'
import React from 'react'
import Link from 'next/link'
import '../styles/Landing.css'

function Landing() {
  return (
    <>

      <section className="lnd-hero">
        <p className="lnd-eyebrow">Premium Billiards Club · Tbilisi</p>
        <h1 className="lnd-title">
          Where Every<br />Shot <em>Matters</em>
        </h1>
        <p className="lnd-sub">Championship tables. Quiet atmosphere. Refined play.</p>
        <div className="lnd-actions">
          <Link href="/book" className="lnd-btn-primary">Book a Table</Link>
          <Link href="/about" className="lnd-btn-ghost">Learn More</Link>
        </div>
        <div className="lnd-line" aria-hidden="true" />
        <div className="lnd-table-bg" aria-hidden="true">
          <svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg" fill="none">
            <rect x="20" y="20" width="460" height="240" rx="24" stroke="#F5F0E8" strokeWidth="6"/>
            <rect x="50" y="50" width="400" height="180" rx="8" stroke="#F5F0E8" strokeWidth="2"/>
            <circle cx="250" cy="140" r="4" fill="#F5F0E8"/>
            <line x1="250" y1="50" x2="250" y2="230" stroke="#F5F0E8" strokeWidth="1.5"/>
            <circle cx="20" cy="20" r="10" fill="#F5F0E8"/>
            <circle cx="480" cy="20" r="10" fill="#F5F0E8"/>
            <circle cx="20" cy="260" r="10" fill="#F5F0E8"/>
            <circle cx="480" cy="260" r="10" fill="#F5F0E8"/>
            <circle cx="250" cy="20" r="8" fill="#F5F0E8"/>
            <circle cx="250" cy="260" r="8" fill="#F5F0E8"/>
          </svg>
        </div>
      </section>
    </>
  )
}

export default Landing