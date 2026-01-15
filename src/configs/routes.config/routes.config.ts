import { lazy } from 'react'
import authRoute from './authRoute'
import othersRoute from './othersRoute'
import type { Routes } from '@/@types/routes'

export const publicRoutes: Routes = [...authRoute]

export const protectedRoutes: Routes = [
    {
        key: 'home',
        path: '/home',
        component: lazy(() => import('@/views/Home')),
        authority: [],
    },
    {
        key: 'tradeStatistics',
        path: '/trade-statistics',
        component: lazy(() => import('@/views/TradeStatistics')),
        authority: [],
    },
    {
        key: 'productionStatistics',
        path: '/production-statistics',
        component: lazy(() => import('@/views/ProductionStatistics')),
        authority: [],
    },
    {
        key: 'certificateCount',
        path: '/certificate-count',
        component: lazy(() => import('@/views/CertificateCount')),
        authority: [],
    },
    {
        key: 'statisticsAnalysis',
        path: '/statistics-analysis',
        component: lazy(() => import('@/views/StatisticsAnalysis')),
        authority: [],
    },
    {
        key: 'contactUs',
        path: '/contact-us',
        component: lazy(() => import('@/views/ContactUs')),
        authority: [],
    },
    {
        key: 'settings',
        path: '/settings',
        component: lazy(() => import('@/views/Settings')),
        authority: [],
    },
    {
        key: 'logout',
        path: '/logout',
        component: lazy(() => import('@/views/Logout')),
        authority: [],
    },
    ...othersRoute,
]
