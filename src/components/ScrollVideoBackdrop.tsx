import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const desktopClips = [
  {
    src: `${import.meta.env.BASE_URL}videos/bakery-desktop-1.mp4`,
    poster: `${import.meta.env.BASE_URL}images/video-posters/bakery-desktop-1.jpg`,
  },
  {
    src: `${import.meta.env.BASE_URL}videos/bakery-desktop-2.mp4`,
    poster: `${import.meta.env.BASE_URL}images/video-posters/bakery-desktop-2.jpg`,
  },
]
const mobileClip = {
  src: `${import.meta.env.BASE_URL}videos/bakery-mobile.mp4`,
  poster: `${import.meta.env.BASE_URL}images/video-posters/bakery-mobile.jpg`,
}

/** Scroll-scrubbed, decorative bakery footage. It never plays audio or autoplays. */
export default function ScrollVideoBackdrop() {
  const firstDesktopRef = useRef<HTMLVideoElement>(null)
  const secondDesktopRef = useRef<HTMLVideoElement>(null)
  const mobileRef = useRef<HTMLVideoElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const [activeDesktopClip, setActiveDesktopClip] = useState(0)

  useEffect(() => {
    if (reducedMotion) return

    const mobileQuery = window.matchMedia('(max-width: 767px)')
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktopVideos = [firstDesktopRef.current, secondDesktopRef.current]
    const mobileVideo = mobileRef.current
    if (!mobileVideo || desktopVideos.some((video) => !video)) return

    let frame = 0
    let previousMobileMode = mobileQuery.matches
    let activeIndex = 0
    let disposed = false

    const pageProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      return scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
    }

    const loadVideo = (video: HTMLVideoElement) => {
      if (!video.dataset.loaded) {
        video.dataset.loaded = 'true'
        video.load()
      }
    }

    const update = () => {
      frame = 0
      if (disposed || reducedQuery.matches) return

      const mobile = mobileQuery.matches
      if (mobile !== previousMobileMode) {
        previousMobileMode = mobile
        activeIndex = 0
        setActiveDesktopClip(0)
      }

      if (mobile) {
        loadVideo(mobileVideo)
        seekToProgress(mobileVideo, pageProgress())
        return
      }

      const progress = pageProgress()
      const nextIndex = progress < 0.5 ? 0 : 1
      if (nextIndex !== activeIndex) {
        activeIndex = nextIndex
        setActiveDesktopClip(nextIndex)
      }
      const activeVideo = desktopVideos[activeIndex]!
      loadVideo(activeVideo)
      // Start loading the next scene shortly before the hand-off, not on initial paint.
      if (activeIndex === 0 && progress >= 0.38) loadVideo(desktopVideos[1]!)
      seekToProgress(activeVideo, activeIndex === 0 ? progress * 2 : (progress - 0.5) * 2)
    }

    const seekToProgress = (video: HTMLVideoElement, progress: number) => {
      if (video.readyState < HTMLMediaElement.HAVE_METADATA || video.seeking) return
      const duration = Number.isFinite(video.duration) ? video.duration : 0
      if (!duration) return
      const target = Math.min(duration - 0.04, Math.max(0, progress * duration))
      if (Math.abs(target - video.currentTime) < 0.07) return
      video.currentTime = target
    }

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const allVideos = [...desktopVideos, mobileVideo]
    allVideos.forEach((video) => {
      video?.addEventListener('loadedmetadata', requestUpdate)
      video?.addEventListener('seeked', requestUpdate)
    })
    const onModeChange = () => {
      previousMobileMode = !mobileQuery.matches
      requestUpdate()
    }
    const onReducedMotionChange = () => {
      if (reducedQuery.matches) {
        desktopVideos.forEach((video) => video?.pause())
        mobileVideo.pause()
      } else {
        requestUpdate()
      }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate, { passive: true })
    mobileQuery.addEventListener('change', onModeChange)
    reducedQuery.addEventListener('change', onReducedMotionChange)
    loadVideo(mobileQuery.matches ? mobileVideo : desktopVideos[0]!)
    requestUpdate()

    return () => {
      disposed = true
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      mobileQuery.removeEventListener('change', onModeChange)
      reducedQuery.removeEventListener('change', onReducedMotionChange)
      allVideos.forEach((video) => {
        video?.removeEventListener('loadedmetadata', requestUpdate)
        video?.removeEventListener('seeked', requestUpdate)
      })
      desktopVideos.forEach((video) => video?.pause())
      mobileVideo.pause()
    }
  }, [reducedMotion])

  return (
    <div className="scroll-video-backdrop" aria-hidden="true" data-testid="scroll-video-backdrop">
      <div className="scroll-video-backdrop__poster scroll-video-backdrop__poster--desktop" style={{ backgroundImage: `url("${desktopClips[0]!.poster}")` }} />
      {desktopClips.map((clip, index) => (
        <video
          key={clip.src}
          ref={index === 0 ? firstDesktopRef : secondDesktopRef}
          className={`scroll-video-backdrop__video scroll-video-backdrop__video--desktop ${activeDesktopClip === index ? 'is-active' : ''}`}
          src={clip.src}
          poster={clip.poster}
          muted
          playsInline
          preload="none"
          tabIndex={-1}
        />
      ))}
      <div className="scroll-video-backdrop__poster scroll-video-backdrop__poster--mobile" style={{ backgroundImage: `url("${mobileClip.poster}")` }} />
      <video
        ref={mobileRef}
        className="scroll-video-backdrop__video scroll-video-backdrop__video--mobile is-active"
        src={mobileClip.src}
        poster={mobileClip.poster}
        muted
        playsInline
        preload="none"
        tabIndex={-1}
      />
      <div className="scroll-video-backdrop__warmth" />
    </div>
  )
}
