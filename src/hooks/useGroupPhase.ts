"use client"

import { useState, useEffect } from "react"

export type GroupPhase = "formation" | "negotiation" | "contracting" | "execution" | "completion"

interface GroupPhaseData {
  currentPhase: GroupPhase
  progress: number
  nextMilestone: string
  completedTasks: string[]
  pendingTasks: string[]
}

export function useGroupPhase(groupId: string) {
  const [phaseData, setPhaseData] = useState<GroupPhaseData>({
    currentPhase: "formation",
    progress: 25,
    nextMilestone: "Complete member onboarding",
    completedTasks: ["Group created", "Initial members invited"],
    pendingTasks: ["Finalize group charter", "Set negotiation parameters", "Begin supplier outreach"],
  })

  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Simulate fetching phase data for the group
    setLoading(true)
    setTimeout(() => {
      // Mock data based on groupId
      setPhaseData({
        currentPhase: "negotiation",
        progress: 60,
        nextMilestone: "Finalize contract terms",
        completedTasks: [
          "Group formation completed",
          "Members onboarded",
          "Suppliers identified",
          "Initial negotiations started",
        ],
        pendingTasks: ["Review final proposals", "Conduct due diligence", "Prepare contract drafts"],
      })
      setLoading(false)
    }, 1000)
  }, [groupId])

  const advancePhase = () => {
    const phases: GroupPhase[] = ["formation", "negotiation", "contracting", "execution", "completion"]
    const currentIndex = phases.indexOf(phaseData.currentPhase)
    if (currentIndex < phases.length - 1) {
      setPhaseData((prev) => ({
        ...prev,
        currentPhase: phases[currentIndex + 1],
        progress: Math.min(100, prev.progress + 20),
      }))
    }
  }

  return {
    ...phaseData,
    loading,
    advancePhase,
  }
}
