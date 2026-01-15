import { FaSortUp, FaSortDown } from 'react-icons/fa'
import classNames from '../utils/classNames'

export type SorterProps = {
    className?: string
    sort?: boolean | 'asc' | 'desc'
}

const Sorter = ({ sort, className }: SorterProps) => {
    const activeColor = 'text-primary'
    const inactiveColor = 'text-gray-400'

    const getUpArrowColor = () => {
        if (sort === 'asc') {
            return activeColor
        }
        return inactiveColor
    }

    const getDownArrowColor = () => {
        if (sort === 'desc') {
            return activeColor
        }
        return inactiveColor
    }

    return (
        <div className={classNames('inline-flex flex-col items-center gap-0.5', className)}>
            <FaSortUp className={getUpArrowColor()} />
            <FaSortDown className={getDownArrowColor()} />
        </div>
    )
}

export default Sorter
