import { useEffect, useState } from 'react'

// A heading counts as reached once its top scrolls above this line, measured
// from the top of the viewport.
const ACTIVATION_OFFSET = 120
// Where the progress bar should point within a TOC entry: the middle of its
// first line of text.
const ENTRY_ANCHOR = 10

/**
 * Reading progress for the table of contents.
 *
 * Returns the index of the heading the reader is in (-1 above the first one)
 * and writes `--toc-progress` (px) onto `listRef`, the TOC <ul>, so a bar can
 * fill down the list. The bar moves continuously: within a section it is
 * interpolated between that entry and the next by how far the section has
 * been scrolled. Written as a CSS variable so scrolling doesn't re-render.
 */
export default function useActiveHeading(toc, listRef) {
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const list = listRef.current
    if (!toc || toc.length === 0 || !list) return

    const headings = toc.map((h) => document.getElementById(decodeURIComponent(h.url.slice(1))))
    if (headings.some((el) => !el)) return
    const entries = [...list.querySelectorAll(':scope > li')]

    let frame = 0
    const update = () => {
      frame = 0
      const scroll = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight

      // scroll positions at which each heading is reached, then the end of the page
      const stops = headings.map(
        (el) => el.getBoundingClientRect().top + scroll - ACTIVATION_OFFSET
      )
      stops.push(Math.max(maxScroll, stops[stops.length - 1] + 1))
      // matching positions along the TOC list
      const marks = entries.map((li) => li.offsetTop + ENTRY_ANCHOR)
      marks.push(list.scrollHeight)

      let index = -1
      let fill
      if (scroll >= maxScroll - 2) {
        // bottom of the page: short final sections never reach the activation line
        index = headings.length - 1
        fill = list.scrollHeight
      } else if (scroll < stops[0]) {
        fill = stops[0] > 0 ? (Math.max(scroll, 0) / stops[0]) * marks[0] : 0
      } else {
        while (index + 1 < headings.length && scroll >= stops[index + 1]) index++
        const t = (scroll - stops[index]) / (stops[index + 1] - stops[index] || 1)
        fill = marks[index] + Math.min(Math.max(t, 0), 1) * (marks[index + 1] - marks[index])
      }

      list.style.setProperty('--toc-progress', `${Math.round(fill)}px`)
      setActive(index)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    // images and embeds loading in shift heading positions
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      resize.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [toc, listRef])

  return active
}
