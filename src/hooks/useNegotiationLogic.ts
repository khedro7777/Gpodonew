"use client"

import { useState, useCallback } from "react"

export interface NegotiationOffer {
  id: string
  party: string
  price: number
  terms: string[]
  timestamp: string
  status: "pending" | "accepted" | "rejected" | "countered"
}

export interface NegotiationSession {
  id: string
  title: string
  parties: string[]
  currentOffer?: NegotiationOffer
  offers: NegotiationOffer[]
  status: "active" | "paused" | "completed" | "cancelled"
  startDate: string
  deadline?: string
}

export function useNegotiationLogic() {
  const [sessions, setSessions] = useState<NegotiationSession[]>([])
  const [loading, setLoading] = useState(false)

  const createOffer = useCallback((sessionId: string, offer: Omit<NegotiationOffer, "id" | "timestamp" | "status">) => {
    const newOffer: NegotiationOffer = {
      ...offer,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      status: "pending",
    }

    setSessions((prev) =>
      prev.map((session) =>
        session.id === sessionId
          ? {
              ...session,
              offers: [...session.offers, newOffer],
              currentOffer: newOffer,
            }
          : session,
      ),
    )

    return newOffer
  }, [])

  const respondToOffer = useCallback(
    (
      sessionId: string,
      offerId: string,
      response: "accepted" | "rejected" | "countered",
      counterOffer?: Partial<NegotiationOffer>,
    ) => {
      setSessions((prev) =>
        prev.map((session) => {
          if (session.id !== sessionId) return session

          const updatedOffers = session.offers.map((offer) =>
            offer.id === offerId ? { ...offer, status: response } : offer,
          )

          const newSession = { ...session, offers: updatedOffers }

          if (response === "countered" && counterOffer) {
            const newCounterOffer: NegotiationOffer = {
              id: Date.now().toString(),
              party: counterOffer.party || "",
              price: counterOffer.price || 0,
              terms: counterOffer.terms || [],
              timestamp: new Date().toISOString(),
              status: "pending",
            }
            newSession.offers.push(newCounterOffer)
            newSession.currentOffer = newCounterOffer
          }

          if (response === "accepted") {
            newSession.status = "completed"
          }

          return newSession
        }),
      )
    },
    [],
  )

  const calculateRecommendation = useCallback((offers: NegotiationOffer[]) => {
    if (offers.length === 0) return null

    const avgPrice = offers.reduce((sum, offer) => sum + offer.price, 0) / offers.length
    const latestOffer = offers[offers.length - 1]

    return {
      recommendedPrice: Math.round(avgPrice * 0.95), // 5% below average
      reasoning: `Based on ${offers.length} offers, recommended price is 5% below average market rate`,
      confidence: offers.length > 3 ? "high" : offers.length > 1 ? "medium" : "low",
    }
  }, [])

  return {
    sessions,
    loading,
    createOffer,
    respondToOffer,
    calculateRecommendation,
  }
}
