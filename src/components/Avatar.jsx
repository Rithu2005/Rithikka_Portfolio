import { useState } from 'react'
import { profileImage } from '../data/profile'

// Resolution order: local file (best) -> Google Drive hotlink (works only
// while sharing is "Anyone with the link") -> generated initials monogram.
export default function Avatar({ className = '' }) {
  const [stage, setStage] = useState('local')

  if (stage === 'monogram') {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-base-surface2 to-base-surface border border-base-border ${className}`}
        role="img"
        aria-label="Rithikka A"
      >
        <span className="font-display text-4xl sm:text-5xl font-semibold text-signal-cyan tracking-wide">
          RA
        </span>
      </div>
    )
  }

  const src = stage === 'local' ? profileImage.localPath : profileImage.driveDirectUrl

  return (
    <img
      src={src}
      alt="Rithikka A"
      className={className}
      onError={() => setStage((s) => (s === 'local' ? 'drive' : 'monogram'))}
    />
  )
}
