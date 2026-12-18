import type { CSSProperties } from 'react'

interface IconProps {
  name: string
  className?: string
  filled?: boolean
  style?: CSSProperties
}

const Icon = ({ name, className = '', filled = false, style }: IconProps) => {
  const variant = filled ? "'FILL' 1, 'wght' 400" : "'FILL' 0, 'wght' 400"
  return (
    <span
      aria-hidden='true'
      className={`material-symbols-outlined ${className}`}
      style={{ fontVariationSettings: variant, ...style }}
    >
      {name}
    </span>
  )
}

export default Icon
