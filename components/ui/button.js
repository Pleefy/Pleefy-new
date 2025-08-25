import { cva } from 'class-variance-authority'
import { cn } from './cn'
const button = cva('btn', { variants: { variant: { primary: 'btn-primary', ghost: 'btn-ghost' } }, defaultVariants: { variant: 'primary' } })
export function Button({ className, variant, ...props }){ return <button className={cn(button({ variant }), className)} {...props} /> }
