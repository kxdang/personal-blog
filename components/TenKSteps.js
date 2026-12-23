import { useState } from 'react'

// The "10k steps" link in the 2025 year-end post: opens the daily steps graph.
export default function TenKSteps() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        style={{
          cursor: 'pointer',
          color: '#0ea5e9',
          textDecoration: 'underline',
          border: 'none',
          background: 'transparent',
          padding: 0,
          paddingRight: '0.25em',
          display: 'inline',
          font: 'inherit',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = '#0284c7')}
        onMouseLeave={(e) => (e.currentTarget.style.color = '#0ea5e9')}
      >
        10k steps
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.75)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeIn 180ms ease',
            overflow: 'auto',
          }}
        >
          <button
            onClick={() => setOpen(false)}
            style={{
              position: 'fixed',
              top: '20px',
              right: '20px',
              background: 'rgba(255, 255, 255, 0.9)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              lineHeight: '1',
              color: '#000',
              zIndex: 1001,
              transition: 'background 150ms ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 1)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)')}
            aria-label="Close modal"
          >
            ×
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              margin: 'auto',
              maxWidth: 'calc(100vw - 40px)',
              maxHeight: 'calc(100vh - 40px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'scaleIn 180ms ease',
            }}
          >
            <img
              src="/static/images/steps-2025.png"
              alt="Graph of my 2025 daily steps"
              style={{
                maxWidth: '100%',
                maxHeight: 'calc(100vh - 40px)',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            transform: scale(0.96);
          }
          to {
            transform: scale(1);
          }
        }
      `}</style>
    </>
  )
}
