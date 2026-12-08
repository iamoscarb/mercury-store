import mercuryLogo from '@/assets/mercury-logo.webp';
import mercuryFullLogo from '@/assets/mercury-full-logo.webp'

interface Props {
    version?: 'compact' | 'full';
}

export const Logo = ({ version = 'compact' }: Props) => {
    const logo = version === 'compact' ? mercuryLogo : mercuryFullLogo;
    const size = version === 'compact' ? 'w-full h-12.5' : 'h-60 w-auto';

    return (
        <img src={logo} alt="Mercury Store" className={size} />
    )
}
