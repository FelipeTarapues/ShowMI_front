'use client'

import Link from 'next/link'
import { useState } from 'react'
import styles from './Foro.module.css'
import { FORO_BY_TAB, FORO_TABS, type ForoReview, type ForoTabKey } from './foroData'

function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className={styles.stars}>
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} className={i < rating ? styles.starFilled : styles.starEmpty}>
          ★
        </span>
      ))}
    </div>
  )
}

function AlbumCover({ review }: { review: ForoReview }) {
  if (review.coverUrl) {
    return (
      <img
        src={review.coverUrl}
        alt={`Portada de ${review.album}`}
        className={styles.cardImg}
        width={300}
        height={250}
        loading="lazy"
      />
    )
  }

  return (
    <div
      className={styles.cardImgPlaceholder}
      style={{ background: review.gradient }}
      aria-hidden
    >
      <span className={styles.cardIcon}>{review.icon}</span>
      <span className={styles.cardAlbumOverlay}>{review.album}</span>
    </div>
  )
}

export default function ForoClient() {
  const [activeTab, setActiveTab] = useState(0)
  const [activePage, setActivePage] = useState(1)

  const tabKey = FORO_TABS[activeTab].key as ForoTabKey
  const reviews = FORO_BY_TAB[tabKey]

  const handleTabChange = (index: number) => {
    setActiveTab(index)
    setActivePage(1)
  }

  return (
    <>
      <div className={styles.controlsRow}>
        <div className={styles.tabs}>
          {FORO_TABS.map((tab, i) => (
            <button
              key={tab.key}
              type="button"
              className={`${styles.tab} ${activeTab === i ? styles.tabActive : ''}`}
              onClick={() => handleTabChange(i)}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>
        <button type="button" className={styles.filterBtn}>
          ☰ Filtrar por género
        </button>
      </div>

      <div className={styles.grid}>
        {reviews.map((r) => (
          <Link key={r.id} href={`/album/${r.id}`} className={styles.card}>
            <div className={styles.cardImgWrapper}>
              <AlbumCover review={r} />
              <span className={styles.cardBadge}>★ {r.score.toFixed(1)}</span>
            </div>
            <div className={styles.cardBody}>
              <p className={styles.cardAlbum}>{r.album}</p>
              <p className={styles.cardArtist}>{r.artist}</p>
              <StarRating rating={r.rating} />
              <p className={styles.cardReview}>&ldquo;{r.review}&rdquo;</p>
              <div className={styles.cardFooter}>
                <div className={styles.cardUser}>
                  <div className={styles.avatar}>{r.displayName[0]}</div>
                  <span>
                    <strong className={styles.cardUserName}>{r.displayName}</strong>
                    <span className={styles.cardUserHandle}> @{r.user}</span>
                  </span>
                </div>
                <span className={styles.cardTime}>{r.time}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className={styles.pagination}>
        <button
          type="button"
          className={styles.pageBtn}
          onClick={() => setActivePage((p) => Math.max(1, p - 1))}
        >
          ‹
        </button>
        {[1, 2, 3].map((n) => (
          <button
            key={n}
            type="button"
            className={`${styles.pageBtn} ${activePage === n ? styles.pageBtnActive : ''}`}
            onClick={() => setActivePage(n)}
          >
            {n}
          </button>
        ))}
        <span className={styles.pageDots}>...</span>
        <button
          type="button"
          className={`${styles.pageBtn} ${activePage === 15 ? styles.pageBtnActive : ''}`}
          onClick={() => setActivePage(15)}
        >
          15
        </button>
        <button
          type="button"
          className={styles.pageBtn}
          onClick={() => setActivePage((p) => Math.min(15, p + 1))}
        >
          ›
        </button>
      </div>
    </>
  )
}
