"use client"

import { useState, useEffect } from "react"

export interface SupplierData {
  id: string
  name: string
  category: string
  location: string
  rating: number
  verified: boolean
  certifications: string[]
  specialties: string[]
  contactInfo: {
    email: string
    phone: string
    website?: string
  }
  businessInfo: {
    established: string
    employees: string
    revenue: string
    description: string
  }
  performance: {
    onTimeDelivery: number
    qualityScore: number
    responseTime: number
    contractsCompleted: number
  }
  pricing: {
    competitiveness: "low" | "medium" | "high"
    paymentTerms: string[]
    minimumOrder?: number
  }
}

export function useSuppliersData() {
  const [suppliers, setSuppliers] = useState<SupplierData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        setLoading(true)
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const mockSuppliers: SupplierData[] = [
          {
            id: "1",
            name: "Global Steel Industries",
            category: "Manufacturing",
            location: "Pittsburgh, PA, USA",
            rating: 4.8,
            verified: true,
            certifications: ["ISO 9001", "ISO 14001", "OHSAS 18001"],
            specialties: ["Steel Production", "Custom Alloys", "Industrial Materials"],
            contactInfo: {
              email: "contact@globalsteel.com",
              phone: "+1-412-555-0123",
              website: "https://globalsteel.com",
            },
            businessInfo: {
              established: "1985",
              employees: "500-1000",
              revenue: "$50M-100M",
              description:
                "Leading steel manufacturer with 35+ years of experience in industrial materials and custom alloy production.",
            },
            performance: {
              onTimeDelivery: 96,
              qualityScore: 4.7,
              responseTime: 2.4,
              contractsCompleted: 1247,
            },
            pricing: {
              competitiveness: "medium",
              paymentTerms: ["Net 30", "Net 60", "Letter of Credit"],
              minimumOrder: 10000,
            },
          },
          {
            id: "2",
            name: "TechSolutions Pro",
            category: "Technology",
            location: "San Francisco, CA, USA",
            rating: 4.9,
            verified: true,
            certifications: ["ISO 27001", "SOC 2 Type II", "GDPR Compliant"],
            specialties: ["Software Development", "Cloud Solutions", "AI/ML Services"],
            contactInfo: {
              email: "hello@techsolutionspro.com",
              phone: "+1-415-555-0456",
              website: "https://techsolutionspro.com",
            },
            businessInfo: {
              established: "2010",
              employees: "100-500",
              revenue: "$10M-50M",
              description:
                "Innovative technology company specializing in enterprise software solutions and AI-powered applications.",
            },
            performance: {
              onTimeDelivery: 94,
              qualityScore: 4.8,
              responseTime: 1.8,
              contractsCompleted: 892,
            },
            pricing: {
              competitiveness: "high",
              paymentTerms: ["Net 15", "Net 30", "Milestone-based"],
              minimumOrder: 5000,
            },
          },
        ]

        setSuppliers(mockSuppliers)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch suppliers")
      } finally {
        setLoading(false)
      }
    }

    fetchSuppliers()
  }, [])

  const filterSuppliers = (filters: {
    category?: string
    location?: string
    minRating?: number
    verified?: boolean
    certifications?: string[]
  }) => {
    return suppliers.filter((supplier) => {
      if (filters.category && supplier.category !== filters.category) return false
      if (filters.location && !supplier.location.includes(filters.location)) return false
      if (filters.minRating && supplier.rating < filters.minRating) return false
      if (filters.verified !== undefined && supplier.verified !== filters.verified) return false
      if (filters.certifications && !filters.certifications.some((cert) => supplier.certifications.includes(cert)))
        return false
      return true
    })
  }

  return { suppliers, loading, error, filterSuppliers }
}
