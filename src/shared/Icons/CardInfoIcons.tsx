import { Eye, Heart, UserRound } from 'lucide-react'
import type { JSX } from 'react'

const sizeIcon = 75;
const colorIcon = "#e5e5e5"

export const CardInfoIcons: Record<string, JSX.Element> = {
    eyeIcon: <Eye size={sizeIcon} color={colorIcon} />,
    heartIcon: <Heart size={sizeIcon} color={colorIcon} />,
    userIcon: <UserRound size={sizeIcon} color={colorIcon} />
}
