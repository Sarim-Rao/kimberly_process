import { useSearchParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import TradeSearch, { TradeSearchFilters } from '@/components/shared/TradeSearch'
import TradeResults from '@/components/shared/TradeResults'
import NoResultsFound from '@/components/shared/NoResultsFound'
import {
    TRADE_STATISTICS_CONFIG,
    DEFAULT_TRADE_SEARCH_FILTERS,
    MOCK_DATA_BY_TAB,
} from '@/constants/tradeResults.constant'

const TradeStatistics = () => {
    const [searchParams] = useSearchParams()

    // Check if we have search params (results view) or not (search form view)
    const hasSearchParams = searchParams.toString().length > 0

    // Parse filters from URL params
    const getFiltersFromParams = (): TradeSearchFilters => {
        const defaultFilters = DEFAULT_TRADE_SEARCH_FILTERS

        const filters: Partial<TradeSearchFilters> = {}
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
                filters[key] = value
            }
        })

        return { ...defaultFilters, ...filters }
    }

    const filters = hasSearchParams ? getFiltersFromParams() : null
    const [hasResults, setHasResults] = useState(true)

    // Check if there are results when search params exist
    useEffect(() => {
        if (hasSearchParams && filters) {
            const mockData = MOCK_DATA_BY_TAB[TRADE_STATISTICS_CONFIG.tabKey] || []
            // For now, check if mock data exists. In real app, this would check filtered results
            // TODO: Replace with actual filtered data check
            setHasResults(mockData.length > 0)
        } else {
            setHasResults(true)
        }
    }, [hasSearchParams, filters])

    return (
        <div className="w-full overflow-x-hidden flex flex-col pb-6">
            <div className="w-full py-6">
                <h2 className="text-2xl font-bold mb-1" style={{ color: '#2563EB' }}>
                    {hasSearchParams && hasResults ? 'Trade Statistics — Results' : 'Trade Statistics'}
                </h2>
                <p className="text-sm" style={{ color: '#4B5563' }}>
                    {hasSearchParams && hasResults
                        ? 'View detailed trade records based on your selected criteria.'
                        : 'Search and access international rough diamond trade data.'}
                </p>
            </div>
            {hasSearchParams && filters && !hasResults ? (
                <>
                    <NoResultsFound />
                    <TradeSearch />
                </>
            ) : hasSearchParams && filters && hasResults ? (
                <TradeResults 
                    filters={filters} 
                    config={TRADE_STATISTICS_CONFIG} 
                    onDataCheck={setHasResults}
                />
            ) : (
                <TradeSearch />
            )}
        </div>
    )
}

export default TradeStatistics

