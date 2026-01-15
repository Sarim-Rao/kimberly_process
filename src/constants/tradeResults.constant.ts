import { ColumnDef } from '@tanstack/react-table'
import React from 'react'

export interface FieldConfig {
    key: string
    header: string
    accessorKey: string
    enableSorting?: boolean
    cellFormatter?: (value: any, row: any) => any
    showInTable?: boolean
    showInSummary?: boolean
}

export interface TradeResultsConfig {
    tabKey: string
    tableColumns: FieldConfig[]
    summaryFields: {
        label: string
        accessor: (data: any[]) => number
        formatter: (value: number) => string
    }[]
    searchCriteriaFormatter: (filters: any) => string
}

// Format helpers
const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
    }).format(value)
}

const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-US').format(value)
}

// Trade Statistics Configuration
export const TRADE_STATISTICS_CONFIG: TradeResultsConfig = {
    tabKey: 'trade-statistics',
    tableColumns: [
        {
            key: 'country',
            header: 'Country',
            accessorKey: 'country',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'tradeWith',
            header: 'Trade With',
            accessorKey: 'tradeWith',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'origin',
            header: 'Origin',
            accessorKey: 'origin',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'tradeType',
            header: 'Trade Type',
            accessorKey: 'tradeType',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'yearQuarter',
            header: 'Year/Quarter',
            accessorKey: 'yearQuarter',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'hsCode',
            header: 'HS Code',
            accessorKey: 'hsCode',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'carats',
            header: 'Carats (ct)',
            accessorKey: 'carats',
            enableSorting: true,
            showInTable: true,
            cellFormatter: (value) => formatNumber(value),
        },
        {
            key: 'value',
            header: 'Value (US$)',
            accessorKey: 'value',
            enableSorting: true,
            showInTable: true,
            cellFormatter: (value) => formatCurrency(value),
        },
        {
            key: 'published',
            header: 'Published',
            accessorKey: 'published',
            enableSorting: false,
            showInTable: true,
            cellFormatter: (value) => {
                return React.createElement(
                    'div',
                    { className: 'flex justify-center' },
                    React.createElement('div', {
                        className: value
                            ? 'w-3 h-3 rounded-full bg-green-500'
                            : 'w-3 h-3 rounded-full bg-gray-300',
                    })
                )
            },
        },
    ],
    summaryFields: [
        {
            label: 'Carats (ct)',
            accessor: (data) => data.reduce((sum, record: any) => sum + (record.carats || 0), 0),
            formatter: formatNumber,
        },
        {
            label: 'Value (US$)',
            accessor: (data) => data.reduce((sum, record: any) => sum + (record.value || 0), 0),
            formatter: formatCurrency,
        },
    ],
    searchCriteriaFormatter: (filters) => {
        const parts: string[] = []
        
        if (filters.tradeCountry !== 'All Countries' && filters.tradeWith !== 'All Countries') {
            parts.push(`${filters.tradeCountry} -> ${filters.tradeWith}`)
        } else if (filters.tradeCountry !== 'All Countries') {
            parts.push(filters.tradeCountry)
        } else if (filters.tradeWith !== 'All Countries') {
            parts.push(filters.tradeWith)
        }
        
        if (filters.tradeType && filters.tradeType !== 'All') {
            parts.push(`Trade Type: ${filters.tradeType}`)
        } else if (filters.tradeType === 'Import' || filters.tradeType === 'Export') {
            parts.push(`Trade Type: ${filters.tradeType}`)
        }
        
        if (filters.hsCode !== 'All HS Codes') {
            parts.push(`HS Code: ${filters.hsCode}`)
        } else {
            parts.push('HS Code: All')
        }
        
        const year = filters.startYear === filters.endYear 
            ? filters.startYear 
            : `${filters.startYear}-${filters.endYear}`
        const periodRange = filters.startPeriod === filters.endPeriod
            ? filters.startPeriod
            : `${filters.startPeriod}-${filters.endPeriod}`
        
        parts.push(`${year} ${periodRange}`)
        
        return parts.join(', ')
    },
}

// Production Statistics Configuration
export const PRODUCTION_STATISTICS_CONFIG: TradeResultsConfig = {
    tabKey: 'production-statistics',
    tableColumns: [
        {
            key: 'country',
            header: 'Country',
            accessorKey: 'country',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'productionType',
            header: 'Production Type',
            accessorKey: 'productionType',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'yearQuarter',
            header: 'Year/Quarter',
            accessorKey: 'yearQuarter',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'carats',
            header: 'Carats (ct)',
            accessorKey: 'carats',
            enableSorting: true,
            showInTable: true,
            cellFormatter: (value) => formatNumber(value),
        },
        {
            key: 'value',
            header: 'Value (US$)',
            accessorKey: 'value',
            enableSorting: true,
            showInTable: true,
            cellFormatter: (value) => formatCurrency(value),
        },
        {
            key: 'published',
            header: 'Published',
            accessorKey: 'published',
            enableSorting: false,
            showInTable: true,
            cellFormatter: (value) => {
                return React.createElement(
                    'div',
                    { className: 'flex justify-center' },
                    React.createElement('div', {
                        className: 'w-3 h-3 rounded-full',
                        style: {
                            backgroundColor: value ? '#22C55E' : '#EAB308',
                        },
                    })
                )
            },
        },
    ],
    summaryFields: [
        {
            label: 'Carats (ct)',
            accessor: (data) => data.reduce((sum, record: any) => sum + (record.carats || 0), 0),
            formatter: formatNumber,
        },
        {
            label: 'Value (US$)',
            accessor: (data) => data.reduce((sum, record: any) => sum + (record.value || 0), 0),
            formatter: formatCurrency,
        },
    ],
    searchCriteriaFormatter: (filters) => {
        const parts: string[] = []
        
        if (filters.country && filters.country !== 'All Countries') {
            parts.push(filters.country)
        }
        
        if (filters.productionType && filters.productionType !== 'All Production Types') {
            parts.push(`Production Type: ${filters.productionType}`)
        } else {
            parts.push('Production Type: All')
        }
        
        const year = filters.startYear === filters.endYear 
            ? filters.startYear 
            : `${filters.startYear}-${filters.endYear}`
        const periodRange = filters.startPeriod === filters.endPeriod
            ? filters.startPeriod
            : `${filters.startPeriod}-${filters.endPeriod}`
        
        parts.push(`${year} ${periodRange}`)
        
        return parts.join(', ')
    },
}

// Certificate Count Configuration
export const CERTIFICATE_COUNT_CONFIG: TradeResultsConfig = {
    tabKey: 'certificate-count',
    tableColumns: [
        {
            key: 'country',
            header: 'Country',
            accessorKey: 'country',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'tradeWith',
            header: 'Trade With',
            accessorKey: 'tradeWith',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'tradeType',
            header: 'Type',
            accessorKey: 'tradeType',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'yearQuarter',
            header: 'Year/Quarter',
            accessorKey: 'yearQuarter',
            enableSorting: true,
            showInTable: true,
        },
        {
            key: 'count',
            header: 'Count',
            accessorKey: 'count',
            enableSorting: true,
            showInTable: true,
            cellFormatter: (value) => formatNumber(value),
        },
        {
            key: 'published',
            header: 'Published',
            accessorKey: 'published',
            enableSorting: true,
            showInTable: true,
            cellFormatter: (value) => {
                return React.createElement(
                    'div',
                    { className: 'flex justify-center' },
                    React.createElement('div', {
                        className: 'w-3 h-3 rounded-full',
                        style: {
                            backgroundColor: value ? '#22C55E' : '#EAB308',
                        },
                    })
                )
            },
        },
    ],
    summaryFields: [
        {
            label: 'Certificate Count',
            accessor: (data) => data.length,
            formatter: formatNumber,
        },
    ],
    searchCriteriaFormatter: (filters) => {
        const parts: string[] = []
        
        if (filters.tradeCountry !== 'All Countries' && filters.tradeWith !== 'All Countries') {
            parts.push(`${filters.tradeCountry} -> ${filters.tradeWith}`)
        } else if (filters.tradeCountry !== 'All Countries') {
            parts.push(filters.tradeCountry)
        } else if (filters.tradeWith !== 'All Countries') {
            parts.push(filters.tradeWith)
        }
        
        if (filters.tradeType && filters.tradeType !== 'All Trade Types') {
            parts.push(`Trade Type: ${filters.tradeType}`)
        } else {
            parts.push('Trade Type: All')
        }
        
        const year = filters.startYear === filters.endYear 
            ? filters.startYear 
            : `${filters.startYear}-${filters.endYear}`
        const periodRange = filters.startPeriod === filters.endPeriod
            ? filters.startPeriod
            : `${filters.startPeriod}-${filters.endPeriod}`
        
        parts.push(`${year} ${periodRange}`)
        
        return parts.join(', ')
    },
}

// Export all configurations
export const TRADE_RESULTS_CONFIGS = {
    'trade-statistics': TRADE_STATISTICS_CONFIG,
    'production-statistics': PRODUCTION_STATISTICS_CONFIG,
    'certificate-count': CERTIFICATE_COUNT_CONFIG,
}

// ==================== Search Form Constants ====================

// Common Options
export const PERIOD_OPTIONS = [
    { value: 'Q1', label: 'Q1' },
    { value: 'Q2', label: 'Q2' },
    { value: 'Q3', label: 'Q3' },
    { value: 'Q4', label: 'Q4' },
]

export const YEAR_OPTIONS = [
    { value: '2024', label: '2024' },
    { value: '2023', label: '2023' },
    { value: '2022', label: '2022' },
    { value: '2021', label: '2021' },
]

// Trade Search Options
export const TRADE_TYPE_OPTIONS = [
    { value: 'Import', label: 'Import' },
    { value: 'Export', label: 'Export' },
]

export const TRADE_COUNTRY_OPTIONS = [
    { value: 'All Countries', label: 'All Countries' },
    { value: 'USA', label: 'USA' },
    { value: 'UK', label: 'UK' },
    { value: 'Canada', label: 'Canada' },
]

export const HS_CODE_OPTIONS = [
    { value: 'All HS Codes', label: 'All HS Codes' },
    { value: '7102.10', label: '7102.10' },
    { value: '7102.31', label: '7102.31' },
]

// Production Search Options
export const PRODUCTION_TYPE_OPTIONS = [
    { value: 'All Production Types', label: 'All Production Types' },
    { value: 'ASM', label: 'ASM' },
    { value: 'LSM', label: 'LSM' },
    { value: 'Production - No Type', label: 'Production - No Type' },
]

export const PRODUCTION_COUNTRY_OPTIONS = [
    { value: 'All Countries', label: 'All Countries' },
    { value: 'Angola', label: 'Angola' },
    { value: 'Botswana', label: 'Botswana' },
    { value: 'Canada', label: 'Canada' },
    { value: 'Russia', label: 'Russia' },
    { value: 'South Africa', label: 'South Africa' },
]

// Default Filters
export const DEFAULT_TRADE_SEARCH_FILTERS = {
    startPeriod: 'Q1',
    endPeriod: 'Q1',
    startYear: '2024',
    endYear: '2024',
    tradeType: 'Import',
    tradeCountry: 'All Countries',
    countryOfOrigin: 'All Countries',
    hsCode: 'All HS Codes',
    tradeWith: 'All Countries',
}

export const DEFAULT_PRODUCTION_SEARCH_FILTERS = {
    startPeriod: 'Q1',
    endPeriod: 'Q4',
    startYear: '2024',
    endYear: '2024',
    productionType: 'All Production Types',
    country: 'All Countries',
}

export const DEFAULT_CERTIFICATE_SEARCH_FILTERS = {
    startPeriod: 'Q1',
    endPeriod: 'Q4',
    startYear: '2024',
    endYear: '2024',
    tradeCountry: 'All Countries',
    tradeType: 'All Trade Types',
    tradeWith: 'All Countries',
}

// Select Styles
export const SELECT_STYLES = {
    control: (provided: any, state: any) => ({
        ...provided,
        borderRadius: '0.5rem',
        borderColor: state.isFocused ? '#E5E7EB' : '#E5E7EB',
        backgroundColor: state.isFocused ? '#F9FAFB' : '#F9FAFB',
        boxShadow: state.isFocused ? '0 0 0 1px #E5E7EB' : 'none',
        '&:hover': {
            borderColor: '#E5E7EB',
        },
    }),
}

// ==================== Mock Data for Tables ====================

// Trade Statistics Mock Data
export const MOCK_TRADE_DATA = [
    {
        country: 'Angola',
        tradeWith: 'United States',
        origin: 'Angola',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 125450,
        value: 8425000,
        published: true,
    },
    {
        country: 'Angola',
        tradeWith: 'United States',
        origin: 'Not Specified',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 98320,
        value: 6890000,
        published: true,
    },
    {
        country: 'Angola',
        tradeWith: 'United States',
        origin: 'Angola',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 142680,
        value: 9750000,
        published: true,
    },
    {
        country: 'Angola',
        tradeWith: 'United States',
        origin: 'Angola',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.21',
        carats: 156890,
        value: 11250000,
        published: true,
    },
    {
        country: 'Botswana',
        tradeWith: 'Belgium',
        origin: 'Botswana',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 200000,
        value: 15000000,
        published: true,
    },
    {
        country: 'Canada',
        tradeWith: 'India',
        origin: 'Canada',
        tradeType: 'Import',
        yearQuarter: '2023 Q2',
        hsCode: '7102.31',
        carats: 95000,
        value: 7200000,
        published: true,
    },
    {
        country: 'Russia',
        tradeWith: 'UAE',
        origin: 'Russia',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 180000,
        value: 12000000,
        published: true,
    },
    {
        country: 'South Africa',
        tradeWith: 'China',
        origin: 'South Africa',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 175000,
        value: 13000000,
        published: true,
    },
    {
        country: 'Namibia',
        tradeWith: 'USA',
        origin: 'Namibia',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 165000,
        value: 11000000,
        published: false,
    },
    {
        country: 'Zimbabwe',
        tradeWith: 'UK',
        origin: 'Zimbabwe',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 140000,
        value: 9800000,
        published: true,
    },
    {
        country: 'Tanzania',
        tradeWith: 'Germany',
        origin: 'Tanzania',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 155000,
        value: 10500000,
        published: true,
    },
    {
        country: 'Sierra Leone',
        tradeWith: 'France',
        origin: 'Sierra Leone',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 135000,
        value: 9500000,
        published: false,
    },
    {
        country: 'Lesotho',
        tradeWith: 'Japan',
        origin: 'Lesotho',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 150000,
        value: 11200000,
        published: true,
    },
    {
        country: 'Ghana',
        tradeWith: 'Switzerland',
        origin: 'Ghana',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 145000,
        value: 10800000,
        published: true,
    },
    {
        country: 'Guinea',
        tradeWith: 'Netherlands',
        origin: 'Guinea',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 160000,
        value: 12000000,
        published: false,
    },
    {
        country: 'Ivory Coast',
        tradeWith: 'Italy',
        origin: 'Ivory Coast',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 170000,
        value: 12800000,
        published: true,
    },
    {
        country: 'Liberia',
        tradeWith: 'Spain',
        origin: 'Liberia',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 138000,
        value: 10300000,
        published: true,
    },
    {
        country: 'Mozambique',
        tradeWith: 'Portugal',
        origin: 'Mozambique',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 148000,
        value: 11100000,
        published: false,
    },
    {
        country: 'DRC',
        tradeWith: 'Belgium',
        origin: 'DRC',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 162000,
        value: 12200000,
        published: true,
    },
    {
        country: 'Central African Republic',
        tradeWith: 'France',
        origin: 'Central African Republic',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 152000,
        value: 11400000,
        published: true,
    },
    {
        country: 'Madagascar',
        tradeWith: 'UK',
        origin: 'Madagascar',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 158000,
        value: 11900000,
        published: false,
    },
    {
        country: 'Malawi',
        tradeWith: 'USA',
        origin: 'Malawi',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 142000,
        value: 10700000,
        published: true,
    },
    {
        country: 'Zambia',
        tradeWith: 'China',
        origin: 'Zambia',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 168000,
        value: 12600000,
        published: true,
    },
    {
        country: 'Kenya',
        tradeWith: 'India',
        origin: 'Kenya',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 155000,
        value: 11600000,
        published: true,
    },
    {
        country: 'Ethiopia',
        tradeWith: 'UAE',
        origin: 'Ethiopia',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 148000,
        value: 11100000,
        published: false,
    },
    {
        country: 'Sudan',
        tradeWith: 'Egypt',
        origin: 'Sudan',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 165000,
        value: 12400000,
        published: true,
    },
    {
        country: 'Chad',
        tradeWith: 'Turkey',
        origin: 'Chad',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 172000,
        value: 12900000,
        published: true,
    },
    {
        country: 'Niger',
        tradeWith: 'Morocco',
        origin: 'Niger',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 160000,
        value: 12000000,
        published: false,
    },
    {
        country: 'Mali',
        tradeWith: 'Algeria',
        origin: 'Mali',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 175000,
        value: 13100000,
        published: true,
    },
    {
        country: 'Burkina Faso',
        tradeWith: 'Tunisia',
        origin: 'Burkina Faso',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 168000,
        value: 12600000,
        published: true,
    },
    {
        country: 'Senegal',
        tradeWith: 'Mauritania',
        origin: 'Senegal',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 162000,
        value: 12200000,
        published: false,
    },
    {
        country: 'Botswana',
        tradeWith: 'Belgium',
        origin: 'Botswana',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 200000,
        value: 15000000,
        published: true,
    },
    {
        country: 'Canada',
        tradeWith: 'India',
        origin: 'Canada',
        tradeType: 'Import',
        yearQuarter: '2023 Q2',
        hsCode: '7102.31',
        carats: 95000,
        value: 7200000,
        published: true,
    },
    {
        country: 'Russia',
        tradeWith: 'UAE',
        origin: 'Russia',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 180000,
        value: 12000000,
        published: true,
    },
    {
        country: 'South Africa',
        tradeWith: 'China',
        origin: 'South Africa',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 175000,
        value: 13000000,
        published: true,
    },
    {
        country: 'Namibia',
        tradeWith: 'USA',
        origin: 'Namibia',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 165000,
        value: 11000000,
        published: false,
    },
    {
        country: 'Zimbabwe',
        tradeWith: 'UK',
        origin: 'Zimbabwe',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 140000,
        value: 9800000,
        published: true,
    },
    {
        country: 'Tanzania',
        tradeWith: 'Germany',
        origin: 'Tanzania',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 155000,
        value: 10500000,
        published: true,
    },
    {
        country: 'Sierra Leone',
        tradeWith: 'France',
        origin: 'Sierra Leone',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 135000,
        value: 9500000,
        published: false,
    },
    {
        country: 'Lesotho',
        tradeWith: 'Japan',
        origin: 'Lesotho',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 150000,
        value: 11200000,
        published: true,
    },
    {
        country: 'Ghana',
        tradeWith: 'Switzerland',
        origin: 'Ghana',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 145000,
        value: 10800000,
        published: true,
    },
    {
        country: 'Guinea',
        tradeWith: 'Netherlands',
        origin: 'Guinea',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 160000,
        value: 12000000,
        published: false,
    },
    {
        country: 'Ivory Coast',
        tradeWith: 'Italy',
        origin: 'Ivory Coast',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 170000,
        value: 12800000,
        published: true,
    },
    {
        country: 'Liberia',
        tradeWith: 'Spain',
        origin: 'Liberia',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 138000,
        value: 10300000,
        published: true,
    },
    {
        country: 'Mozambique',
        tradeWith: 'Portugal',
        origin: 'Mozambique',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 148000,
        value: 11100000,
        published: false,
    },
    {
        country: 'DRC',
        tradeWith: 'Belgium',
        origin: 'DRC',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 162000,
        value: 12200000,
        published: true,
    },
    {
        country: 'Central African Republic',
        tradeWith: 'France',
        origin: 'Central African Republic',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 152000,
        value: 11400000,
        published: true,
    },
    {
        country: 'Madagascar',
        tradeWith: 'UK',
        origin: 'Madagascar',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 158000,
        value: 11900000,
        published: false,
    },
    {
        country: 'Malawi',
        tradeWith: 'USA',
        origin: 'Malawi',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 142000,
        value: 10700000,
        published: true,
    },
    {
        country: 'Zambia',
        tradeWith: 'China',
        origin: 'Zambia',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 168000,
        value: 12600000,
        published: true,
    },
    {
        country: 'Kenya',
        tradeWith: 'India',
        origin: 'Kenya',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 155000,
        value: 11600000,
        published: true,
    },
    {
        country: 'Ethiopia',
        tradeWith: 'UAE',
        origin: 'Ethiopia',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 148000,
        value: 11100000,
        published: false,
    },
    {
        country: 'Sudan',
        tradeWith: 'Egypt',
        origin: 'Sudan',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 165000,
        value: 12400000,
        published: true,
    },
    {
        country: 'Chad',
        tradeWith: 'Turkey',
        origin: 'Chad',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 172000,
        value: 12900000,
        published: true,
    },
    {
        country: 'Niger',
        tradeWith: 'Morocco',
        origin: 'Niger',
        tradeType: 'Export',
        yearQuarter: '2023 Q4',
        hsCode: '7102.31',
        carats: 160000,
        value: 12000000,
        published: false,
    },
    {
        country: 'Mali',
        tradeWith: 'Algeria',
        origin: 'Mali',
        tradeType: 'Export',
        yearQuarter: '2023 Q1',
        hsCode: '7102.10',
        carats: 175000,
        value: 13100000,
        published: true,
    },
    {
        country: 'Burkina Faso',
        tradeWith: 'Tunisia',
        origin: 'Burkina Faso',
        tradeType: 'Export',
        yearQuarter: '2023 Q2',
        hsCode: '7102.21',
        carats: 168000,
        value: 12600000,
        published: true,
    },
    {
        country: 'Senegal',
        tradeWith: 'Mauritania',
        origin: 'Senegal',
        tradeType: 'Export',
        yearQuarter: '2023 Q3',
        hsCode: '7102.10',
        carats: 162000,
        value: 12200000,
        published: false,
    },
]

// Production Statistics Mock Data
export const MOCK_PRODUCTION_DATA = [
    {
        country: 'Angola',
        productionType: 'ASM',
        yearQuarter: '2024 Q1',
        carats: 125450,
        value: 8425000,
        published: true,
    },
    {
        country: 'Botswana',
        productionType: 'LSM',
        yearQuarter: '2024 Q2',
        carats: 245680,
        value: 18500000,
        published: true,
    },
    {
        country: 'Canada',
        productionType: 'LSM',
        yearQuarter: '2024 Q3',
        carats: 189320,
        value: 14200000,
        published: false,
    },
    {
        country: 'South Africa',
        productionType: 'ASM',
        yearQuarter: '2024 Q4',
        carats: 156890,
        value: 11250000,
        published: true,
    },
    {
        country: 'Russia',
        productionType: 'LSM',
        yearQuarter: '2024 Q1',
        carats: 220000,
        value: 16500000,
        published: true,
    },
    {
        country: 'Namibia',
        productionType: 'ASM',
        yearQuarter: '2024 Q2',
        carats: 175000,
        value: 13200000,
        published: false,
    },
    {
        country: 'Zimbabwe',
        productionType: 'LSM',
        yearQuarter: '2024 Q3',
        carats: 195000,
        value: 14800000,
        published: true,
    },
    {
        country: 'Tanzania',
        productionType: 'ASM',
        yearQuarter: '2024 Q4',
        carats: 168000,
        value: 12500000,
        published: true,
    },
    {
        country: 'Sierra Leone',
        productionType: 'ASM',
        yearQuarter: '2024 Q1',
        carats: 145000,
        value: 10800000,
        published: false,
    },
    {
        country: 'Lesotho',
        productionType: 'LSM',
        yearQuarter: '2024 Q2',
        carats: 185000,
        value: 14000000,
        published: true,
    },
    {
        country: 'Ghana',
        productionType: 'ASM',
        yearQuarter: '2024 Q3',
        carats: 160000,
        value: 12000000,
        published: true,
    },
    {
        country: 'Guinea',
        productionType: 'LSM',
        yearQuarter: '2024 Q4',
        carats: 210000,
        value: 15800000,
        published: true,
    },
]

// Certificate Count Mock Data
export const MOCK_CERTIFICATE_DATA = [
    {
        country: 'Angola',
        tradeWith: 'United States',
        tradeType: 'Export',
        yearQuarter: '2024 Q1',
        count: 125,
        published: true,
    },
    {
        country: 'Botswana',
        tradeWith: 'Belgium',
        tradeType: 'Export',
        yearQuarter: '2024 Q1',
        count: 89,
        published: true,
    },
    {
        country: 'Canada',
        tradeWith: 'India',
        tradeType: 'Import',
        yearQuarter: '2024 Q1',
        count: 156,
        published: true,
    },
    {
        country: 'Russia',
        tradeWith: 'UAE',
        tradeType: 'Export',
        yearQuarter: '2024 Q1',
        count: 203,
        published: false,
    },
    {
        country: 'South Africa',
        tradeWith: 'China',
        tradeType: 'Export',
        yearQuarter: '2024 Q1',
        count: 178,
        published: true,
    },
    {
        country: 'Namibia',
        tradeWith: 'USA',
        tradeType: 'Export',
        yearQuarter: '2024 Q2',
        count: 142,
        published: true,
    },
    {
        country: 'Zimbabwe',
        tradeWith: 'UK',
        tradeType: 'Export',
        yearQuarter: '2024 Q2',
        count: 95,
        published: false,
    },
    {
        country: 'Tanzania',
        tradeWith: 'Germany',
        tradeType: 'Export',
        yearQuarter: '2024 Q2',
        count: 167,
        published: true,
    },
    {
        country: 'Sierra Leone',
        tradeWith: 'France',
        tradeType: 'Export',
        yearQuarter: '2024 Q2',
        count: 134,
        published: true,
    },
    {
        country: 'Lesotho',
        tradeWith: 'Japan',
        tradeType: 'Export',
        yearQuarter: '2024 Q3',
        count: 98,
        published: false,
    },
    {
        country: 'Ghana',
        tradeWith: 'Switzerland',
        tradeType: 'Export',
        yearQuarter: '2024 Q3',
        count: 211,
        published: true,
    },
    {
        country: 'Guinea',
        tradeWith: 'Netherlands',
        tradeType: 'Export',
        yearQuarter: '2024 Q3',
        count: 145,
        published: true,
    },
    {
        country: 'Ivory Coast',
        tradeWith: 'Italy',
        tradeType: 'Export',
        yearQuarter: '2024 Q3',
        count: 189,
        published: false,
    },
    {
        country: 'Liberia',
        tradeWith: 'Spain',
        tradeType: 'Export',
        yearQuarter: '2024 Q4',
        count: 112,
        published: true,
    },
    {
        country: 'Mozambique',
        tradeWith: 'Portugal',
        tradeType: 'Export',
        yearQuarter: '2024 Q4',
        count: 176,
        published: true,
    },
    {
        country: 'DRC',
        tradeWith: 'Belgium',
        tradeType: 'Export',
        yearQuarter: '2024 Q4',
        count: 198,
        published: true,
    },
    {
        country: 'Central African Republic',
        tradeWith: 'France',
        tradeType: 'Export',
        yearQuarter: '2024 Q4',
        count: 154,
        published: false,
    },
    {
        country: 'Madagascar',
        tradeWith: 'UK',
        tradeType: 'Export',
        yearQuarter: '2024 Q4',
        count: 167,
        published: true,
    },
]

// Mock Data Map by Tab Key
export const MOCK_DATA_BY_TAB: Record<string, any[]> = {
    'trade-statistics': MOCK_TRADE_DATA,
    'production-statistics': MOCK_PRODUCTION_DATA,
    'certificate-count': MOCK_CERTIFICATE_DATA,
}

