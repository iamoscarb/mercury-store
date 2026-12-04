import { useState } from "react";

export const useHandleHeader = () => {

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const handleDrawerOnClick = () => { setIsDrawerOpen(true) }

    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const handleSearchOnClick = () => { setIsSearchOpen(true) }

    return {
        isDrawerOpen,
        isSearchOpen,
        setIsDrawerOpen,
        setIsSearchOpen,
        handleDrawerOnClick,
        handleSearchOnClick
    }
}
