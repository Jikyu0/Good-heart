import type { ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router'
import { buttonClasses, type ButtonSize, type ButtonVariant } from './buttonStyles'

interface StyleProps {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const Button = ({ variant, size, className, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & StyleProps) => (
  <button type={type} className={buttonClasses(variant, size, className)} {...props} />
)

export const ButtonLink = ({ variant, size, className, ...props }: LinkProps & StyleProps) => (
  <Link className={buttonClasses(variant, size, className)} {...props} />
)
