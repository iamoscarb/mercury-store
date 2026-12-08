import { useState } from 'react'
import { Menu, Search, ShoppingBag, UserRound, X, ChevronDown } from 'lucide-react'
import { Logo } from '@/shared/Logo/Logo'
import { CustomDropdownMenu } from './CustomDropdownMenu'
import { IconButton } from './IconButton'

const NAV_LINKS = [
    { href: '/', label: 'Inicio' },
    { href: '#catalogo', label: 'Catálogo' },
    { href: '#contacto', label: 'Contacto' },
] as const

const CURRENCY = [
    { title: 'México', key: 'MXN' },
    { title: 'Estados Unidos', key: 'USD' }
]


interface Props {
    handleStoreBagClick: () => void;
    handleSearchClick: () => void;
}

export const CustomMenu = ({ handleStoreBagClick, handleSearchClick }: Props) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 border-b border-zinc-200 backdrop-blur-sm bg-white">
            <nav
                aria-label="Navegación principal"
                className="relative mx-auto flex h-18 max-w-360 items-center px-5 sm:px-10 lg:px-14"
            >
                {/* Layout Mobile */}
                <div className="flex w-full items-center justify-between lg:hidden">
                    <div className="flex items-center gap-1">
                        <IconButton
                            label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                            aria-expanded={isMenuOpen}
                            onClick={() => setIsMenuOpen((open) => !open)}
                        >
                            {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                        </IconButton>
                        <IconButton label="Buscar" onClick={handleSearchClick}>
                            <Search className="size-5" />
                        </IconButton>
                    </div>

                    <div className="absolute left-1/2 -translate-x-1/2">
                        <Logo />
                    </div>

                    <div className="flex items-center gap-1">
                        <IconButton label="Mi cuenta">
                            <UserRound className="size-5" />
                        </IconButton>
                        <IconButton label="Bolsa de compras" onClick={handleStoreBagClick}>
                            <ShoppingBag className="size-5" />
                        </IconButton>
                    </div>
                </div>

                {/* Layout Desktop */}
                <div className="hidden w-full items-center justify-between lg:flex">
                    <ul className="flex items-center gap-10">
                        {NAV_LINKS.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    className="text-[13px] font-medium uppercase tracking-[0.02em] transition-opacity hover:opacity-60"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="absolute left-1/2 -translate-x-1/2">
                        <Logo />
                    </div>

                    <div className="flex items-center gap-6">

                        <CustomDropdownMenu menuContent={CURRENCY} triggerElement={<button
                            type="button"
                            className="cursor-pointer flex items-center gap-1 text-[13px] font-medium uppercase transition-opacity hover:opacity-60"
                            aria-label="Seleccionar divisa"
                        >
                            MXN <ChevronDown />
                        </button>} />


                        <IconButton label="Buscar" onClick={handleSearchClick}>
                            <Search className="size-5" />
                        </IconButton>
                        <IconButton label="Mi cuenta">
                            <UserRound className="size-5" />
                        </IconButton>
                        <IconButton label="Bolsa de compras" onClick={handleStoreBagClick}>
                            <ShoppingBag className="size-5" />
                        </IconButton>
                    </div>
                </div>
            </nav>

            {/* Menú Desplegable Mobile */}
            {isMenuOpen && (
                <div className="border-t border-zinc-200 bg-white px-5 py-5 lg:hidden">
                    <ul className="flex flex-col gap-4">
                        {NAV_LINKS.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    className="block text-xs font-medium uppercase tracking-[0.08em]"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    )
}