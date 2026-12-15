/**
 * Reference-counted body scroll lock shared by the navbar menu, cart drawer and
 * lightbox. Components may lock concurrently (e.g. menu + lightbox); scroll is
 * only unlocked when the last holder releases, and the previous inline value is
 * restored instead of being blindly reset to ''.
 */
let lockCount = 0
let previousOverflow = ''

export function lockScroll(): void {
  if (lockCount === 0) {
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  lockCount += 1
}

export function unlockScroll(): void {
  if (lockCount === 0) return
  lockCount -= 1
  if (lockCount === 0) {
    document.body.style.overflow = previousOverflow
  }
}
