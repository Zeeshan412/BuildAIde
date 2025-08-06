import React from 'react'
import { cn } from '@/lib/utils'

interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'filled' | 'outlined'
    bgColor?: string
    borderColor?: string
    textColor?: string
    hoverBgColor?: string
    hoverTextColor?: string
    children: React.ReactNode
}

export function CustomButton({
    variant = 'filled',
    bgColor = '#1D3679',
    borderColor = '#1D3679',
    textColor,
    hoverBgColor,
    hoverTextColor,
    children,
    className,
    ...props
}: CustomButtonProps) {
    const baseStyles = " rounded-full font-medium transition-all duration-200 border-2"

    const getVariantStyles = () => {
        if (variant === 'outlined') {
            return {
                backgroundColor: 'transparent',
                borderColor: borderColor,
                color: textColor || borderColor,
            }
        }

        return {
            backgroundColor: bgColor,
            borderColor: borderColor,
            color: textColor || 'white',
        }
    }

    const getHoverStyles = () => {
        if (variant === 'outlined') {
            return {
                '--hover-bg': hoverBgColor || borderColor,
                '--hover-text': hoverTextColor || 'white',
            } as React.CSSProperties
        }

        return {
            '--hover-bg': hoverBgColor || 'transparent',
            '--hover-text': hoverTextColor || borderColor,
        } as React.CSSProperties
    }

    return (
        <button
            className={cn(
                baseStyles,
                "hover:bg-[var(--hover-bg)] hover:text-[var(--hover-text)]",
                className
            )}
            style={{
                ...getVariantStyles(),
                ...getHoverStyles(),
            }}
            {...props}
        >
            {children}
        </button>
    )
}
