import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { cn } from "cn"

export const SearchPage = ({ className }: React.ComponentProps<"form">) => {
    return (
        <div className={cn('pb-4', className)}>
            <div className='flex flex-row justify-between gap-2 w-full pb-2'>
                <Label className="font-semibold">Visto recientemente</Label>
                <Button variant='ghost' className="text-gray-500 hover:bg-transparent!"> Borrar</Button>
            </div>

            <div className='flex flex-row justify-between gap-2 w-full'>
                <Label className="font-semibold">Productos</Label>
            </div>
        </div>
    )
}
