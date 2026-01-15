import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import {
    PERIOD_OPTIONS,
    YEAR_OPTIONS,
    TRADE_TYPE_OPTIONS,
    TRADE_COUNTRY_OPTIONS,
    HS_CODE_OPTIONS,
    DEFAULT_TRADE_SEARCH_FILTERS,
    SELECT_STYLES,
} from '@/constants/tradeResults.constant'

interface TradeSearchProps {
    onSearch?: (filters: TradeSearchFilters) => void
    initialFilters?: TradeSearchFilters
}

export interface TradeSearchFilters {
    startPeriod: string
    endPeriod: string
    startYear: string
    endYear: string
    tradeType: string
    tradeCountry: string
    countryOfOrigin: string
    hsCode: string
    tradeWith: string
}

const TradeSearch = ({ onSearch, initialFilters }: TradeSearchProps) => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    
    const defaultFilters = DEFAULT_TRADE_SEARCH_FILTERS

    const [filters, setFilters] = useState<TradeSearchFilters>(
        initialFilters || defaultFilters
    )

    // Load filters from URL params if available
    useEffect(() => {
        const paramsFilters: Partial<TradeSearchFilters> = {}
        const paramKeys: (keyof TradeSearchFilters)[] = [
            'startPeriod',
            'endPeriod',
            'startYear',
            'endYear',
            'tradeType',
            'tradeCountry',
            'countryOfOrigin',
            'hsCode',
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

    const handleFilterChange = (field: keyof TradeSearchFilters, value: string) => {
        setFilters((prev) => ({
            ...prev,
            [field]: value,
        }))
    }

    const handleSearch = () => {
        // Build query string from filters
        const params = new URLSearchParams()
        Object.entries(filters).forEach(([key, value]) => {
            if (value && value !== 'All Countries' && value !== 'All HS Codes') {
                params.set(key, value)
            }
        })

        // Navigate with query params
        navigate(`?${params.toString()}`)
        
        // Also call the onSearch callback if provided
        onSearch?.(filters)
    }

    return (
        <div className=" py-2">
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
                                    handleFilterChange('endPeriod', option?.value || 'Q1')
                                }
                                isSearchable={false}
                                styles={SELECT_STYLES}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2" style={{ color: '#2563EB' }}>
                                Trade Type
                            </label>
                            <Select
                                options={TRADE_TYPE_OPTIONS}
                                value={TRADE_TYPE_OPTIONS.find((opt) => opt.value === filters.tradeType)}
                                onChange={(option: any) =>
                                    handleFilterChange('tradeType', option?.value || 'Import')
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
                                HS Code
                            </label>
                            <Select
                                options={HS_CODE_OPTIONS}
                                value={HS_CODE_OPTIONS.find((opt) => opt.value === filters.hsCode)}
                                onChange={(option: any) =>
                                    handleFilterChange('hsCode', option?.value || 'All HS Codes')
                                }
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
                
                {/* Last field - full width */}
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-2" style={{ color: '#2563EB' }}>
                        Country of Origin
                    </label>
                    <Select
                        options={TRADE_COUNTRY_OPTIONS}
                        value={TRADE_COUNTRY_OPTIONS.find((opt) => opt.value === filters.countryOfOrigin)}
                        onChange={(option: any) =>
                            handleFilterChange('countryOfOrigin', option?.value || 'All Countries')
                        }
                        styles={SELECT_STYLES}
                    />
                </div>

                <div className="flex justify-center mb-4">
                    <Button
                        variant="solid"
                        className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md"
                        onClick={handleSearch}
                    >
                        Search Trade Data
                    </Button>
                </div>

                <p className="text-center text-xs " style={{color:'#6B7280'}}>
                    Use the filters above to refine your trade data search.
                </p>
            </div>
        </div>
    )
}

export default TradeSearch

