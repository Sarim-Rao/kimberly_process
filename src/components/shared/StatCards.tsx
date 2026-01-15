import { Link } from 'react-router-dom'
import { FaChartLine } from 'react-icons/fa6'
import { FaIndustry } from 'react-icons/fa6'
import { FaCertificate } from 'react-icons/fa'
import { FaChartBar } from 'react-icons/fa6'

const StatCards = () => {
    const cards = [
        {
            icon: <FaChartLine />,
            title: 'Trade Statistics',
            subtitle: 'View import & export data',
            path: '/trade-statistics',
        },
        {
            icon: <FaIndustry />,
            title: 'Production Statistics',
            subtitle: 'Track production metrics',
            path: '/production-statistics',
        },
        {
            icon: <FaCertificate />,
            title: 'Certificate Counts',
            subtitle: 'Monitor certificate data',
            path: '/certificate-count',
        },
        {
            icon: <FaChartBar />,
            title: 'Analysis Tools',
            subtitle: 'Advanced data analysis',
            path: '/statistics-analysis',
        },
    ]

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, index) => (
                <Link
                    key={index}
                    to={card.path}
                    className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                >
                    <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                        style={{ backgroundColor: '#1772FD' }}
                    >
                        <span className="text-white text-xl">{card.icon}</span>
                    </div>
                    <h3 
                        className="text-gray-900 mb-2"
                        style={{ 
                            fontSize: '16px', 
                            fontWeight: 600, 
                            height: '17px',
                            lineHeight: '17px'
                        }}
                    >
                        {card.title}
                    </h3>
                    <p 
                        className="text-gray-500"
                        style={{ 
                            fontSize: '14px',
                            fontWeight: 'normal'
                        }}
                    >
                        {card.subtitle}
                    </p>
                </Link>
            ))}
        </div>
    )
}

export default StatCards

