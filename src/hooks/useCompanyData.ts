"use client"

import { useState, useEffect } from "react"

export interface CompanyData {
  id: string
  name: string
  type: "corporation" | "llc" | "partnership" | "sole_proprietorship"
  status: "forming" | "active" | "suspended" | "dissolved"
  jurisdiction: string
  incorporationDate?: string
  registrationNumber?: string
  address: {
    street: string
    city: string
    state: string
    country: string
    postalCode: string
  }
  officers: Array<{
    name: string
    title: string
    email: string
  }>
  shareholders: Array<{
    name: string
    shares: number
    percentage: number
  }>
  documents: Array<{
    name: string
    type: string
    uploadDate: string
    url: string
  }>
}

export function useCompanyData() {
  const [companies, setCompanies] = useState<CompanyData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true)
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const mockCompanies: CompanyData[] = [
          {
            id: "1",
            name: "Tech Innovations LLC",
            type: "llc",
            status: "active",
            jurisdiction: "Delaware, USA",
            incorporationDate: "2023-06-15",
            registrationNumber: "DE-LLC-2023-001234",
            address: {
              street: "123 Innovation Drive",
              city: "Wilmington",
              state: "Delaware",
              country: "United States",
              postalCode: "19801",
            },
            officers: [
              { name: "John Smith", title: "CEO", email: "john@techinnovations.com" },
              { name: "Sarah Johnson", title: "CTO", email: "sarah@techinnovations.com" },
            ],
            shareholders: [
              { name: "John Smith", shares: 500, percentage: 50 },
              { name: "Sarah Johnson", shares: 300, percentage: 30 },
              { name: "Investor Group A", shares: 200, percentage: 20 },
            ],
            documents: [
              { name: "Articles of Organization", type: "legal", uploadDate: "2023-06-15", url: "/docs/articles.pdf" },
              { name: "Operating Agreement", type: "legal", uploadDate: "2023-06-16", url: "/docs/operating.pdf" },
            ],
          },
        ]

        setCompanies(mockCompanies)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch companies")
      } finally {
        setLoading(false)
      }
    }

    fetchCompanies()
  }, [])

  return { companies, loading, error }
}
