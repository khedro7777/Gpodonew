"use client"
import { NavLink } from "react-router-dom"
import {
  Home,
  Users,
  FileText,
  BarChart3,
  Building2,
  Gavel,
  Zap,
  TrendingUp,
  MessageSquare,
  Vote,
  ShoppingCart,
  Briefcase,
  Star,
  CreditCard,
  UserCheck,
  Globe,
  Shield,
  Bot,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useLanguage } from "@/hooks/useLanguage"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

interface SidebarProps {
  className?: string
  onClose?: () => void
}

const navigationItems = [
  {
    title: "Main",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: Home, key: "nav.dashboard" },
      { name: "My Groups", href: "/groups", icon: Users, key: "nav.groups" },
      { name: "Suppliers", href: "/suppliers", icon: Building2, key: "nav.suppliers" },
      { name: "Contracts", href: "/contracts", icon: FileText, key: "nav.contracts" },
      { name: "Analytics", href: "/analytics", icon: BarChart3, key: "nav.analytics" },
    ],
  },
  {
    title: "Business",
    items: [
      { name: "RFQ", href: "/rfq", icon: ShoppingCart, key: "nav.rfq" },
      { name: "Negotiations", href: "/negotiations", icon: MessageSquare, key: "nav.negotiations" },
      { name: "Services", href: "/services", icon: Briefcase, key: "nav.services" },
      { name: "Portfolio", href: "/portfolio", icon: TrendingUp, key: "nav.portfolio" },
    ],
  },
  {
    title: "Governance",
    items: [
      { name: "Voting", href: "/voting", icon: Vote, key: "nav.voting" },
      { name: "Arbitration", href: "/arbitration", icon: Gavel, key: "nav.arbitration" },
      { name: "Governance", href: "/governance", icon: Shield, key: "nav.governance" },
      { name: "Points", href: "/points", icon: Star, key: "nav.points" },
    ],
  },
  {
    title: "Advanced",
    items: [
      { name: "Automation", href: "/automation", icon: Zap, key: "nav.automation" },
      { name: "Company Hub", href: "/company", icon: Building2, key: "nav.company" },
      { name: "Investment", href: "/investment", icon: CreditCard, key: "nav.investment" },
      { name: "Parties", href: "/parties", icon: UserCheck, key: "nav.parties" },
      { name: "Platform", href: "/platform", icon: Globe, key: "nav.platform" },
    ],
  },
]

export default function Sidebar({ className, onClose }: SidebarProps) {
  const { t } = useLanguage()

  return (
    <div className={cn("flex h-full w-64 flex-col border-r bg-background", className)}>
      <div className="flex h-16 items-center border-b px-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">GPO</span>
          </div>
          <span className="font-semibold text-lg">GPO Smart</span>
        </div>
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-6">
          {navigationItems.map((section, index) => (
            <div key={index}>
              <h3 className="mb-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {section.title}
              </h3>
              <div className="space-y-1">
                {section.items.map((item) => (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                        isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                      )
                    }
                  >
                    <item.icon className="h-4 w-4" />
                    {t(item.key) || item.name}
                  </NavLink>
                ))}
              </div>
              {index < navigationItems.length - 1 && <Separator className="mt-4" />}
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="border-t p-4">
        <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
          <Bot className="h-4 w-4" />
          AI Assistant
        </Button>
      </div>
    </div>
  )
}
