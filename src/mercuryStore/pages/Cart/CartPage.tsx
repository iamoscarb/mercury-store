import { IconButton } from '@/components/custom/IconButton'
import { Button } from '@/components/ui/button'
import { DrawerClose, DrawerFooter, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { X } from 'lucide-react'

export const CartPage = () => {
    return (
        <>
            <DrawerHeader className='flex flex-row justify-between gap-2 w-full'>
                <DrawerTitle className='text-2xl font-bold'>Carrito</DrawerTitle>
                <DrawerClose>
                    <IconButton label='close'>
                        <X />
                    </IconButton>
                </DrawerClose>

            </DrawerHeader>

            <DrawerFooter>
                <DrawerClose asChild>
                    <Button className='py-5'>Pagar</Button>
                </DrawerClose>
            </DrawerFooter>
        </>
    )
}
