import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const desktopClip = {
  src: `${import.meta.env.BASE_URL}videos/bakery-desktop-1.mp4`,
  poster: `${import.meta.env.BASE_URL}images/video-posters/bakery-desktop-1.jpg`,
}
const mobileClip = {
  src: `${import.meta.env.BASE_URL}videos/bakery-mobile.mp4`,
  poster: `${import.meta.env.BASE_URL}images/video-posters/bakery-mobile.jpg`,
}

/** One persistent, responsive, muted background video shared by every page section. */
export default function ScrollVideoBackdrop() {
  const reducedMotion = usePrefersReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
  )
  const clip = isMobile ? mobileClip : desktopClip

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const updateSource = (event: MediaQueryListEvent) => setIsMobile(event.matches)
    setIsMobile(media.matches)
    media.addEventListener('change', updateSource)
    return () => media.removeEventListener('change', updateSource)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const video = videoRef.current
    if (!video) return

    // Muted inline playback is allowed by modern browsers. Keep the poster visible if policy blocks it.
    const playback = video.play()
    playback?.catch(() => {
      // Native poster and the image fallback remain visible when autoplay is unavailable.
    })
  }, [clip.src, reducedMotion])

  return (
    <div className="scroll-video-backdrop" aria-hidden="true" data-testid="scroll-video-backdrop">
      <div
        className="scroll-video-backdrop__poster scroll-video-backdrop__poster--desktop"
        style={{ backgroundImage: `url("${desktopClip.poster}")` }}
      />
      <div
        className="scroll-video-backdrop__poster scroll-video-backdrop__poster--mobile"
        style={{ backgroundImage: `url("${mobileClip.poster}")` }}
      />
      <video
        key={clip.src}
        ref={videoRef}
        data-testid="site-background-video"
        className="scroll-video-backdrop__video"
        src={reducedMotion ? undefined : clip.src}
        poster={clip.poster}
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="metadata"
        tabIndex={-1}
      />
      <div className="scroll-video-backdrop__cinematic-overlay" />
      <div className="scroll-video-backdrop__warmth" />
    </div>
  )
}
