import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

/**
 * 统一按钮：
 * - LinkButton 用于站内路由跳转
 * - ExternalButton 用于邮件 / 电话 / 外部链接
 * - ActionButton 用于普通按钮
 * 视觉变体统一在 index.css 中定义，保证全站按钮风格一致。
 */

export type ButtonVariant = 'primary' | 'gold' | 'outline' | 'light' | 'lightSolid'

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  gold: 'btn-gold',
  outline: 'btn-outline',
  light: 'btn-light',
  lightSolid: 'btn-light-solid',
}

function classes(variant: ButtonVariant, className: string) {
  return `btn ${VARIANT_CLASS[variant]} ${className}`.trim()
}

interface LinkButtonProps {
  to: string
  variant?: ButtonVariant
  className?: string
  children: ReactNode
}

export function LinkButton({ to, variant = 'primary', className = '', children }: LinkButtonProps) {
  return (
    <Link to={to} className={classes(variant, className)}>
      {children}
    </Link>
  )
}

interface ExternalButtonProps {
  href: string
  variant?: ButtonVariant
  className?: string
  children: ReactNode
  ariaLabel?: string
}

export function ExternalButton({
  href,
  variant = 'outline',
  className = '',
  children,
  ariaLabel,
}: ExternalButtonProps) {
  const isHttp = href.startsWith('http')
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      target={isHttp ? '_blank' : undefined}
      rel={isHttp ? 'noreferrer noopener' : undefined}
      className={classes(variant, className)}
    >
      {children}
    </a>
  )
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
}

export function ActionButton({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...rest
}: ActionButtonProps) {
  return (
    <button type={type} className={classes(variant, className)} {...rest}>
      {children}
    </button>
  )
}

export default LinkButton
