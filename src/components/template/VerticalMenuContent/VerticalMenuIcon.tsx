import navigationIcon from '@/configs/navigation-icon.config'
import type { ElementType, ComponentPropsWithRef } from 'react'

type VerticalMenuIconProps = {
    icon: string
    gutter?: string
}

export const Icon = <T extends ElementType>({
    component,
    ...props
}: {
    header: T
} & ComponentPropsWithRef<T>) => {
    const Component = component
    return <Component {...props} />
}

const VerticalMenuIcon = ({ icon }: VerticalMenuIconProps) => {
    if (typeof icon !== 'string' && !icon) {
        return <></>
    }

    const iconData = navigationIcon[icon]
    
    if (!iconData) {
        return <></>
    }

    // Check if it's an image path (string) or a React component (JSX.Element)
    if (typeof iconData === 'string') {
        // It's an image path
        return (
            <span className="flex items-center">
                <img 
                    src={iconData} 
                    alt={icon} 
                    className="w-5 h-5 object-contain"
                />
            </span>
        )
    }

    // It's a React icon component
    return (
        <span className={`text-2xl`}>{iconData}</span>
    )
}

export default VerticalMenuIcon
