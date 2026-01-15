import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import {
    PERIOD_OPTIONS,
    YEAR_OPTIONS,
    TRADE_TYPE_OPTIONS,
    TRADE_COUNTRY_OPTIONS,
    DEFAULT_CERTIFICATE_SEARCH_FILTERS,
    SELECT_STYLES,
} from '@/constants/tradeResults.constant'

interface CertificateSearchProps {
    onSearch?: (filters: CertificateSearchFilters) => void
    initialFilters?: CertificateSearchFilters
}

export interface CertificateSearchFilters {
    startPeriod: string
    endPeriod: string
    startYear: string
    endYear: string
    tradeCountry: string
    tradeType: string
    tradeWith: string
}

const CertificateSearch = ({ onSearch, initialFilters }: CertificateSearchProps) => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    
    const defaultFilters = DEFAULT_CERTIFICATE_SEARCH_FILTERS

    const [filters, setFilters] = useState<CertificateSearchFilters>(
        initialFilters || defaultFilters
    )

    // Load filters from URL params if available
    useEffect(() => {
        const paramsFilters: Partial<CertificateSearchFilters> = {}
        const paramKeys: (keyof CertificateSearchFilters)[] = [
            'startPeriod',
            'endPeriod',
            'startYear',
            'endYear',
            'tradeCountry',
            'tradeType',
            'tradeWith',
        ]

        paramKeys.forEach((key) => {
            const value = searchParams.get(key)
            if (value) {
                paramsFilters[key] = value
            }
        })

        if (Object.keys(paramsFilters).length > 0) {
            setFilters({ ...defaultFilters, ...paramsFilters })
        }
    }, [])

    const handleFilterChange = (field: keyof CertificateSearchFilters, value: string) => {
        setFilters((prev) => ({
            ...prev,
            [field]: value,
        }))
    }

    const handleSearch = () => {
        const newSearchParams = new URLSearchParams()
        Object.entries(filters).forEach(([key, value]) => {
            newSearchParams.set(key, value)
        })
        navigate(`?${newSearchParams.toString()}`)
        onSearch?.(filters)
    }

    return (
        <div className=" py-2 ">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {/* Left Column */}
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2" style={{ color: '#2563EB' }}>
                                Start Period
                            </label>
                            <Select
                                options={PERIOD_OPTIONS}
                                value={PERIOD_OPTIONS.find((opt) => opt.value === filters.startPeriod)}
                                onChange={(option: any) =>
                                    handleFilterChange('startPeriod', option?.value || 'Q1')
                                }
                                isSearchable={false}
                                styles={SELECT_STYLES}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2" style={{ color: '#2563EB' }}>
                                End Period
                            </label>
                            <Select
                                options={PERIOD_OPTIONS}
                                value={PERIOD_OPTIONS.find((opt) => opt.value === filters.endPeriod)}
                                onChange={(option: any) =>
                                    handleFilterChange('endPeriod', option?.value || 'Q4')
                                }
                                isSearchable={false}
                                styles={SELECT_STYLES}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2" style={{ color: '#2563EB' }}>
                                Trade Country
                            </label>
                            <Select
                                options={TRADE_COUNTRY_OPTIONS}
                                value={TRADE_COUNTRY_OPTIONS.find((opt) => opt.value === filters.tradeCountry)}
                                onChange={(option: any) =>
                                    handleFilterChange('tradeCountry', option?.value || 'All Countries')
                                }
                                styles={SELECT_STYLES}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2" style={{ color: '#2563EB' }}>
                                Trade Type
                            </label>
                            <Select
                                options={[
                                    { value: 'All Trade Types', label: 'All Trade Types' },
                                    ...TRADE_TYPE_OPTIONS,
                                ]}
                                value={
                                    filters.tradeType === 'All Trade Types'
                                        ? { value: 'All Trade Types', label: 'All Trade Types' }
                                        : TRADE_TYPE_OPTIONS.find((opt) => opt.value === filters.tradeType)
                                }
                                onChange={(option: any) =>
                                    handleFilterChange('tradeType', option?.value || 'All Trade Types')
                                }
                                isSearchable={false}
                                styles={SELECT_STYLES}
                            />
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2" style={{ color: '#2563EB' }}>
                                Start Year
                            </label>
                            <Select
                                options={YEAR_OPTIONS}
                                value={YEAR_OPTIONS.find((opt) => opt.value === filters.startYear)}
                                onChange={(option: any) =>
                                    handleFilterChange('startYear', option?.value || '2024')
                                }
                                isSearchable={false}
                                styles={SELECT_STYLES}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2" style={{ color: '#2563EB' }}>
                                End Year
                            </label>
                            <Select
                                options={YEAR_OPTIONS}
                                value={YEAR_OPTIONS.find((opt) => opt.value === filters.endYear)}
                                onChange={(option: any) =>
                                    handleFilterChange('endYear', option?.value || '2024')
                                }
                                isSearchable={false}
                                styles={SELECT_STYLES}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2" style={{ color: '#2563EB' }}>
                                Trade With
                            </label>
                            <Select
                                options={TRADE_COUNTRY_OPTIONS}
                                value={TRADE_COUNTRY_OPTIONS.find((opt) => opt.value === filters.tradeWith)}
                                onChange={(option: any) =>
                                    handleFilterChange('tradeWith', option?.value || 'All Countries')
                                }
                                styles={SELECT_STYLES}
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-center mb-4">
                    <Button
                        variant="solid"
                        className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md"
                        onClick={handleSearch}
                    >
                        Search Data
                    </Button>
                </div>

                <p className="text-center text-xs" style={{ color: '#6B7280' }}>
                    Use the filters above to refine your certificate data search.
                </p>
            </div>
        </div>
    )
}

export default CertificateSearch

