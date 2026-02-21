"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { Instagram, ArrowDown, Upload, Camera } from "lucide-react"
import { SOCIAL_LINKS } from "@/lib/constants"
import { saveImage, getImage } from "@/lib/indexeddb"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [profileImage, setProfileImage] = useState<string | null>(null)
  const [isHovering, setIsHovering] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setIsVisible(true)
    getImage("hero-profile").then((img) => {
      if (img) setProfileImage(img)
    })
  }, [])

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = async (event) => {
      const dataUrl = event.target?.result as string
      setProfileImage(dataUrl)
      await saveImage("hero-profile", dataUrl)
    }
    reader.readAsDataURL(file)
  }, [])

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/gym-hero.jpg"
          alt="Gym interior with dramatic lighting"
          className="h-full w-full object-cover"
          crossOrigin="anonymous"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-12 px-4 pt-20 sm:px-6 md:flex-row lg:px-8">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              Champion Bodybuilder & Trainer
            </span>
          </div>

          <h1
            className={`mt-4 text-5xl font-bold leading-tight tracking-tight text-foreground transition-all delay-200 duration-700 sm:text-6xl lg:text-7xl ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Amit
            <br />
            <span className="text-primary">Kumar</span>
          </h1>

          <p
            className={`mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground transition-all delay-300 duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            Multiple-time Mr. Himachal & Mr. India champion. NPC competitor.
            Owner of InfinityGym, Sujanpur. Transforming lives through
            discipline, strength, and dedication.
          </p>

          <div
            className={`mt-8 flex flex-wrap items-center gap-4 transition-all delay-500 duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            } justify-center md:justify-start`}
          >
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
            >
              <Instagram className="h-5 w-5" />
              Follow on Instagram
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 text-sm font-semibold text-foreground transition-transform hover:scale-105"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div
            className={`mt-10 flex gap-8 transition-all delay-700 duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            } justify-center md:justify-start`}
          >
            {[
              { number: "5+", label: "Titles Won" },
              { number: "8+", label: "Years Training" },
              { number: "500+", label: "Athletes Trained" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary" style={{ fontFamily: "var(--font-oswald)" }}>
                  {stat.number}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Image Upload */}
        <div
          className={`flex-shrink-0 transition-all delay-500 duration-700 ${
            isVisible ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
        >
          <div
            className="group relative h-72 w-72 cursor-pointer overflow-hidden rounded-2xl border-2 border-primary/30 sm:h-80 sm:w-80 lg:h-96 lg:w-96"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            onClick={() => !profileImage && fileInputRef.current?.click()}
          >
            {profileImage ? (
              <>
                <img
                  src={profileImage}
                  alt="Amit Kumar - Champion Bodybuilder"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {isHovering && (
                  <div
                    className="absolute inset-0 flex cursor-pointer items-center justify-center bg-background/60 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation()
                      fileInputRef.current?.click()
                    }}
                  >
                    <div className="flex flex-col items-center gap-2 text-foreground">
                      <Camera className="h-8 w-8" />
                      <span className="text-sm font-medium">Change Photo</span>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-secondary">
                <div className="rounded-full bg-primary/10 p-6">
                  <Upload className="h-10 w-10 text-primary" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-foreground">Upload Profile Photo</p>
                  <p className="mt-1 text-xs text-muted-foreground">Click to upload</p>
                </div>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              aria-label="Upload profile photo"
            />
            {/* Glow effect */}
            <div className="absolute -inset-1 -z-10 rounded-2xl bg-primary/20 blur-xl" />
          </div>
        </div>
      </div>

      {/* Scroll down indicator */}
      <a
        href="#services"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown className="h-6 w-6 text-primary" />
      </a>
    </section>
  )
}
