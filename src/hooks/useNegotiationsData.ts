"use client"

import { useState, useEffect } from "react"

export interface NegotiationData {
  id: string
  title: string
  parties: string[]
  status: "active" | "paused" | "completed" | "cancelled"
  currentRound: number
  totalRounds: number
  startDate: string
  deadline: string
  lastActivity: string
  value: number
  currency: string
  progress: number
  priority: "low" | "medium" | "high" | "urgent"
}

export function useNegotiationsData() {
  const [negotiations, setNegotiations] = useState<NegotiationData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchNegotiations = async () => {
      try {
        setLoading(true)
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const mockNegotiations: NegotiationData[] = [
          {
            id: "1",
            title: "Steel Supply Contract Negotiation",
            parties: ["ABC Manufacturing", "Steel Industries Ltd", "Quality Metals Co"],
            status: "active",
            currentRound: 3,
            totalRounds: 5,
            startDate: "2024-01-15",
            deadline: "2024-02-15",
            lastActivity: "2024-01-28T10:30:00Z",
            value: 750000,
            currency: "USD",
            progress: 60,
            priority: "high",
          },
          {
            id: "2",
            title: "Software Licensing Agreement",
            parties: ["Tech Corp", "Software Solutions Inc"],
            status: "completed",
            currentRound: 4,
            totalRounds: 4,
            startDate: "2024-01-10",
            deadline: "2024-01-25",
            lastActivity: "2024-01-24T15:45:00Z",
            value: 125000,
            currency: "USD",
            progress: 100,
            priority: "medium",
          },
          {
            id: "3",
            title: "Equipment Procurement",
            parties: ["Manufacturing Plus", "Equipment Suppliers Ltd"],
            status: "paused",
            currentRound: 2,
            totalRounds: 6,
            startDate: "2024-01-20",
            deadline: "2024-03-01",
            lastActivity: "2024-01-26T09:15:00Z",
            value: 450000,
            currency: "USD",
            progress: 33,
            priority: "medium",
          },
        ]

        setNegotiations(mockNegotiations)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch negotiations")
      } finally {
        setLoading(false)
      }
    }

    fetchNegotiations()
  }, [])

  return { negotiations, loading, error }
}
