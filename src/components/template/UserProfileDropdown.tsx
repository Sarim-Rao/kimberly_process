import { useState } from 'react'
import Dropdown from '@/components/ui/Dropdown'
import withHeaderItem from '@/utils/hoc/withHeaderItem'
import { useSessionUser } from '@/store/authStore'
import { Link, useLocation } from 'react-router-dom'
import { PiSignOutDuotone } from 'react-icons/pi'
import LogoutConfirmationModal from '@/components/shared/LogoutConfirmationModal'
import type { JSX } from 'react'

type DropdownList = {
    label: string
    path: string
    icon: JSX.Element
}

const dropdownItemList: DropdownList[] = []

const _UserDropdown = () => {
    const { userName, email, authority } = useSessionUser((state) => state.user)
    const location = useLocation()
    const isHomePage = location.pathname === '/home'
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false)

    const handleSignOut = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        // Use setTimeout to allow dropdown to close first, then open modal
        setTimeout(() => {
            setIsLogoutModalOpen(true)
        }, 100)
    }

    const role = authority && authority.length > 0 
        ? authority[0].charAt(0).toUpperCase() + authority[0].slice(1)
        : 'Super Admin'

    return (
        <>
        <Dropdown
            className="flex"
            toggleClassName="flex items-center"
            renderTitle={
                <div className={`cursor-pointer flex items-center gap-2 pl-4 ${isHomePage ? 'border-l' : ''}`} style={isHomePage ? { borderColor: '#E5E7EB' } : {}}>
                    <img
                        src="/img/others/user.jpg"
                        alt={userName || 'User'}
                        className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {userName || 'Jane Smith'}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                            {role}
                        </span>
                    </div>
                    <svg
                        className="w-4 h-4 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                        />
                    </svg>
                </div>
            }
            placement="bottom-end"
        >
            <Dropdown.Item variant="header">
                <div className="py-2 px-3 flex items-center gap-3">
                    <img
                        src="/img/others/user.jpg"
                        alt={userName || 'User'}
                        className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                        <div className="font-bold text-gray-900 dark:text-gray-100">
                            {userName || 'Anonymous'}
                        </div>
                        <div className="text-xs">
                            {email || 'No email available'}
                        </div>
                    </div>
                </div>
            </Dropdown.Item>
            <Dropdown.Item variant="divider" />
            {dropdownItemList.map((item) => (
                <Dropdown.Item
                    key={item.label}
                    eventKey={item.label}
                    className="px-0"
                >
                    <Link className="flex h-full w-full px-2" to={item.path}>
                        <span className="flex gap-2 items-center w-full">
                            <span className="text-xl">{item.icon}</span>
                            <span>{item.label}</span>
                        </span>
                    </Link>
                </Dropdown.Item>
            ))}
            <Dropdown.Item
                eventKey="Sign Out"
                className="gap-2"
                onClick={handleSignOut}
            >
                <span className="text-xl text-red-500">
                    <PiSignOutDuotone />
                </span>
                <span className="text-red-500">Sign Out</span>
            </Dropdown.Item>
        </Dropdown>
        <LogoutConfirmationModal
            isOpen={isLogoutModalOpen}
            onClose={() => setIsLogoutModalOpen(false)}
        />
    </>
    )
}

const UserDropdown = withHeaderItem(_UserDropdown)

export default UserDropdown
