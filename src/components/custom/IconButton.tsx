import { type ComponentPropsWithoutRef } from 'react'
import { Button } from '../ui/button'

interface IconButtonProps extends ComponentPropsWithoutRef<typeof Button> {
    label: string;
}

export const IconButton = ({ label, children, onClick: handleOnClick, ...props }: IconButtonProps) => {
    return (
        <Button
            variant="ghost"
            size="icon"
            aria-label={label}
            className="size-9 tracking-[0.02em] transition-opacity hover:opacity-60 hover:bg-transparent!"
            onClick={handleOnClick}
            {...props}
        >
            {children}
        </Button>
    )
}
