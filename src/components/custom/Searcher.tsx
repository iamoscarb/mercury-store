import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogHeader,
} from "@/components/ui/dialog"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerHeader,
} from "@/components/ui/drawer"
import { Search, X } from "lucide-react"
import { Separator } from "../ui/separator"
import { SearchPage } from "@/mercuryStore/pages/SearchPage/SearchPage"
import { CustomInputGroup } from "./CustomInputGroup"
import { useIsDesktop } from "@/mercuryStore/hooks/useIsDesktop"

interface Props {
    title: string;
    isOpen: boolean;
    onOpenChange: (open: boolean) => void

}
export function Searcher({ title, isOpen, onOpenChange }: Props) {
    const { isDesktop } = useIsDesktop();

    if (isDesktop) {
        return (
            <Dialog open={isOpen} onOpenChange={onOpenChange} key={title}>

                <DialogContent className="sm:max-w-156.25" showCloseButton={false}>
                    <DialogHeader>
                        <CustomInputGroup
                            id="input-searcher"
                            placeholder="Buscar"
                            startAddon={<Search />}
                            endAddon={
                                <DialogClose className="cursor-pointer">
                                    <X />
                                </DialogClose>
                            }
                        />
                        <Separator />
                    </DialogHeader>
                    <SearchPage />
                </DialogContent>
            </Dialog>
        )
    }

    return (
        <Drawer open={isOpen} onOpenChange={onOpenChange} direction="bottom">
            <DrawerContent>
                <DrawerHeader className="text-left">
                    <CustomInputGroup
                        id="input-searcher"
                        placeholder="Buscar"
                        startAddon={<Search />}
                        endAddon={
                            <DrawerClose className="cursor-pointer">
                                <X />
                            </DrawerClose>
                        }
                    />
                    <Separator />
                </DrawerHeader>
                <SearchPage className="px-4" />
            </DrawerContent>
        </Drawer>
    )
}

