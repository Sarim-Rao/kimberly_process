import classNames from '@/utils/classNames'
import withHeaderItem from '@/utils/hoc/withHeaderItem'
import appConfig from '@/configs/app.config'
import { Link } from 'react-router-dom'
import type { CommonProps } from '@/@types/common'

const _HeaderLogoSection = ({ className }: CommonProps) => {
    return (
        <Link
            to={appConfig.authenticatedEntryPath}
            className={classNames('flex items-center gap-3', className)}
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
            <div className="flex flex-col">
                <span className="text-lg font-bold text-gray-800 dark:text-gray-100">
                    KP Portal
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                    Dashboard
                </span>
            </div>
        </Link>
    )
}

const HeaderLogoSection = withHeaderItem(_HeaderLogoSection)

export default HeaderLogoSection

