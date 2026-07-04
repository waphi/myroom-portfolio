import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

// Reusable overlay panel: title + scrollable content + pixel X close button.
// Closes on backdrop click, on the X, and on Esc.
function Panel({ title, onClose, children, wide }) {
  const closeRef = useRef(null)

  // Lock background scroll on open; ALWAYS release it on close/unmount.
  // No deps so it runs exactly once per mount and the cleanup can't get stuck.
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // Esc to close — separate effect so it can use the latest onClose without
  // ever touching (and possibly stranding) the scroll lock above.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  // Render into <body> via a portal so no parent's overflow/position/transform
  // can affect the fixed overlay — it always centers on the viewport.
  return createPortal(
    <div className="backdrop" onClick={onClose}>
      <div
        className={wide ? 'panel panel--wide' : 'panel'}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="panel-head">
          <h2 className="panel-title">{title}</h2>
          <button
            ref={closeRef}
            type="button"
            className="panel-close"
            onClick={onClose}
            aria-label="Close panel"
          >
            ✕
          </button>
        </div>
        <div className="panel-body">{children}</div>
      </div>
    </div>,
    document.body,
  )
}

export default Panel
