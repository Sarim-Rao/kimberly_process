import { FaRegBell } from 'react-icons/fa6'
import withHeaderItem from '@/utils/hoc/withHeaderItem'
import type { CommonProps } from '@/@types/common'

const _HeaderBell = ({ className }: CommonProps) => {
    return (
        <div className={className} role="button">
            <FaRegBell className="text-xl text-gray-600 dark:text-gray-400" />
        </div>
    )
}

const HeaderBell = withHeaderItem(_HeaderBell)

export default HeaderBell

