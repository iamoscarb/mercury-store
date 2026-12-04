import { type PropsWithChildren } from "react"
import { Carousel, CarouselPrevious, CarouselNext, CarouselContent } from "../ui/carousel"
import { useIsDesktop } from "@/mercuryStore/hooks/useIsDesktop"

export const CustomCarousel = ({ children }: PropsWithChildren) => {
    const { isDesktop } = useIsDesktop();
    return (
        <Carousel opts={{ align: isDesktop ? 'start' : 'center' }} aria-label="Skincare products" className="w-full pt-2 m-0">
            <div className="relative">
                <div className="pointer-events-none absolute inset-0 z-10 flex flex-row items-center justify-between w-full h-full">
                    <CarouselPrevious className="static bg-black hover:bg-gray-500 text-white disabled:invisible pointer-events-auto" size="lg" />
                    <CarouselNext className="static bg-black hover:bg-gray-500 text-white disabled:invisible pointer-events-auto" size="lg" />
                </div>
                <CarouselContent className="p-1">
                    {children}
                </CarouselContent>
            </div>
        </Carousel>
    )
}
