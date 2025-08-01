export interface ArbitrationCase {
  id: string
  title: string
  parties: string[]
  status: "pending" | "in-progress" | "resolved" | "appealed"
  priority: "low" | "medium" | "high" | "urgent"
  createdAt: string
  updatedAt: string
  amount: number
  arbitrator?: string
  description: string
  documents: string[]
}

export function useArbitrationData() {
  const mockCases: ArbitrationCase[] = [
    {
      id: "1",
      title: "Contract Dispute - Steel Supply",
      parties: ["ABC Corp", "Steel Industries Ltd"],
      status: "in-progress",
      priority: "high",
      createdAt: "2024-01-15",
      updatedAt: "2024-01-20",
      amount: 250000,
      arbitrator: "Dr. Sarah Johnson",
      description: "Dispute over steel quality specifications and delivery terms",
      documents: ["contract.pdf", "quality_report.pdf", "correspondence.pdf"],
    },
    {
      id: "2",
      title: "Payment Delay Issue",
      parties: ["Tech Solutions", "Global Manufacturing"],
      status: "pending",
      priority: "medium",
      createdAt: "2024-01-18",
      updatedAt: "2024-01-18",
      amount: 75000,
      description: "Payment delay beyond agreed terms",
      documents: ["invoice.pdf", "payment_terms.pdf"],
    },
  ]

  return {
    cases: mockCases,
    loading: false,
    error: null,
  }
}
