import { HiInformationCircle } from 'react-icons/hi'

const NoResultsFound = () => {
    return (
        <div className="w-full py-6">
            <div className=" rounded-xl   mx-auto"  style={{
                        background: 'linear-gradient(to bottom right, rgb(235, 244, 255), #FFFFFF)', border: '1px solid #DBEAFE'
                    }}>
                <div className="flex flex-col items-center justify-center py-12 px-6">
                    {/* Information Icon */}
                    <div className="relative mb-6">
                    <div
                                className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center my-4"
                                style={{ backgroundColor: '#DBEAFE' }}
                            >
                                <HiInformationCircle size={25} className="text-lg" style={{ color: '#2563EB' }} />
                            </div>
                    </div>

                    {/* Main Message */}
                    <p className="text-lg font-bold mb-2" style={{ color: '#374151' }}>
                        No results match your search criteria.
                    </p>

                    {/* Secondary Message */}
                    <p className="text-base" style={{ color: '#6B7280' }}>
                        Adjust your filters and try again.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default NoResultsFound

