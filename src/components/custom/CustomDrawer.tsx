import {
    Drawer,
    DrawerContent
} from "@/components/ui/drawer"
import type { PropsWithChildren } from "react"

interface Props extends PropsWithChildren {
    title: string;
    isOpen: boolean;
    direction?: 'left' | 'right' | 'top' | 'bottom';
    onOpenChange: (open: boolean) => void
}

export const CustomDrawer = ({ isOpen, direction = 'left', onOpenChange, children, title }: Props) => {
    return (
        <Drawer direction={direction} open={isOpen} onOpenChange={onOpenChange} key={title}>
            <DrawerContent>
                {children}
            </DrawerContent>
        </Drawer>
    )
}
