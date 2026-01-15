import SideNav from '@/components/template/SideNav'
import Header from '@/components/template/Header'
import MobileNav from '@/components/template/MobileNav'
import HeaderLogoSection from '@/components/template/HeaderLogoSection'
import HeaderOverview from '@/components/template/HeaderOverview'
import HeaderBell from '@/components/template/HeaderBell'
import HeaderFAQ from '@/components/template/HeaderFAQ'
import UserProfileDropdown from '@/components//template/UserProfileDropdown'
import LayoutBase from '@/components//template/LayoutBase'
import useResponsive from '@/utils/hooks/useResponsive'
import { LAYOUT_COLLAPSIBLE_SIDE, SIDE_NAV_WIDTH, SIDE_NAV_COLLAPSED_WIDTH, HEADER_HEIGHT } from '@/constants/theme.constant'
import { useLocation } from 'react-router-dom'
import { useSessionUser } from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import classNames from '@/utils/classNames'
import withHeaderItem from '@/utils/hoc/withHeaderItem'
import type { CommonProps } from '@/@types/common'

const _HeaderWelcome = ({ className }: CommonProps) => {
    const { userName } = useSessionUser((state) => state.user)
    
    return (
        <div className={classNames('flex items-center gap-1 ml-36', className)}>
            <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                Welcome, {userName || 'Jane Smith'}
            </span>
        </div>
    )
}

const HeaderWelcome = withHeaderItem(_HeaderWelcome)

const CollapsibleSide = ({ children }: CommonProps) => {
    const { larger, smaller } = useResponsive()
    const location = useLocation()
    const isHomePage = location.pathname === '/home'
    const sideNavCollapse = useThemeStore((state) => state.layout.sideNavCollapse)
    
    const sidebarWidth = sideNavCollapse ? SIDE_NAV_COLLAPSED_WIDTH : SIDE_NAV_WIDTH

    return (
        <LayoutBase
            type={LAYOUT_COLLAPSIBLE_SIDE}
            className="app-layout-collapsible-side flex flex-auto flex-col h-screen overflow-hidden"
        >
            <Header
                className="shadow-sm dark:shadow-2xl w-full fixed top-0 left-0 right-0 z-20"
                headerStart={
                    <>
                        {!larger.lg && <MobileNav />}
                        {larger.lg && <HeaderLogoSection />}
                        {isHomePage ? <HeaderOverview /> : <HeaderWelcome />}
                    </>
                }
                headerEnd={
                    <>
                        {isHomePage && <HeaderBell />}
                        {isHomePage && <HeaderFAQ />}
                        <UserProfileDropdown hoverable={false} />
                    </>
                }
            />
            <div className="flex flex-auto min-w-0 items-stretch relative overflow-hidden" style={{ marginTop: `${HEADER_HEIGHT}px`, height: `calc(100vh - ${HEADER_HEIGHT}px)` }}>
                {larger.lg && (
                    <div 
                        className="fixed left-0 z-10"
                        style={{ 
                            top: `${HEADER_HEIGHT}px`, 
                            bottom: 0,
                            height: `calc(100vh - ${HEADER_HEIGHT}px)`
                        }}
                    >
                        <SideNav />
                    </div>
                )}
                <div 
                    className="flex flex-col flex-auto min-w-0 relative w-full overflow-y-auto"
                    style={{ 
                        height: `calc(100vh - ${HEADER_HEIGHT}px)`,
                        marginLeft: larger.lg ? `${sidebarWidth}px` : '0'
                    }}
                >
                    <div className="flex flex-auto flex-col">
                        {children}
                    </div>
                </div>
            </div>
        </LayoutBase>
    )
}

export default CollapsibleSide
