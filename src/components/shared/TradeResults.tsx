import { useSearchParams } from 'react-router-dom'
import { ColumnDef, flexRender, useReactTable, getCoreRowModel, getSortedRowModel } from '@tanstack/react-table'
import Table from '@/components/ui/Table'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import { MdEdit } from 'react-icons/md'
import { TradeSearchFilters } from './TradeSearch'
import { useState, useEffect } from 'react'
import { TradeResultsConfig, MOCK_DATA_BY_TAB } from '@/constants/tradeResults.constant'

interface TradeResultsProps {
    filters: TradeSearchFilters | Record<string, any>
    config: TradeResultsConfig
    data?: any[] // Optional data prop, if not provided will use mock data
    onDataCheck?: (hasData: boolean) => void // Callback to notify parent if data exists
}

const TradeResults = ({ filters, config, data: externalData, onDataCheck }: TradeResultsProps) => {
    const [searchParams, setSearchParams] = useSearchParams()
    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)

    // Use external data if provided, otherwise use mock data from constants based on config
    // TODO: Replace with actual API call
    const mockData = externalData || MOCK_DATA_BY_TAB[config.tabKey] || []
    
    // Notify parent if data exists
    useEffect(() => {
        if (onDataCheck) {
            onDataCheck(mockData.length > 0)
        }
    }, [mockData.length, onDataCheck])

    // Build columns from config
    const columns: ColumnDef<any>[] = config.tableColumns
        .filter((field) => field.showInTable !== false)
        .map((field) => ({
            header: field.header,
            accessorKey: field.accessorKey,
            enableSorting: field.enableSorting !== false,
            cell: field.cellFormatter
                ? ({ row }: any) => {
                      const value = row.original[field.accessorKey]
                      return field.cellFormatter!(value, row.original)
                  }
                : undefined,
        }))

    const [sorting, setSorting] = useState<any[]>([])

    const table = useReactTable({
        data: mockData,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        onSortingChange: setSorting,
        state: {
            sorting,
        },
    })

    const totalPages = Math.ceil(mockData.length / pageSize)
    const startIndex = (currentPage - 1) * pageSize
    const endIndex = startIndex + pageSize
    const paginatedData = mockData.slice(startIndex, endIndex)

    const pageSizeOptions = [
        { value: 10, label: '10' },
        { value: 25, label: '25' },
        { value: 50, label: '50' },
        { value: 100, label: '100' },
    ]

    // Calculate which pages to show - always show at least 3 page numbers
    const getVisiblePages = () => {
        const pages: (number | string)[] = []
        
        if (totalPages <= 3) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i)
            }
            if (totalPages === 1) {
                pages.push(2, 3)
            } else if (totalPages === 2) {
                pages.push(3)
            }
        } else if (currentPage <= 3) {
            // Always show 1, 2, 3 and then dots if there are more pages
            pages.push(1, 2, 3)
            if (totalPages > 3) {
                pages.push('...')
            }
        } else if (currentPage >= totalPages - 1) {
            // Show first page, dots, then last 3 pages
            pages.push(1)
            pages.push('...')
            pages.push(totalPages - 2, totalPages - 1, totalPages)
        } else {
            // Show first page, dots, current-1, current, current+1, dots
            pages.push(1)
            pages.push('...')
            pages.push(currentPage - 1, currentPage, currentPage + 1)
            if (currentPage + 1 < totalPages) {
                pages.push('...')
            }
        }
        return pages
    }

    const handleEditSearch = () => {
        setSearchParams({})
    }

    // Calculate summary values using config
    const summaryValues = config.summaryFields.map((field) => ({
        label: field.label,
        value: field.accessor(mockData),
        formatted: field.formatter(field.accessor(mockData)),
    }))

    return (
        <div className="w-full py-6">
            {/* Search Criteria Summary */}
            <div className="rounded-lg shadow-sm p-4 mb-6" style={{ backgroundColor: '#E5E7EB' }}>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm mb-0" style={{ color: '#374151' }}>
                            Showing results for:{' '}
                        </p>
                        <span className="text-sm font-medium" style={{ color: '#4B5563' }}>
                            {config.searchCriteriaFormatter(filters)}
                        </span>
                    </div>
                    <Button
                        variant="solid"
                        size="sm"
                        className="text-white"
                        style={{ backgroundColor: '#E8F4F8', color: '#2563EB' }}
                        onClick={handleEditSearch}
                        icon={<MdEdit />}
                    >
                        Edit Search
                    </Button>
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm mb-6 w-full">
                <Table overflow={false} compact className="w-full" style={{ tableLayout: 'fixed', width: '100%' }}>
                    <Table.THead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <Table.Tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <Table.Th
                                        key={header.id}
                                        className="py-2 px-2 sm:px-3 text-[11px] sm:text-xs md:text-sm whitespace-nowrap"
                                        style={{ backgroundColor: '#E5E7EB' }}
                                    >
                                        {header.isPlaceholder ? null : (
                                            <div
                                                className={`flex items-center justify-center gap-1 ${
                                                    header.column.getCanSort()
                                                        ? 'cursor-pointer select-none'
                                                        : ''
                                                }`}
                                                onClick={header.column.getToggleSortingHandler()}
                                            >
                                                <span className="text-center whitespace-nowrap" style={{ color: '#2563EB' }}>
                                                    {flexRender(
                                                        header.column.columnDef.header,
                                                        header.getContext(),
                                                    )}
                                                </span>
                                                {header.column.getCanSort() && (
                                                    <Table.Sorter
                                                        sort={header.column.getIsSorted()}
                                                    />
                                                )}
                                            </div>
                                        )}
                                    </Table.Th>
                                ))}
                            </Table.Tr>
                        ))}
                    </Table.THead>
                    <Table.TBody>
                        {paginatedData.length > 0 ? (
                            paginatedData.map((row, index) => (
                                <Table.Tr key={index}>
                                    {config.tableColumns
                                        .filter((field) => field.showInTable !== false)
                                        .map((field) => {
                                            const value = row[field.accessorKey]
                                            const displayValue = field.cellFormatter
                                                ? field.cellFormatter(value, row)
                                                : value
                                            return (
                                                <Table.Td key={field.key} className="text-center py-2 px-2 sm:px-3 text-[11px] sm:text-xs md:text-sm break-words">
                                                    {displayValue}
                                                </Table.Td>
                                            )
                                        })}
                                </Table.Tr>
                            ))
                        ) : (
                            <Table.Tr>
                                <Table.Td
                                    colSpan={config.tableColumns.filter((f) => f.showInTable !== false).length}
                                    className="text-center py-8 text-gray-500"
                                >
                                    No data available
                                </Table.Td>
                            </Table.Tr>
                        )}
                    </Table.TBody>
                </Table>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {/* Subtotals Card */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Subtotals
                    </h3>
                    <div className="space-y-3">
                        {summaryValues.map((summary, index) => (
                            <div key={index} className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                    {summary.label}
                                </span>
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                    {summary.formatted}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Grand Totals Card */}
                <div
                    className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6"
                    style={{
                        background: 'linear-gradient(to bottom right, rgb(235, 244, 255), #FFFFFF)',
                    }}
                >
                    <h3 className="text-lg font-semibold mb-4" style={{ color: '#2563EB' }}>
                        Grand Totals
                    </h3>
                    <div className="space-y-3">
                        {summaryValues.map((summary, index) => (
                            <div key={index} className="flex justify-between items-center">
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                    {summary.label}
                                </span>
                                <span className="text-sm font-medium" style={{ color: '#2563EB' }}>
                                    {summary.formatted}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Pagination */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                            Rows per page:
                        </span>
                        <Select
                            size="sm"
                            menuPlacement="top"
                            isSearchable={false}
                            value={pageSizeOptions.find((opt) => opt.value === pageSize)}
                            options={pageSizeOptions}
                            onChange={(option: any) => setPageSize(option?.value || 10)}
                            styles={{
                                control: (provided: any) => ({
                                    ...provided,
                                    backgroundColor: '#F9FAFB',
                                    borderColor: '#E5E7EB',
                                    borderRadius: '0.5rem',
                                    minHeight: '32px',
                                }),
                            }}
                        />
                    </div>
                    <div className="flex items-center gap-1">
                        <button
                            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className={`px-3 py-1 text-sm font-medium ${
                                currentPage === 1
                                    ? 'text-gray-400 cursor-not-allowed'
                                    : 'text-gray-600 hover:text-gray-900 cursor-pointer'
                            }`}
                        >
                            Previous
                        </button>
                        {getVisiblePages().map((page, index) => {
                            if (page === '...') {
                                return (
                                    <span key={`ellipsis-${index}`} className="px-2 text-gray-600">
                                        ...
                                    </span>
                                )
                            }
                            const pageNum = page as number
                            const isDisabled = pageNum > totalPages
                            const isActive = currentPage === pageNum

                            return (
                                <button
                                    key={page}
                                    onClick={() => !isDisabled && setCurrentPage(pageNum)}
                                    disabled={isDisabled}
                                    className={`px-3 py-1 text-sm font-medium rounded ${
                                        isActive
                                            ? 'text-white'
                                            : isDisabled
                                            ? 'text-gray-300 cursor-not-allowed'
                                            : 'text-gray-600 hover:text-gray-900 cursor-pointer'
                                    }`}
                                    style={
                                        isActive ? { backgroundColor: '#2563EB' } : {}
                                    }
                                >
                                    {page}
                                </button>
                            )
                        })}
                        <button
                            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                            className={`px-3 py-1 text-sm font-medium ${
                                currentPage === totalPages
                                    ? 'text-gray-400 cursor-not-allowed'
                                    : 'text-gray-600 hover:text-gray-900 cursor-pointer'
                            }`}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TradeResults
