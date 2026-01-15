import classNames from '@/utils/classNames'
import withHeaderItem from '@/utils/hoc/withHeaderItem'
import type { CommonProps } from '@/@types/common'

const _HeaderOverview = ({ className }: CommonProps) => {
    return (
        <div className={classNames('flex items-center gap-1 ml-36', className)}>
            <img
                src="/img/others/overview.png"
                alt="Overview"
                className="w-4 h-4 object-contain"
            />
            <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                Overview
            </span>
        </div>
    )
}

const HeaderOverview = withHeaderItem(_HeaderOverview)

export default HeaderOverview

