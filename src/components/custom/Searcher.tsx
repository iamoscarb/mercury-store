import { useMediaQuery } from "@/hooks/use-media-query"
import { Button } from "@/components/ui/button"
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
    DrawerTrigger,
} from "@/components/ui/drawer"
import { Search, X } from "lucide-react"
import { Separator } from "../ui/separator"
import { SearchPage } from "@/mercuryStore/pages/SearchPage/SearchPage"
import { CustomInputGroup } from "./CustomInputGroup"

interface Props {
    title: string;
    isOpen: boolean;
    onOpenChange: (open: boolean) => void

}
export function Searcher({ title, isOpen, onOpenChange }: Props) {
    const isDesktop = useMediaQuery("(min-width: 768px)")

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
                                <DialogClose>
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
        <Drawer open={isOpen} onOpenChange={onOpenChange}>
            <DrawerTrigger >
                <Button variant="outline">Edit Profile</Button>
            </DrawerTrigger>
            <DrawerContent>
                <DrawerHeader className="text-left">
                    <CustomInputGroup
                        id="input-searcher"
                        placeholder="Buscar"
                        startAddon={<Search />}
                        endAddon={
                            <DrawerClose>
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

