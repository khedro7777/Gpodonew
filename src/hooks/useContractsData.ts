"use client"

import { useState, useEffect } from "react"

export interface ContractData {
  id: string
  title: string
  type: "supply" | "service" | "partnership" | "employment" | "nda"
  status: "draft" | "review" | "negotiation" | "signed" | "executed" | "terminated"
  parties: string[]
  value: number
  currency: string
  startDate: string
  endDate: string
  createdAt: string
  updatedAt: string
  progress: number
  milestones: Array<{
    id: string
    title: string
    dueDate: string
    completed: boolean
  }>
}

export function useContractsData() {
  const [contracts, setContracts] = useState<ContractData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchContracts = async () => {
      try {
        setLoading(true)
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const mockContracts: ContractData[] = [
          {
            id: "1",
            title: "Steel Supply Agreement",
            type: "supply",
            status: "signed",
            parties: ["ABC Manufacturing", "Steel Corp Ltd"],
            value: 500000,
            currency: "USD",
            startDate: "2024-02-01",
            endDate: "2024-12-31",
            createdAt: "2024-01-15",
            updatedAt: "2024-01-25",
            progress: 75,
            milestones: [
              { id: "1", title: "Initial Delivery", dueDate: "2024-03-01", completed: true },
              { id: "2", title: "Quality Inspection", dueDate: "2024-03-15", completed: true },
              { id: "3", title: "Mid-term Review", dueDate: "2024-06-01", completed: false },
            ],
          },
          {
            id: "2",
            title: "Software Development Services",
            type: "service",
            status: "negotiation",
            parties: ["Tech Solutions Inc", "Digital Innovations"],
            value: 250000,
            currency: "USD",
            startDate: "2024-03-01",
            endDate: "2024-08-31",
            createdAt: "2024-01-20",
            updatedAt: "2024-01-28",
            progress: 25,
            milestones: [
              { id: "1", title: "Requirements Analysis", dueDate: "2024-03-15", completed: false },
              { id: "2", title: "Design Phase", dueDate: "2024-04-15", completed: false },
            ],
          },
        ]

        setContracts(mockContracts)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch contracts")
      } finally {
        setLoading(false)
      }
    }

    fetchContracts()
  }, [])

  return { contracts, loading, error }
}
