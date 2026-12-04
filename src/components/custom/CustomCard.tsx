import { ShoppingCart } from "lucide-react";
import { Button } from "../ui/button"
import { Card, CardFooter, CardHeader, CardTitle, CardContent } from "../ui/card";
import type { Product } from "@/mercuryStore/types/products.interface";
import { useFormatPrice } from "@/mercuryStore/hooks/useFormatPrice";

interface Props {
    product: Product
}

export function CustomCard({ product }: Props) {
    const { title, price, image, badge, type } = product;

    return (
        <Card className="group h-full gap-0 overflow-hidden rounded-[18px] bg-card py-0 shadow-none font-robot">
            <div className="relative arpect-[0.91/1] overflow-hidden bg-white">
                <img src={image} alt={`${title} product view`} className="size-full object-contain transition-transform duration-500 group-hover:scale-[1.025]" />
                {badge && (
                    <span className="absolute left-4 top-4 rounded-full bg-black text-white px-3 py-1.5 text-[11px] tracking-[0.16em]">
                        {badge}
                    </span>
                )}
            </div>

            <CardHeader className="gap-2 px-4 pb-2 pt-5 sm:px-5">
                <p className="text-[9px] tracking-[0.17em] text-muted-foreground">{type}</p>
                <CardTitle className="min-h-13 text-[16px] font-medium leading-[1.4] tracking-tight sm:text-[17px]">
                    {title}
                </CardTitle>
            </CardHeader>

            <CardContent className="px-4 sm:px-5">
                <div className="flex items-baseline gap-2">
                    {badge === 'Offert' && typeof price === "object" && (
                        <>
                            <span className="text-xl font-semibold tracking-tight">{useFormatPrice(price.newPrice)}</span>
                            <span className="text-xs text-muted-foreground line-through">{useFormatPrice(price.lastPrice)}</span>
                        </>
                    )}

                    {badge !== 'Offert' && typeof price === 'number' && (
                        <span className="text-xl font-semibold tracking-tight">{useFormatPrice(price)}</span>
                    )}
                </div>
            </CardContent>

            <CardFooter className="px-4 border-0 border-transparent bg-transparent">
                <Button className="w-full flex items-center justify-center text-center font-medium text-white" disabled={badge === 'Sold Out'}>
                    {badge !== 'Sold Out' ?
                        <>
                            <ShoppingCart className="mr-2" />
                            Añadir al carrito
                        </>
                        : <>
                            No disponible
                        </>}
                </Button>
            </CardFooter>
        </Card>
    )
}
