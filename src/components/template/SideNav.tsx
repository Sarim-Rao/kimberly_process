import classNames from '@/utils/classNames'
import VerticalMenuContent from '@/components/template/VerticalMenuContent'
import { useThemeStore } from '@/store/themeStore'
import { useSessionUser } from '@/store/authStore'
import { useRouteKeyStore } from '@/store/routeKeyStore'
import navigationConfig from '@/configs/navigation.config'
import appConfig from '@/configs/app.config'
import { Link } from 'react-router-dom'
import {
    SIDE_NAV_WIDTH,
    SIDE_NAV_COLLAPSED_WIDTH,
    SIDE_NAV_CONTENT_GUTTER,
    HEADER_HEIGHT,
    LOGO_X_GUTTER,
} from '@/constants/theme.constant'
import type { Mode } from '@/@types/theme'

type SideNavProps = {
    translationSetup?: boolean
    background?: boolean
    className?: string
    contentClass?: string
    mode?: Mode
}

const sideNavStyle = {
    width: SIDE_NAV_WIDTH,
    minWidth: SIDE_NAV_WIDTH,
}

const sideNavCollapseStyle = {
    width: SIDE_NAV_COLLAPSED_WIDTH,
    minWidth: SIDE_NAV_COLLAPSED_WIDTH,
}

const SideNav = ({
    translationSetup = appConfig.activeNavTranslation,
    background = true,
    className,
    contentClass,
    mode,
}: SideNavProps) => {
    const defaultMode = useThemeStore((state) => state.mode)
    const direction = useThemeStore((state) => state.direction)
    const sideNavCollapse = useThemeStore(
        (state) => state.layout.sideNavCollapse,
    )

    const currentRouteKey = useRouteKeyStore((state) => state.currentRouteKey)

    const userAuthority = useSessionUser((state) => state.user.authority)

    return (
        <div
            style={sideNavCollapse ? sideNavCollapseStyle : sideNavStyle}
            className={classNames(
                'side-nav',
                background && 'side-nav-bg',
                !sideNavCollapse && 'side-nav-expand',
                className,
            )}
        >
            <div 
                className={classNames('side-nav-content', contentClass)} 
                style={{ 
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    paddingTop: '1rem',
                    paddingBottom: '1rem'
                }}
            >
                {sideNavCollapse && (
                    <div className="px-2 pb-4 flex justify-center">
                        <Link
                            to={appConfig.authenticatedEntryPath}
                            className="flex items-center justify-center"
                        >
                            <div
                                className="flex items-center justify-center rounded-xl w-10 h-10"
                                style={{ backgroundColor: '#1772FD' }}
                            >
                                <img
                                    src="/img/logo/logo.png"
                                    alt="KP Portal Logo"
                                    className="object-contain w-[90%] h-[90%] p-2"
                                />
                            </div>
                        </Link>
                    </div>
                )}
                <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
                    <VerticalMenuContent
                        collapsed={sideNavCollapse}
                        navigationTree={navigationConfig}
                        routeKey={currentRouteKey}
                        direction={direction}
                        translationSetup={translationSetup}
                        userAuthority={userAuthority || []}
                    />
                </div>
                {!sideNavCollapse && (
                    <div 
                        className="px-4 pt-4"
                        style={{
                            marginTop: 'auto'
                        }}
                    >
                        <div className="flex items-center gap-3 bg-white rounded-lg p-3 border" style={{ borderColor: '#E6E7EC' }}>
                            <div 
                                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: '#2563EB' }}
                            >
                                <img
                                    src="/img/logo/logo.png"
                                    alt="KP Portal Logo"
                                    className="object-contain w-[90%] h-[90%] p-2"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold" style={{ color: '#000000' }}>
                                    Version 2.1.0
                                </span>
                                <span className="text-xs" style={{ color: '#105C15' }}>
                                    Copyright. 2025 KP Portal
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default SideNav
