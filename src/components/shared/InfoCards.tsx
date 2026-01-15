import { FaRegLightbulb } from 'react-icons/fa'

const InfoCards = () => {
    const quickLinks = [
        { label: 'User Manual', path: '#' },
        { label: 'KP Website', path: '#' },
        { label: 'Support Center', path: '#' },
    ]

    return (
        <div className="flex flex-col gap-6 mt-6 w-full">
            <div className="flex gap-6 w-full">
            {/* Getting Started Card */}
            <div className="bg-white rounded-xl p-4 shadow-sm flex-shrink-0" style={{ width: '60%' }}>
                <div className="flex items-start gap-4">
                    <div
                        className="w-15 h-15 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#1772FD' }}
                    >
                        <FaRegLightbulb className="text-white text-2xl" />
                    </div>
                    <div className="flex-1">
                        <h3 
                            className="text-gray-900 mb-3"
                            style={{ 
                                fontSize: '16px', 
                                fontWeight: 600, 
                                height: '17px',
                                lineHeight: '17px'
                            }}
                        >
                            Getting Started
                        </h3>
                        <div className="space-y-3">
                            <p 
                                className="text-gray-600"
                                style={{ 
                                    fontSize: '14px',
                                    fontWeight: 'normal',
                                    lineHeight: '1.5'
                                }}
                            >
                                Welcome to your Kimberley Process dashboard. This platform provides you with secure access to critical diamond trade data, production metrics, and certificate statistics.
                            </p>
                            <p 
                                className="text-gray-600"
                                style={{ 
                                    fontSize: '14px',
                                    fontWeight: 'normal',
                                    lineHeight: '1.5'
                                }}
                            >
                                Use the navigation menu on the left to explore different sections. If you need assistance, visit our help center or contact support.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Links Card */}
            <div className="bg-white rounded-xl p-4 shadow-sm flex flex-col flex-shrink-0" style={{ width: '40%' }}>
                <h3 
                    className="text-gray-900 mb-4"
                    style={{ 
                        fontSize: '16px', 
                        fontWeight: 600, 
                        height: '17px',
                        lineHeight: '17px'
                    }}
                >
                    Quick Links
                </h3>
                <ul className="flex flex-col justify-between flex-1">
                    {quickLinks.map((link, index) => (
                        <li key={index} className="flex items-center gap-3">
                            <div
                                className="w-2 h-2 rounded-full flex-shrink-0"
                                style={{ backgroundColor: '#1772FD' }}
                            />
                            <a
                                href={link.path}
                                className="text-gray-600 hover:text-gray-900 transition-colors"
                                style={{ 
                                    fontSize: '14px',
                                    fontWeight: 'normal'
                                }}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            </div>
            
            {/* Quick Tips Card */}
            <div style={{ width: '35%' }} className="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between flex-shrink-0 ml-auto" >
                <div className="flex items-start gap-4 flex-1">
                    <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: '#1772FD' }}
                    >
                        <FaRegLightbulb className="text-yellow-400 text-xl" />
                    </div>
                    <div className="flex-1">
                        <h3 
                            className="text-gray-900 mb-1"
                            style={{ 
                                fontSize: '16px', 
                                fontWeight: 600, 
                                height: '17px',
                                lineHeight: '17px'
                            }}
                        >
                            Quick Tips
                        </h3>
                        <div className="flex items-center gap-2 mb-2">
                            <div
                                className="w-2 h-2 rounded-full flex-shrink-0"
                                style={{ backgroundColor: '#1772FD' }}
                            />
                            <span 
                                className="text-gray-500"
                                style={{ 
                                    fontSize: '8px',
                                    fontWeight: 'normal'
                                }}
                            >
                                KP portal
                            </span>
                        </div>
                     <div className='flex items-center justify-between'>
                     <p 
                            className="text-gray-600 text-[8px] min-[801px]:text-[12px]"
                            style={{ 
                                fontWeight: 'normal',
                            }}
                        >
                            Access your country's key statistics and reports via the left menu.
                        </p>
                        <button
                     className="px-4 py-2 rounded-lg text-white font-medium whitespace-nowrap flex-shrink-0"
                     style={{ 
                         backgroundColor: '#1772FD',
                         fontSize: '9px'
                     }}
                 >
                     Start Now
                 </button>
                     </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default InfoCards

