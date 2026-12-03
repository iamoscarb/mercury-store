import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu"

interface menuContentInt {
    title: string;
    key: string;
    icon?: any;
}

interface Props {
    triggerElement: any;
    menuContent: menuContentInt[]
}

export const CustomDropdownMenu = ({ triggerElement, menuContent }: Props) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="border-transparent" asChild>
                {triggerElement}
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-full">
                {
                    menuContent.map((content) => (
                        <DropdownMenuItem key={content.key}>
                            {content.icon}
                            {content.title}
                            <DropdownMenuShortcut>
                                {content.key}
                            </DropdownMenuShortcut>
                        </DropdownMenuItem>
                    ))
                }
            </DropdownMenuContent>
        </DropdownMenu>
    )
}


