import { TiHome } from 'react-icons/ti'
import { FaArrowRightArrowLeft } from 'react-icons/fa6'
import { FaCertificate } from 'react-icons/fa'
import { FaChartPie } from 'react-icons/fa'
import { FaIndustry } from 'react-icons/fa6'
import { TbMailFilled } from 'react-icons/tb'
import { LuSettings } from 'react-icons/lu'
import { FaSignOutAlt } from 'react-icons/fa'
import {
    PiArrowsInDuotone,
    PiBookOpenUserDuotone,
    PiBookBookmarkDuotone,
    PiAcornDuotone,
    PiBagSimpleDuotone,
} from 'react-icons/pi'
import type { JSX } from 'react'

export type NavigationIcons = Record<string, JSX.Element | string>

const navigationIcon: NavigationIcons = {
    home: <TiHome />,
    tradeStatistics: <FaArrowRightArrowLeft />,
    productionStatistics: <FaIndustry />,
    certificate: <FaCertificate />,
    statisticsAnalysis: <FaChartPie />,
    contactUs: <TbMailFilled />,
    settings: <LuSettings />,
    logout: <FaSignOutAlt />,
    // Keep old icons for backward compatibility
    singleMenu: <PiAcornDuotone />,
    collapseMenu: <PiArrowsInDuotone />,
    groupSingleMenu: <PiBookOpenUserDuotone />,
    groupCollapseMenu: <PiBookBookmarkDuotone />,
    groupMenu: <PiBagSimpleDuotone />,
}

export default navigationIcon
