import { useState } from 'react'
import Tooltip from '@/components/ui/Tooltip'
import Menu from '@/components/ui/Menu'
import AuthorityCheck from '@/components/shared/AuthorityCheck'
import VerticalMenuIcon from './VerticalMenuIcon'
import LogoutConfirmationModal from '@/components/shared/LogoutConfirmationModal'
import { Link } from 'react-router-dom'
import Dropdown from '@/components/ui/Dropdown'
import type { CommonProps } from '@/@types/common'
import type { Direction } from '@/@types/theme'
import type { NavigationTree } from '@/@types/navigation'

const { MenuItem } = Menu

interface CollapsedItemProps extends CommonProps {
    nav: NavigationTree
    direction?: Direction
    onLinkClick?: (link: { key: string; title: string; path: string }) => void
    t: (
        key: string,
        fallback?: string | Record<string, string | number>,
    ) => string
    renderAsIcon?: boolean
    userAuthority: string[]
    currentKey?: string
    parentKeys?: string[]
}

interface DefaultItemProps {
    nav: NavigationTree
    onLinkClick?: (link: { key: string; title: string; path: string }) => void
    sideCollapsed?: boolean
    t: (
        key: string,
        fallback?: string | Record<string, string | number>,
    ) => string
    indent?: boolean
    userAuthority: string[]
    showIcon?: boolean
    showTitle?: boolean
}

interface VerticalMenuItemProps extends CollapsedItemProps, DefaultItemProps {}

const CollapsedItem = ({
    nav,
    children,
    direction,
    renderAsIcon,
    onLinkClick,
    userAuthority,
    t,
    currentKey
}: CollapsedItemProps) => {
    const isLogout = nav.key === 'logout'
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false)

    const handleLogoutClick = (e: React.MouseEvent) => {
        if (isLogout) {
            e.preventDefault()
            e.stopPropagation()
            setIsLogoutModalOpen(true)
        } else {
            onLinkClick?.({
                key: nav.key,
                title: nav.title,
                path: nav.path,
            })
        }
    }

    return (
        <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
            {renderAsIcon ? (
                <Tooltip
                    title={t(nav.translateKey, nav.title)}
                    placement={direction === 'rtl' ? 'left' : 'right'}
                >
                    {children}
                </Tooltip>
            ) : (
                <Dropdown.Item active={currentKey === nav.key}>
                    {isLogout ? (
                        <div
                            className="h-full w-full flex items-center outline-hidden cursor-pointer"
                            onClick={handleLogoutClick}
                        >
                            <span>{t(nav.translateKey, nav.title)}</span>
                        </div>
                    ) : nav.path ? (
                        <Link
                            className="h-full w-full flex items-center outline-hidden"
                            to={nav.path}
                            target={nav.isExternalLink ? '_blank' : ''}
                            onClick={() =>
                                onLinkClick?.({
                                    key: nav.key,
                                    title: nav.title,
                                    path: nav.path,
                                })
                            }
                        >
                            <span>{t(nav.translateKey, nav.title)}</span>
                        </Link>
                    ) : (
                        <span>{t(nav.translateKey, nav.title)}</span>
                    )}
                </Dropdown.Item>
            )}
            {isLogout && (
                <LogoutConfirmationModal
                    isOpen={isLogoutModalOpen}
                    onClose={() => setIsLogoutModalOpen(false)}
                />
            )}
        </AuthorityCheck>
    )
}

const DefaultItem = (props: DefaultItemProps) => {
    const {
        nav,
        onLinkClick,
        showTitle,
        indent,
        showIcon = true,
        userAuthority,
        t,
    } = props

    const isLogout = nav.key === 'logout'
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false)

    const handleLogoutClick = (e: React.MouseEvent) => {
        if (isLogout) {
            e.preventDefault()
            e.stopPropagation()
            setIsLogoutModalOpen(true)
        } else {
            onLinkClick?.({
                key: nav.key,
                title: nav.title,
                path: nav.path,
            })
        }
    }

    return (
        <AuthorityCheck userAuthority={userAuthority} authority={nav.authority}>
            <MenuItem 
                key={nav.key} 
                eventKey={nav.key} 
                dotIndent={indent}
                className={isLogout ? 'text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300' : ''}
            >
                {isLogout ? (
                    <div
                        className={`flex items-center gap-2 h-full w-full cursor-pointer ${isLogout ? 'text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300' : ''}`}
                        onClick={handleLogoutClick}
                    >
                        {showIcon && <VerticalMenuIcon icon={nav.icon} />}
                        {showTitle && <span>{t(nav.translateKey, nav.title)}</span>}
                    </div>
                ) : (
                    <Link
                        to={nav.path}
                        className={`flex items-center gap-2 h-full w-full ${isLogout ? 'text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300' : ''}`}
                        target={nav.isExternalLink ? '_blank' : ''}
                        onClick={handleLogoutClick}
                    >
                        {showIcon && <VerticalMenuIcon icon={nav.icon} />}
                        {showTitle && <span>{t(nav.translateKey, nav.title)}</span>}
                    </Link>
                )}
            </MenuItem>
            {isLogout && (
                <LogoutConfirmationModal
                    isOpen={isLogoutModalOpen}
                    onClose={() => setIsLogoutModalOpen(false)}
                />
            )}
        </AuthorityCheck>
    )
}

const VerticalSingleMenuItem = ({
    nav,
    onLinkClick,
    sideCollapsed,
    direction,
    indent,
    renderAsIcon,
    userAuthority,
    showIcon,
    showTitle,
    t,
    currentKey,
    parentKeys
}: Omit<VerticalMenuItemProps, 'title' | 'translateKey'>) => {
    return (
        <>
            {sideCollapsed ? (
                <CollapsedItem
                    currentKey={currentKey}
                    parentKeys={parentKeys}
                    nav={nav}
                    direction={direction}
                    renderAsIcon={renderAsIcon}
                    userAuthority={userAuthority}
                    t={t}
                    onLinkClick={onLinkClick}
                >
                    <DefaultItem
                        nav={nav}
                        sideCollapsed={sideCollapsed}
                        userAuthority={userAuthority}
                        showIcon={showIcon}
                        showTitle={showTitle}
                        t={t}
                        onLinkClick={onLinkClick}
                    />
                </CollapsedItem>
            ) : (
                <DefaultItem
                    nav={nav}
                    sideCollapsed={sideCollapsed}
                    userAuthority={userAuthority}
                    showIcon={showIcon}
                    showTitle={showTitle}
                    indent={indent}
                    t={t}
                    onLinkClick={onLinkClick}
                />
            )}
        </>
    )
}

export default VerticalSingleMenuItem
