import { useSearchParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import CertificateSearch, { CertificateSearchFilters } from '@/components/shared/CertificateSearch'
import TradeResults from '@/components/shared/TradeResults'
import NoResultsFound from '@/components/shared/NoResultsFound'
import {
    CERTIFICATE_COUNT_CONFIG,
    DEFAULT_CERTIFICATE_SEARCH_FILTERS,
    MOCK_DATA_BY_TAB,
} from '@/constants/tradeResults.constant'

const CertificateCount = () => {
    const [searchParams] = useSearchParams()

    // Check if we have search params (results view) or not (search form view)
    const hasSearchParams = searchParams.toString().length > 0

    // Parse filters from URL params
    const getFiltersFromParams = (): CertificateSearchFilters => {
        const defaultFilters = DEFAULT_CERTIFICATE_SEARCH_FILTERS

        const filters: Partial<CertificateSearchFilters> = {}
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
            const mockData = MOCK_DATA_BY_TAB[CERTIFICATE_COUNT_CONFIG.tabKey] || []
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
                    {hasSearchParams && hasResults ? 'Certificate Count Statistics — Results' : 'Certificate Count Statistics'}
                </h2>
                <p className="text-sm" style={{ color: '#4B5563' }}>
                    {hasSearchParams && hasResults
                        ? 'Review certificate issuance data for the selected period and trade direction.'
                        : 'Review certificate issuance data for the selected period and trade direction.'}
                </p>
            </div>
            {hasSearchParams && filters && !hasResults ? (
                <>
                    <NoResultsFound />
                    <CertificateSearch />
                </>
            ) : hasSearchParams && filters && hasResults ? (
                <TradeResults 
                    filters={filters} 
                    config={CERTIFICATE_COUNT_CONFIG} 
                    onDataCheck={setHasResults}
                />
            ) : (
                <CertificateSearch />
            )}
        </div>
    )
}

export default CertificateCount
