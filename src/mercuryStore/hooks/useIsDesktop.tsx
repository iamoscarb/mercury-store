import { useMediaQuery } from '@/hooks/use-media-query'

export const useIsDesktop = () => {
    return {
        isDesktop: useMediaQuery("(min-width: 768px)")
    }
}
