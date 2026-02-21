"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { Upload, Camera, X, ImageIcon } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { saveImage, getImage, deleteImage } from "@/lib/indexeddb"

const GALLERY_SLOTS = [
  { id: "gallery-1", label: "Training Shot" },
  { id: "gallery-2", label: "Competition" },
  { id: "gallery-3", label: "Gym Life" },
  { id: "gallery-4", label: "Posing" },
  { id: "gallery-5", label: "Workout" },
  { id: "gallery-6", label: "Achievement" },
]

export function GallerySection() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const [images, setImages] = useState<Record<string, string>>({})
  const [hoveredSlot, setHoveredSlot] = useState<string | null>(null)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({})

  useEffect(() => {
    const loadImages = async () => {
      const loaded: Record<string, string> = {}
      for (const slot of GALLERY_SLOTS) {
        const img = await getImage(slot.id)
        if (img) loaded[slot.id] = img
      }
      setImages(loaded)
    }
    loadImages()
  }, [])

  const handleUpload = useCallback(
    (slotId: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = async (event) => {
        const dataUrl = event.target?.result as string
        setImages((prev) => ({ ...prev, [slotId]: dataUrl }))
        await saveImage(slotId, dataUrl)
      }
      reader.readAsDataURL(file)
      // Reset file input
      e.target.value = ""
    },
    []
  )

  const handleDelete = useCallback(async (slotId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setImages((prev) => {
      const next = { ...prev }
      delete next[slotId]
      return next
    })
    await deleteImage(slotId)
  }, [])

  return (
    <section id="gallery" className="relative py-24" ref={ref}>
      <div className="absolute inset-0 bg-secondary/30" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Training Moments
          </span>
          <h2
            className="mt-3 text-4xl font-bold text-foreground sm:text-5xl"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Photo <span className="text-primary">Gallery</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Snapshots from training, competitions, and the journey of building a
            champion physique. Click any placeholder to add your photos.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_SLOTS.map((slot, i) => {
            const hasImage = !!images[slot.id]

            return (
              <div
                key={slot.id}
                className={`group relative aspect-[4/3] overflow-hidden rounded-xl border border-border transition-all duration-700 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0"
                } ${hasImage ? "cursor-pointer" : "cursor-pointer"}`}
                style={{ transitionDelay: `${300 + i * 100}ms` }}
                onMouseEnter={() => setHoveredSlot(slot.id)}
                onMouseLeave={() => setHoveredSlot(null)}
                onClick={() => {
                  if (hasImage) {
                    setLightboxImage(images[slot.id])
                  } else {
                    fileInputRefs.current[slot.id]?.click()
                  }
                }}
              >
                {hasImage ? (
                  <>
                    <img
                      src={images[slot.id]}
                      alt={slot.label}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Overlay on hover */}
                    <div
                      className={`absolute inset-0 flex items-center justify-center gap-3 bg-background/70 transition-opacity ${
                        hoveredSlot === slot.id ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          fileInputRefs.current[slot.id]?.click()
                        }}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110"
                        aria-label="Change photo"
                      >
                        <Camera className="h-5 w-5" />
                      </button>
                      <button
                        onClick={(e) => handleDelete(slot.id, e)}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive text-destructive-foreground transition-transform hover:scale-110"
                        aria-label="Remove photo"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-card transition-colors group-hover:bg-secondary">
                    <div className="rounded-full bg-primary/10 p-4 transition-colors group-hover:bg-primary/20">
                      <ImageIcon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-foreground">
                        {slot.label}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <Upload className="h-3 w-3" />
                        Click to upload
                      </p>
                    </div>
                  </div>
                )}

                <input
                  ref={(el) => { fileInputRefs.current[slot.id] = el }}
                  type="file"
                  accept="image/*"
                  onChange={handleUpload(slot.id)}
                  className="hidden"
                  aria-label={`Upload ${slot.label} photo`}
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-label="Image preview"
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-destructive hover:text-destructive-foreground"
            aria-label="Close preview"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxImage}
            alt="Gallery preview"
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
