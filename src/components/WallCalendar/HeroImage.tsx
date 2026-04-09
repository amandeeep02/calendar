import { useId, type ChangeEvent } from 'react'

import styles from './WallCalendar.module.css'

interface HeroImageProps {
  imageUrl: string
  imageInputUrl: string
  monthLabel: string
  onFileSelect: (event: ChangeEvent<HTMLInputElement>) => void
  onImageUrlChange: (value: string) => void
  onImageUrlApply: () => void
  onImageLoad: (node: HTMLImageElement) => void
}

function HeroImage({
  imageUrl,
  imageInputUrl,
  monthLabel,
  onFileSelect,
  onImageUrlChange,
  onImageUrlApply,
  onImageLoad,
}: HeroImageProps) {
  const inputId = useId()

  return (
    <section className={styles.heroPanel}>
      <button
        type="button"
        className={styles.heroButton}
        onClick={() => document.getElementById(inputId)?.click()}
        aria-label={`Upload a hero image for ${monthLabel}`}
      >
        <img
          src={imageUrl}
          alt={`${monthLabel} seasonal hero`}
          className={styles.heroImage}
          crossOrigin="anonymous"
          onLoad={(event) => onImageLoad(event.currentTarget)}
        />
        <div className={styles.heroOverlay}>
          <span className={styles.heroEyebrow}>Seasonal cover</span>
          <strong>{monthLabel}</strong>
          <span>Click to upload a local image</span>
        </div>
        <span className={styles.heroShapePrimary} />
        <span className={styles.heroShapeSecondary} />
      </button>

      <div className={styles.heroControls}>
        <input
          id={inputId}
          type="file"
          accept="image/*"
          className={styles.hiddenInput}
          onChange={onFileSelect}
        />
        <label className={styles.urlLabel} htmlFor={`${inputId}-url`}>
          Image URL
        </label>
        <div className={styles.urlRow}>
          <input
            id={`${inputId}-url`}
            type="url"
            value={imageInputUrl}
            onChange={(event) => onImageUrlChange(event.target.value)}
            placeholder="Paste a direct image URL"
            className={styles.urlInput}
          />
          <button type="button" className={styles.applyButton} onClick={onImageUrlApply}>
            Apply
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroImage
