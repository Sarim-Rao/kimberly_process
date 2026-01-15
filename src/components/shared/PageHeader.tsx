import { useSessionUser } from '@/store/authStore'
import Avatar from '@/components/ui/Avatar'
import UserProfileDropdown from '@/components/template/UserProfileDropdown'
import { PiUserDuotone } from 'react-icons/pi'

const PageHeader = () => {
    const { userName, avatar } = useSessionUser((state) => state.user)

    const avatarProps = {
        ...(avatar ? { src: avatar } : { icon: <PiUserDuotone /> }),
    }

    return (
        <div className="w-full px-6 py-4 bg-white dark:bg-gray-800">
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Welcome, {userName || 'Jane Smith'}
                    </h1>
                </div>
                <div className="flex items-center gap-3">
                    <Avatar size={40} {...avatarProps} />
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {userName || 'Jane Smith'}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                            Super Admin
                        </span>
                    </div>
                    <UserProfileDropdown />
                </div>
            </div>
        </div>
    )
}

export default PageHeader

