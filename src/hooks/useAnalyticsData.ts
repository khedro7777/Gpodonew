"use client"

import { useState, useEffect } from "react"

export interface AnalyticsData {
  totalGroups: number
  activeContracts: number
  totalRevenue: number
  successRate: number
  monthlyGrowth: number
  userEngagement: number
  chartData: Array<{
    month: string
    groups: number
    contracts: number
    revenue: number
  }>
}

export function useAnalyticsData() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true)
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const mockData: AnalyticsData = {
          totalGroups: 1247,
          activeContracts: 892,
          totalRevenue: 2450000,
          successRate: 94.5,
          monthlyGrowth: 12.3,
          userEngagement: 87.2,
          chartData: [
            { month: "Jan", groups: 45, contracts: 32, revenue: 125000 },
            { month: "Feb", groups: 52, contracts: 38, revenue: 145000 },
            { month: "Mar", groups: 61, contracts: 45, revenue: 165000 },
            { month: "Apr", groups: 58, contracts: 42, revenue: 155000 },
            { month: "May", groups: 67, contracts: 51, revenue: 185000 },
            { month: "Jun", groups: 74, contracts: 58, revenue: 205000 },
            { month: "Jul", groups: 82, contracts: 65, revenue: 225000 },
            { month: "Aug", groups: 89, contracts: 72, revenue: 245000 },
            { month: "Sep", groups: 95, contracts: 78, revenue: 265000 },
            { month: "Oct", groups: 103, contracts: 85, revenue: 285000 },
            { month: "Nov", groups: 112, contracts: 92, revenue: 305000 },
            { month: "Dec", groups: 125, contracts: 98, revenue: 325000 },
          ],
        }

        setData(mockData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch analytics")
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  return { data, loading, error }
}
