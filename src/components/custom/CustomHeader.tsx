import { CustomDrawer } from "@/components/custom/CustomDrawer";
import { CustomMenu } from "@/components/custom/CustomMenu"
import { Searcher } from "@/components/custom/Searcher";
import { CartPage } from "@/mercuryStore/pages/Cart/CartPage";
import { useHandleHeader } from "@/mercuryStore/hooks/useHandleHeader";

export const CustomHeader = () => {
    const { isDrawerOpen, isSearchOpen, setIsDrawerOpen, setIsSearchOpen, handleDrawerOnClick, handleSearchOnClick } = useHandleHeader();

    return (
        <div>
            <CustomMenu handleStoreBagClick={handleDrawerOnClick} handleSearchClick={handleSearchOnClick} />
            <CustomDrawer isOpen={isDrawerOpen} title='Shop Bag' onOpenChange={setIsDrawerOpen} direction="right" >
                <CartPage />
            </CustomDrawer>
            <Searcher isOpen={isSearchOpen} onOpenChange={setIsSearchOpen} title="searchbar" />
        </div>
    )
}