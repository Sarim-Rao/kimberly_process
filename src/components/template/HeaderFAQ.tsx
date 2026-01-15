import { FaRegCircleQuestion } from 'react-icons/fa6'
import withHeaderItem from '@/utils/hoc/withHeaderItem'
import type { CommonProps } from '@/@types/common'

const _HeaderFAQ = ({ className }: CommonProps) => {
    return (
        <div className={className} role="button">
            <FaRegCircleQuestion className="text-xl text-gray-600 dark:text-gray-400" />
        </div>
    )
}

const HeaderFAQ = withHeaderItem(_HeaderFAQ)

export default HeaderFAQ

