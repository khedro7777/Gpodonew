import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Zap, Play, Pause, CheckCircle, AlertCircle } from "lucide-react"

interface AutomationStatsProps {
  totalWorkflows: number
  activeWorkflows: number
  pausedWorkflows: number
  totalExecutions: number
  successRate: number
  recentExecutions: Array<{
    id: string
    name: string
    status: "success" | "failed" | "running"
    timestamp: string
  }>
}

export default function AutomationStats({
  totalWorkflows,
  activeWorkflows,
  pausedWorkflows,
  totalExecutions,
  successRate,
  recentExecutions,
}: AutomationStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Workflows</CardTitle>
          <Zap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalWorkflows}</div>
          <div className="flex gap-2 mt-2">
            <Badge variant="outline" className="text-green-600">
              <Play className="h-3 w-3 mr-1" />
              {activeWorkflows} Active
            </Badge>
            <Badge variant="outline" className="text-yellow-600">
              <Pause className="h-3 w-3 mr-1" />
              {pausedWorkflows} Paused
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Executions</CardTitle>
          <CheckCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalExecutions.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground mt-1">This month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
          <AlertCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{successRate}%</div>
          <Progress value={successRate} className="mt-2" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Recent Executions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {recentExecutions.slice(0, 3).map((execution) => (
              <div key={execution.id} className="flex items-center justify-between text-sm">
                <span className="truncate">{execution.name}</span>
                <Badge
                  variant={
                    execution.status === "success"
                      ? "default"
                      : execution.status === "failed"
                        ? "destructive"
                        : "secondary"
                  }
                  className="ml-2"
                >
                  {execution.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
