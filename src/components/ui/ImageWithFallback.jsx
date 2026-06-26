// ImageWithFallback — PT. Bintara Football Indonesia
import React, { useState } from 'react'

/**
 * Image with graceful fallback if src fails to load.
 * Shows a styled placeholder with optional icon.
 */
const ImageWithFallback = ({
  src,
  alt,
  className = '',
  placeholderIcon = '📷',
  placeholderText = '',
  ...rest
}) => {
  const [error, setError] = useState(false)

  if (error || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 text-gray-500 ${className}`}
      >
        <span className="text-4xl mb-2">{placeholderIcon}</span>
        {placeholderText && (
          <span className="text-xs text-center px-2">{placeholderText}</span>
        )}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      loading="lazy"
      {...rest}
    />
  )
}

export default ImageWithFallback
