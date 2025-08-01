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
import { Badge } from "@/components/ui/badge"
import { X, Upload } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface CreateCaseModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function CreateCaseModal({ open, onOpenChange }: CreateCaseModalProps) {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    amount: "",
    priority: "",
    parties: [] as string[],
    currentParty: "",
  })
  const [documents, setDocuments] = useState<File[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title || !formData.description || formData.parties.length < 2) {
      toast({
        title: "Error",
        description: "Please fill in all required fields and add at least 2 parties.",
        variant: "destructive",
      })
      return
    }

    // Here you would typically submit to your API
    toast({
      title: "Case Created",
      description: "Your arbitration case has been submitted successfully.",
    })

    onOpenChange(false)
    // Reset form
    setFormData({
      title: "",
      description: "",
      amount: "",
      priority: "",
      parties: [],
      currentParty: "",
    })
    setDocuments([])
  }

  const addParty = () => {
    if (formData.currentParty && !formData.parties.includes(formData.currentParty)) {
      setFormData((prev) => ({
        ...prev,
        parties: [...prev.parties, prev.currentParty],
        currentParty: "",
      }))
    }
  }

  const removeParty = (party: string) => {
    setFormData((prev) => ({
      ...prev,
      parties: prev.parties.filter((p) => p !== party),
    }))
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setDocuments((prev) => [...prev, ...files])
  }

  const removeDocument = (index: number) => {
    setDocuments((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Arbitration Case</DialogTitle>
          <DialogDescription>
            Submit a new case for arbitration. All fields marked with * are required.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Case Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Enter case title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Describe the dispute in detail"
              rows={4}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Dispute Amount (USD)</Label>
              <Input
                id="amount"
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData((prev) => ({ ...prev, amount: e.target.value }))}
                placeholder="0.00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, priority: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Parties Involved *</Label>
            <div className="flex gap-2">
              <Input
                value={formData.currentParty}
                onChange={(e) => setFormData((prev) => ({ ...prev, currentParty: e.target.value }))}
                placeholder="Enter party name"
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addParty())}
              />
              <Button type="button" onClick={addParty} variant="outline">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.parties.map((party) => (
                <Badge key={party} variant="secondary" className="flex items-center gap-1">
                  {party}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeParty(party)} />
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Supporting Documents</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              />
              <label htmlFor="file-upload" className="flex flex-col items-center justify-center cursor-pointer">
                <Upload className="h-8 w-8 text-gray-400 mb-2" />
                <span className="text-sm text-gray-600">Click to upload or drag and drop</span>
                <span className="text-xs text-gray-400">PDF, DOC, DOCX, JPG, PNG up to 10MB each</span>
              </label>
            </div>
            {documents.length > 0 && (
              <div className="space-y-2">
                {documents.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm">{doc.name}</span>
                    <Button type="button" variant="ghost" size="sm" onClick={() => removeDocument(index)}>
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
            <Button type="submit">Create Case</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
