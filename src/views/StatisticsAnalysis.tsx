import { useState, useMemo } from 'react'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import Avatar from '@/components/ui/Avatar'
import { countryList } from '@/constants/countries.constant'
import { HiDownload, HiInformationCircle } from 'react-icons/hi'
import classNames from '@/utils/classNames'

interface CountryYear {
    country: string
    countryCode: string
    availableYears: number[]
    selectedYears: number[]
}

const StatisticsAnalysis = () => {
    const [selectedCountry, setSelectedCountry] = useState<string | null>(null)
    const [currentCountryData, setCurrentCountryData] = useState<CountryYear | null>(null)
    const [selectedFormat, setSelectedFormat] = useState<string>('zip')

    // Generate random available years for a country (between 2015-2024)
    const generateRandomYears = (countryCode: string): number[] => {
        const minYear = 2015
        const maxYear = 2024
        const numYears = Math.floor(Math.random() * 5) + 3 // 3-7 years
        const years: number[] = []
        
        while (years.length < numYears) {
            const year = Math.floor(Math.random() * (maxYear - minYear + 1)) + minYear
            if (!years.includes(year)) {
                years.push(year)
            }
        }
        
        return years.sort((a, b) => a - b) // Sort in ascending order
    }

    // Prepare country options with flags
    const countryOptions = useMemo(() => {
        return countryList.map((country) => ({
            value: country.value,
            label: country.label,
            flag: country.value,
        }))
    }, [])

    // Handle country selection
    const handleCountryChange = (option: any) => {
        if (!option) {
            setSelectedCountry(null)
            setCurrentCountryData(null)
            return
        }

        const countryCode = option.value
        const countryName = option.label
        
        // Set selected country to show in dropdown
        setSelectedCountry(countryCode)
        
        // Generate random years for this country (mapped in sequence)
        const availableYears = generateRandomYears(countryCode)

        // Set current country data
        setCurrentCountryData({
            country: countryName,
            countryCode,
            availableYears,
            selectedYears: [],
        })
    }

    // Format options
    const formatOptions = [
        { value: 'zip', label: 'ZIP' },
        { value: 'json', label: 'JSON' },
        { value: 'csv', label: 'CSV' },
        { value: 'excel', label: 'Excel' },
    ]

    // Custom option component for Select to show flags
    const formatOptionLabel = ({ label, flag }: any) => (
        <div className="flex items-center gap-2">
            <Avatar
                size={20}
                shape="circle"
                src={`/img/countries/${flag}.png`}
                alt={label}
            />
            <span>{label}</span>
        </div>
    )

    // Custom value component to show selected country with flag
    const formatValueLabel = (option: any) => {
        if (!option) return null
        return (
            <div className="flex items-center gap-2">
                <Avatar
                    size={20}
                    shape="circle"
                    src={`/img/countries/${option.flag}.png`}
                    alt={option.label}
                />
                <span>{option.label}</span>
            </div>
        )
    }

    // Handle year selection/deselection
    const toggleYear = (year: number) => {
        if (!currentCountryData) return

        const yearIndex = currentCountryData.selectedYears.indexOf(year)
        if (yearIndex >= 0) {
            // Remove year
            setCurrentCountryData({
                ...currentCountryData,
                selectedYears: currentCountryData.selectedYears.filter((y) => y !== year),
            })
        } else {
            // Add year (in sorted order)
            const newYears = [...currentCountryData.selectedYears, year].sort((a, b) => a - b)
            setCurrentCountryData({
                ...currentCountryData,
                selectedYears: newYears,
            })
        }
    }

    // Get total selected years count
    const totalSelectedYears = useMemo(() => {
        return currentCountryData?.selectedYears.length || 0
    }, [currentCountryData])

    // Check if download is enabled
    const isDownloadEnabled = totalSelectedYears > 0 && selectedFormat !== ''

    // Handle download
    const handleDownload = () => {
        if (!isDownloadEnabled || !currentCountryData) return

        // Create download data
        const downloadData = {
            country: currentCountryData.country,
            countryCode: currentCountryData.countryCode,
            selectedYears: currentCountryData.selectedYears,
            format: selectedFormat,
            generatedAt: new Date().toISOString(),
        }

        // Create and download file based on format
        if (selectedFormat === 'json') {
            const dataStr = JSON.stringify(downloadData, null, 2)
            const dataBlob = new Blob([dataStr], { type: 'application/json' })
            const url = URL.createObjectURL(dataBlob)
            const link = document.createElement('a')
            link.href = url
            link.download = `statistics-analysis-${currentCountryData.countryCode}-${new Date().getTime()}.json`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            URL.revokeObjectURL(url)
        } else {
            // For CSV and Excel, you would implement the conversion logic here
            alert(`Download as ${selectedFormat.toUpperCase()} is not yet implemented`)
        }
    }

    return (
        <div className="w-full overflow-x-hidden flex flex-col pb-6">
            <div className="w-full py-6">
                <h2 className="text-2xl font-bold mb-1" style={{ color: '#2563EB' }}>
                    Statistics Analysis
                </h2>
                <p className="text-sm mb-6" style={{ color: '#4B5563' }}>
                    Select countries and years to generate and download statistics analysis data.
                </p>

                <div className="flex flex-col gap-6">
                    {/* Left Column - Country and Available Years */}
                    <div className="space-y-6">
                        {/* Country Selection */}
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                            <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                                Country
                            </label>
                            <div style={{ width: '50%' }}>
                                <Select
                                    options={countryOptions}
                                    value={countryOptions.find((opt) => opt.value === selectedCountry) || null}
                                    onChange={handleCountryChange}
                                    formatOptionLabel={formatOptionLabel}
                                    isSearchable={true}
                                    placeholder="Select a country"
                                    isClearable={true}
                                    onMenuOpen={() => {
                                        // Focus the input and move cursor to end when menu opens
                                        setTimeout(() => {
                                            const input = document.querySelector('input[id*="react-select"]') as HTMLInputElement
                                            if (input) {
                                                input.focus()
                                                const length = input.value.length
                                                input.setSelectionRange(length, length)
                                            }
                                        }, 150)
                                    }}
                                    styles={{
                                        control: (provided: any) => ({
                                            ...provided,
                                            backgroundColor: '#F9FAFB',
                                            borderColor: '#E5E7EB',
                                            borderRadius: '0.5rem',
                                        }),
                                        singleValue: (provided: any) => ({
                                            ...provided,
                                            display: 'flex',
                                            alignItems: 'center',
                                        }),
                                    }}
                                />
                            </div>
                        </div>

                        {/* Available Years */}
                        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                            <label className="block text-md font-bold mb-4" style={{ color: '#374151' }}>
                                Available Years
                            </label>
                            {!currentCountryData ? (
                                <div className="flex items-center justify-center py-12 text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <HiInformationCircle className="text-gray-400" />
                                        <span className="text-sm">
                                            Select a country to view the available years.
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-7 gap-2">
                                    {currentCountryData.availableYears.map((year) => {
                                        const isSelected = currentCountryData.selectedYears.includes(year)
                                        return (
                                            <button
                                                key={year}
                                                onClick={() => toggleYear(year)}
                                                className={classNames(
                                                    'px-2 py-3 rounded-md text-md font-medium transition-colors',
                                                    isSelected
                                                        ? ' hover:opacity-90'
                                                        : ''
                                                )}
                                                style={isSelected ? { 
                                                    border: '1px solid #93C5FD',
                                                    backgroundColor: '#E8F4F8',
                                                    color: '#2563EB'
                                                } : {border: '1px solid #E5E7EB',
                                                    backgroundColor: '#F9FAFB',
                                                    color: '#4B5563'}}
                                            >
                                                {year}
                                            </button>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column - Your Selection */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                        <label className="block text-md font-bold mb-4" style={{ color: '#374151' }}>
                            Your Selection
                        </label>
                        <p className="text-sm  mb-6" style={{ color: '#6B7280' }}>
                            Choose how you want to download the selected reports.
                        </p>

                        {/* Selected Years */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                                Selected Years
                            </label>
                            {totalSelectedYears === 0 ? (
                                <div className="border-2 border-dashed rounded-lg p-4 w-[20%] text-center" style={{ borderColor: '#E5E7EB' }}>
                                    <span className="text-sm text-gray-500">No years selected</span>
                                </div>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {currentCountryData?.selectedYears.map((year) => (
                                        <button
                                            key={year}
                                            onClick={() => toggleYear(year)}
                                            className="px-4 py-2 rounded-full text-sm font-medium hover:opacity-90"
                                            style={{ 
                                                border: '1px solid #93C5FD',
                                                backgroundColor: '#E8F4F8',
                                                color: '#2563EB'
                                            }}
                                        >
                                            {year}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Format */}
                        <div className="mb-6 w-[20%]">
                            <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>
                                Format
                            </label>
                            <Select
                                options={formatOptions}
                                value={formatOptions.find((opt) => opt.value === selectedFormat) || formatOptions[0]}
                                onChange={(option: any) => setSelectedFormat(option?.value || 'zip')}
                                isSearchable={false}
                                placeholder="Format"
                                isDisabled={totalSelectedYears === 0}
                                styles={{
                                    control: (provided: any) => ({
                                        ...provided,
                                        backgroundColor: totalSelectedYears === 0 ? '#F3F4F6' : '#F9FAFB',
                                        borderColor: '#E5E7EB',
                                        borderRadius: '0.5rem',
                                    }),
                                }}
                            />
                        </div>

                        {/* Download Button */}
                        <Button
                            variant="solid"
                            size="lg"
                            icon={<HiDownload />}
                            onClick={handleDownload}
                            disabled={!isDownloadEnabled}
                            className={classNames(
                                'w-[18%] px-6 py-3 text-base font-medium',
                                !isDownloadEnabled
                                    ? 'opacity-50 cursor-not-allowed bg-gray-300 text-gray-500'
                                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                            )}
                            style={isDownloadEnabled ? { backgroundColor: '#2563EB' } : {}}
                        >
                            Download Selected
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StatisticsAnalysis
