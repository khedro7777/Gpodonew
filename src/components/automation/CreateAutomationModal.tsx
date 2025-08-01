"use client"

import type React from "react"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, X, Zap } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface CreateAutomationModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface AutomationAction {
  id: string
  type: string
  description: string
  parameters: Record<string, any>
}

export default function CreateAutomationModal({ open, onOpenChange }: CreateAutomationModalProps) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    trigger: "",
    triggerCondition: "",
  })
  const [actions, setActions] = useState<AutomationAction[]>([])
  const [currentAction, setCurrentAction] = useState({
    type: "",
    description: "",
  })

  const triggerOptions = [
    { value: "contract_signed", label: "Contract Signed" },
    { value: "payment_received", label: "Payment Received" },
    { value: "deadline_approaching", label: "Deadline Approaching" },
    { value: "group_created", label: "Group Created" },
    { value: "member_joined", label: "Member Joined" },
    { value: "vote_completed", label: "Vote Completed" },
  ]

  const actionOptions = [
    { value: "send_email", label: "Send Email Notification" },
    { value: "create_task", label: "Create Task" },
    { value: "update_status", label: "Update Status" },
    { value: "generate_report", label: "Generate Report" },
    { value: "send_webhook", label: "Send Webhook" },
    { value: "create_contract", label: "Create Contract" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.trigger || actions.length === 0) {
      toast({
        title: "Error",
        description: "Please fill in all required fields and add at least one action.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Automation Created",
      description: "Your automation workflow has been created successfully.",
    })

    onOpenChange(false)
    // Reset form
    setFormData({
      name: "",
      description: "",
      trigger: "",
      triggerCondition: "",
    })
    setActions([])
  }

  const addAction = () => {
    if (currentAction.type) {
      const newAction: AutomationAction = {
        id: Date.now().toString(),
        type: currentAction.type,
        description:
          currentAction.description || actionOptions.find((a) => a.value === currentAction.type)?.label || "",
        parameters: {},
      }
      setActions((prev) => [...prev, newAction])
      setCurrentAction({ type: "", description: "" })
    }
  }

  const removeAction = (id: string) => {
    setActions((prev) => prev.filter((action) => action.id !== id))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Create Automation Workflow
          </DialogTitle>
          <DialogDescription>
            Set up automated actions that trigger based on specific events in your platform.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Workflow Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Enter workflow name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="trigger">Trigger Event *</Label>
              <Select
                value={formData.trigger}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, trigger: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select trigger" />
                </SelectTrigger>
                <SelectContent>
                  {triggerOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Describe what this automation does"
              rows={3}
            />
          </div>

          <div className="space-y-4">
            <Label>Actions *</Label>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Add Action</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Select
                    value={currentAction.type}
                    onValueChange={(value) => setCurrentAction((prev) => ({ ...prev, type: value }))}
                  >
                    <SelectTrigger className="flex-1">
                      <SelectValue placeholder="Select action type" />
                    </SelectTrigger>
                    <SelectContent>
                      {actionOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button type="button" onClick={addAction} disabled={!currentAction.type}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {actions.length > 0 && (
              <div className="space-y-2">
                <Label>Configured Actions</Label>
                {actions.map((action, index) => (
                  <div key={action.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline">{index + 1}</Badge>
                      <span className="font-medium">{action.description}</span>
                    </div>
                    <Button type="button" variant="ghost" size="sm" onClick={() => removeAction(action.id)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Automation</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
