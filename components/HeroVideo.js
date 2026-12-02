'use client'

import { useState } from 'react'

export default function HeroVideo() {
  const [ended, setEnded] = useState(false)

  return (
    <>
      <img
        src="/hero-poster.jpg"
        alt=""
        className="hero-poster"
        aria-hidden="true"
      />
      <video
        className={`hero-video ${ended ? 'is-ended' : ''}`}
        autoPlay
        muted
        playsInline
        preload="auto"
        poster="/hero-poster.jpg"
        onEnded={() => setEnded(true)}
        onError={() => setEnded(true)}
        aria-hidden="true"
      >
        <source src="/hero-loop.mp4" type="video/mp4" />
      </video>
    </>
  )
}