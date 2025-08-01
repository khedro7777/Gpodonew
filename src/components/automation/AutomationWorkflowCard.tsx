"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Play, Pause, Settings, MoreVertical } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface AutomationWorkflowCardProps {
  id: string
  name: string
  description: string
  status: "active" | "paused" | "draft"
  trigger: string
  actions: number
  lastRun?: string
  successRate: number
  onToggle: (id: string) => void
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

export default function AutomationWorkflowCard({
  id,
  name,
  description,
  status,
  trigger,
  actions,
  lastRun,
  successRate,
  onToggle,
  onEdit,
  onDelete,
}: AutomationWorkflowCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "paused":
        return "bg-yellow-100 text-yellow-800"
      case "draft":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <CardTitle className="text-lg font-semibold">{name}</CardTitle>
          <Badge className={getStatusColor()}>{status}</Badge>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(id)}>
              <Settings className="h-4 w-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(id)} className="text-red-600">
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Trigger:</span>
            <span className="font-medium">{trigger}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Actions:</span>
            <span className="font-medium">{actions}</span>
          </div>

          {lastRun && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Last Run:</span>
              <span className="font-medium">{lastRun}</span>
            </div>
          )}

          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Success Rate:</span>
            <span className="font-medium">{successRate}%</span>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <Button
            variant={status === "active" ? "outline" : "default"}
            size="sm"
            onClick={() => onToggle(id)}
            className="flex-1"
          >
            {status === "active" ? (
              <>
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Start
              </>
            )}
          </Button>
          <Button variant="outline" size="sm" onClick={() => onEdit(id)}>
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
