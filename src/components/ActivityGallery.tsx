'use client'
import { useState } from 'react'
import Image from 'next/image'
import Lightbox from '@/components/Lightbox'
import type { ActivityPhoto } from '@/data/activities'

interface Props {
  images: (string | ActivityPhoto)[]
  activityName: string
}

export default function ActivityGallery({ images, activityName }: Props) {
  const [index, setIndex] = useState<number | null>(null)

  const photos: ActivityPhoto[] = images.map((img, i) =>
    typeof img === 'string' ? { src: img, alt: `${activityName} in Georgia — photo ${i + 1}` } : img
  )

  return (
    <>
      <style>{`
        .act-gallery-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}
        .act-gallery-img{position:relative;overflow:hidden;border-radius:6px;aspect-ratio:4/3;cursor:pointer;}
        .act-gallery-img img{object-fit:cover;transition:transform .5s ease;}
        .act-gallery-img:hover img{transform:scale(1.04);}
        .act-gallery-cap{position:absolute;left:0;right:0;bottom:0;padding:28px 12px 10px;font-size:12.5px;line-height:1.4;color:#fff;background:linear-gradient(180deg,rgba(14,22,12,0),rgba(14,22,12,.68));pointer-events:none;}
        .act-gallery-img:focus-visible{outline:2.5px solid #C75A37;outline-offset:3px;}
        .act-gallery-note{margin-top:14px;font-size:12.5px;color:#A8A296;display:flex;align-items:center;gap:7px;}
        @media(max-width:900px){
          .act-gallery-grid{grid-template-columns:1fr 1fr;}
        }
        @media(max-width:480px){
          .act-gallery-grid{grid-template-columns:1fr;}
        }
      `}</style>

      <div className="act-gallery-grid">
        {photos.map(({ src, alt, caption }, i) => (
          <div
            key={src}
            className="act-gallery-img"
            onClick={() => setIndex(i)}
            role="button"
            tabIndex={0}
            aria-label={`Open photo ${i + 1}: ${alt}`}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setIndex(i)
              }
            }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width:480px) 100vw, (max-width:900px) 50vw, 33vw"
            />
            {caption && <span className="act-gallery-cap">{caption}</span>}
          </div>
        ))}
      </div>

      <p className="act-gallery-note">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
        All photos shot by Adventure Experts Georgia guides on location
      </p>

      {index !== null && (
        <Lightbox
          images={photos}
          index={index}
          onClose={() => setIndex(null)}
          onPrev={() => setIndex(i => ((i ?? 0) - 1 + images.length) % images.length)}
          onNext={() => setIndex(i => ((i ?? 0) + 1) % images.length)}
        />
      )}
    </>
  )
}
