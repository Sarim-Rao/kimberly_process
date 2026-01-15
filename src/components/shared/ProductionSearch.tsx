import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import { HiInformationCircle } from 'react-icons/hi'
import {
    PERIOD_OPTIONS,
    YEAR_OPTIONS,
    PRODUCTION_TYPE_OPTIONS,
    PRODUCTION_COUNTRY_OPTIONS,
    DEFAULT_PRODUCTION_SEARCH_FILTERS,
    SELECT_STYLES,
} from '@/constants/tradeResults.constant'

interface ProductionSearchProps {
    onSearch?: (filters: ProductionSearchFilters) => void
    initialFilters?: ProductionSearchFilters
}

export interface ProductionSearchFilters {
    startPeriod: string
    endPeriod: string
    startYear: string
    endYear: string
    productionType: string
    country: string
}

const ProductionSearch = ({ onSearch, initialFilters }: ProductionSearchProps) => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    
    const defaultFilters = DEFAULT_PRODUCTION_SEARCH_FILTERS

    const [filters, setFilters] = useState<ProductionSearchFilters>(
        initialFilters || defaultFilters
    )

    // Load filters from URL params if available
    useEffect(() => {
        const paramsFilters: Partial<ProductionSearchFilters> = {}
        const paramKeys: (keyof ProductionSearchFilters)[] = [
            'startPeriod',
            'endPeriod',
            'startYear',
            'endYear',
            'productionType',
            'country',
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

    const handleFilterChange = (field: keyof ProductionSearchFilters, value: string) => {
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
                                    handleFilterChange('endPeriod', option?.value || 'Q4')
                                }
                                isSearchable={false}
                                styles={SELECT_STYLES}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2" style={{ color: '#2563EB' }}>
                                Production Type
                            </label>
                            <Select
                                options={PRODUCTION_TYPE_OPTIONS}
                                value={PRODUCTION_TYPE_OPTIONS.find((opt) => opt.value === filters.productionType)}
                                onChange={(option: any) =>
                                    handleFilterChange('productionType', option?.value || 'All Production Types')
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
                                Country
                            </label>
                            <Select
                                options={PRODUCTION_COUNTRY_OPTIONS}
                                value={PRODUCTION_COUNTRY_OPTIONS.find((opt) => opt.value === filters.country)}
                                onChange={(option: any) =>
                                    handleFilterChange('country', option?.value || 'All Countries')
                                }
                                styles={SELECT_STYLES}
                            />
                        </div>
                    </div>
                </div>

                {/* About Production Types Info Box */}
                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl  border border-blue-200 dark:border-blue-800 w-1/2">
                    <div className="flex items-start gap-3">
                        <HiInformationCircle className="text-blue-600 dark:text-blue-400 text-xl mt-0.5 flex-shrink-0" />
                        <div>
                            <h4 className="text-sm font-semibold  mb-2" style={{color:'#1E40AF'}}>
                                About Production Types
                            </h4>
                            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1" style={{color:'#1D4ED8'}}>
                                <li> ASM — Artisanal Small Scale Mining</li>
                                <li> LSM — Large Scale Mining</li>
                                <li> Production - No Type (applies from 2003 to 2019)</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center mb-4">
                    <Button
                        variant="solid"
                        className="px-8 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md"
                        onClick={handleSearch}
                    >
                        Search Production Data
                    </Button>
                </div>

                <p className="text-center text-xs" style={{ color: '#6B7280' }}>
                    Use the filters above to refine your production data search.
                </p>
            </div>
        </div>
    )
}

export default ProductionSearch

