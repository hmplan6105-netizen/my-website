import type { ReactNode } from 'react'

/**
 * 区块标题：眉题 + 主标题 + 说明文字，统一全站排版节奏。
 */
interface SectionHeadingProps {
  eyebrow?: string
  title: string
  desc?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  className?: string
  children?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  align = 'left',
  tone = 'dark',
  className = '',
  children,
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  return (
    <div className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow ? <p className={tone === 'light' ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p> : null}
      <h2 className={`mt-4 display-2 ${tone === 'light' ? 'text-cream' : 'text-forest-900'}`}>{title}</h2>
      {desc ? (
        <p className={`mt-5 ${tone === 'light' ? 'lede-light' : 'lede'}`}>{desc}</p>
      ) : null}
      {children}
    </div>
  )
}

export default SectionHeading
