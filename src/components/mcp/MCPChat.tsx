"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Bot,
  User,
  Send,
  Mic,
  Settings,
  Lightbulb,
  FileText,
  TrendingUp,
  Users,
  Brain,
  Zap,
  Shield,
  Globe,
  AlertTriangle,
  CheckCircle,
  Clock,
  Sparkles,
} from "lucide-react"

interface Message {
  id: string
  content: string
  sender: "user" | "mcp"
  timestamp: Date
  type: "text" | "suggestion" | "action" | "warning" | "success"
  metadata?: {
    confidence?: number
    source?: string
    actionable?: boolean
  }
}

const MCPChat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "مرحباً! أنا مساعدك الذكي MCP. أحلل المخاطر، أقترح الحلول، وأساعدك في اتخاذ قرارات أفضل. كيف يمكنني مساعدتك اليوم؟",
      sender: "mcp",
      timestamp: new Date(),
      type: "text",
      metadata: { confidence: 100, source: "system" },
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [mode, setMode] = useState<"auto" | "manual" | "ask">("auto")
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const quickSuggestions = [
    {
      icon: TrendingUp,
      text: "تحليل السوق",
      action: "market_analysis",
      description: "تحليل اتجاهات السوق والأسعار",
    },
    {
      icon: Users,
      text: "إدارة المجموعات",
      action: "group_management",
      description: "نصائح لإدارة المجموعات بفعالية",
    },
    {
      icon: FileText,
      text: "مراجعة العقود",
      action: "contract_review",
      description: "فحص العقود وتحليل المخاطر",
    },
    {
      icon: Lightbulb,
      text: "اقتراحات ذكية",
      action: "smart_suggestions",
      description: "اقتراحات مخصصة لتحسين الأداء",
    },
    {
      icon: Shield,
      text: "تقييم المخاطر",
      action: "risk_assessment",
      description: "تحليل وتقييم المخاطر المحتملة",
    },
    {
      icon: Globe,
      text: "البحث عن موردين",
      action: "supplier_search",
      description: "العثور على أفضل الموردين عالمياً",
    },
  ]

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
      type: "text",
    }

    setMessages((prev) => [...prev, newMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate MCP response with enhanced AI
    setTimeout(() => {
      const mcpResponse = generateEnhancedMCPResponse(inputMessage)
      setMessages((prev) => [...prev, mcpResponse])
      setIsTyping(false)
    }, 1500)
  }

  const generateEnhancedMCPResponse = (userMessage: string): Message => {
    const message = userMessage.toLowerCase()

    if (message.includes("مجموعة") || message.includes("group")) {
      return {
        id: (Date.now() + 1).toString(),
        content: `🎯 **تحليل إدارة المجموعات**

بناءً على تحليلي للبيانات، إليك توصياتي:

**📊 الوضع الحالي:**
- معدل نشاط الأعضاء: 78%
- معدل نجاح التصويت: 85%
- مستوى المشاركة: جيد

**🚀 التوصيات:**
1. **زيادة التفاعل**: إنشاء جلسات نقاش أسبوعية
2. **تحسين التصويت**: استخدام نظام التصويت المرجح
3. **إدارة المخاطر**: وضع خطة للطوارئ

**⚠️ تحذيرات:**
- انخفاض طفيف في المشاركة الأسبوع الماضي
- يُنصح بمراجعة استراتيجية التواصل

هل تريد تفاصيل أكثر حول أي من هذه النقاط؟`,
        sender: "mcp",
        timestamp: new Date(),
        type: "suggestion",
        metadata: { confidence: 92, source: "group_analytics", actionable: true },
      }
    }

    if (message.includes("عقد") || message.includes("contract")) {
      return {
        id: (Date.now() + 1).toString(),
        content: `⚖️ **مراجعة العقود الذكية**

**🔍 تحليل المخاطر:**
- مستوى المخاطر: متوسط (6/10)
- نقاط القوة: شروط دفع واضحة
- نقاط الضعف: غموض في شروط التسليم

**📋 التوصيات:**
1. **إضافة بند**: شروط فسخ العقد
2. **توضيح**: مواعيد التسليم المحددة
3. **حماية**: آلية حل النزاعات

**🤖 خدمات إضافية:**
- صياغة تلقائية للبنود المفقودة
- مراجعة قانونية بالذكاء الاصطناعي
- مقارنة مع أفضل الممارسات

هل تريد مني صياغة البنود المقترحة؟`,
        sender: "mcp",
        timestamp: new Date(),
        type: "warning",
        metadata: { confidence: 88, source: "legal_bot", actionable: true },
      }
    }

    if (message.includes("مورد") || message.includes("supplier")) {
      return {
        id: (Date.now() + 1).toString(),
        content: `🌐 **البحث الذكي عن الموردين**

**🎯 نتائج البحث:**
وجدت 23 مورد مطابق لمعاييرك:

**⭐ الموردين المُوصى بهم:**
1. **شركة التقنية المتقدمة** (السعودية)
   - التقييم: 4.8/5
   - الخبرة: 12 سنة
   - التخصص: الإلكترونيات

2. **مجموعة الابتكار العالمية** (الإمارات)
   - التقييم: 4.6/5
   - الخبرة: 8 سنوات
   - التخصص: التكنولوجيا

**📊 تحليل السوق:**
- متوسط الأسعار: انخفض 5% هذا الشهر
- أفضل وقت للشراء: الأسبوعين القادمين
- توقعات الأسعار: استقرار نسبي

**🔔 تنبيه:** عرض خاص ينتهي خلال 48 ساعة!

هل تريد تفاصيل أكثر عن أي مورد؟`,
        sender: "mcp",
        timestamp: new Date(),
        type: "success",
        metadata: { confidence: 95, source: "market_bot", actionable: true },
      }
    }

    return {
      id: (Date.now() + 1).toString(),
      content: `🤔 **تحليل الاستفسار**

أحاول فهم طلبك بشكل أفضل. يمكنني مساعدتك في:

**🔧 الخدمات المتاحة:**
- تحليل البيانات والإحصائيات
- تقييم الفرص الاستثمارية
- مراجعة الوثائق والعقود
- البحث عن شركاء أعمال
- تحليل المخاطر والفرص

**💡 اقتراح:** حاول أن تكون أكثر تحديداً في سؤالك لأتمكن من تقديم مساعدة أفضل.

مثال: "أريد تحليل عقد توريد" أو "ابحث عن موردين للمواد الغذائية"

كيف يمكنني مساعدتك بشكل أكثر دقة؟`,
      sender: "mcp",
      timestamp: new Date(),
      type: "text",
      metadata: { confidence: 75, source: "general_ai", actionable: false },
    }
  }

  const handleQuickAction = (action: string) => {
    const actionMessages: { [key: string]: string } = {
      market_analysis: "أريد تحليل السوق الحالي لمنتجاتي وفهم الاتجاهات",
      group_management: "كيف يمكنني إدارة مجموعتي بشكل أفضل وزيادة المشاركة؟",
      contract_review: "أحتاج مراجعة العقود الحالية وتحليل المخاطر القانونية",
      smart_suggestions: "أعطني اقتراحات ذكية لتحسين أداء أعمالي",
      risk_assessment: "قيّم المخاطر المحتملة في مشروعي الحالي",
      supplier_search: "ابحث عن أفضل الموردين في مجال عملي",
    }

    if (actionMessages[action]) {
      setInputMessage(actionMessages[action])
    }
  }

  const getModeColor = (currentMode: string) => {
    switch (currentMode) {
      case "auto":
        return "bg-green-500"
      case "manual":
        return "bg-blue-500"
      case "ask":
        return "bg-yellow-500"
      default:
        return "bg-gray-500"
    }
  }

  const getModeText = (currentMode: string) => {
    switch (currentMode) {
      case "auto":
        return "تلقائي"
      case "manual":
        return "يدوي"
      case "ask":
        return "استفسار"
      default:
        return currentMode
    }
  }

  const getMessageIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "suggestion":
        return <Lightbulb className="w-4 h-4 text-blue-500" />
      default:
        return <Bot className="w-4 h-4 text-blue-500" />
    }
  }

  const handleVoiceInput = () => {
    setIsListening(!isListening)
    // Voice input implementation would go here
  }

  return (
    <Card className="h-[700px] flex flex-col shadow-xl border-0 bg-gradient-to-b from-white to-gray-50">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardTitle className="flex items-center space-x-2 space-x-reverse">
          <div className="relative">
            <Brain className="w-7 h-7 text-blue-600" />
            <Sparkles className="w-3 h-3 text-yellow-500 absolute -top-1 -right-1" />
          </div>
          <div>
            <span className="text-xl font-bold">MCP Assistant</span>
            <p className="text-sm text-gray-600 font-normal">المساعد الذكي المتقدم</p>
          </div>
        </CardTitle>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Badge className={`text-white ${getModeColor(mode)} flex items-center gap-1`}>
            <Zap className="w-3 h-3" />
            {getModeText(mode)}
          </Badge>
          <Button variant="outline" size="sm" className="hover:bg-blue-50 bg-transparent">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col space-y-4 p-6">
        {/* Mode Selection */}
        <div className="flex space-x-2 space-x-reverse">
          {(["auto", "manual", "ask"] as const).map((modeOption) => (
            <Button
              key={modeOption}
              variant={mode === modeOption ? "default" : "outline"}
              size="sm"
              onClick={() => setMode(modeOption)}
              className={mode === modeOption ? "bg-blue-600 text-white" : "hover:bg-blue-50"}
            >
              {getModeText(modeOption)}
            </Button>
          ))}
        </div>

        {/* Quick Suggestions */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
          {quickSuggestions.map((suggestion, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className="flex items-center space-x-2 space-x-reverse text-xs h-auto p-3 hover:bg-blue-50 hover:border-blue-200 group bg-transparent"
              onClick={() => handleQuickAction(suggestion.action)}
              title={suggestion.description}
            >
              <suggestion.icon className="w-3 h-3 text-blue-600 group-hover:text-blue-700" />
              <span className="truncate">{suggestion.text}</span>
            </Button>
          ))}
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto space-y-4 p-4 border rounded-xl bg-white shadow-inner">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] p-4 rounded-2xl ${
                  message.sender === "user"
                    ? "bg-blue-600 text-white"
                    : message.type === "warning"
                      ? "bg-yellow-50 border border-yellow-200"
                      : message.type === "success"
                        ? "bg-green-50 border border-green-200"
                        : message.type === "suggestion"
                          ? "bg-blue-50 border border-blue-200"
                          : "bg-gray-50 border border-gray-200"
                }`}
              >
                <div className="flex items-start space-x-3 space-x-reverse">
                  {message.sender === "mcp" && <div className="flex-shrink-0 mt-1">{getMessageIcon(message.type)}</div>}
                  {message.sender === "user" && <User className="w-4 h-4 text-white mt-1 flex-shrink-0" />}
                  <div className="flex-1">
                    <div
                      className={`text-sm leading-relaxed ${
                        message.sender === "user" ? "text-white" : "text-gray-800"
                      }`}
                    >
                      {message.content.split("\n").map((line, index) => (
                        <div key={index} className={line.startsWith("**") ? "font-semibold" : ""}>
                          {line.replace(/\*\*/g, "")}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <p className={`text-xs ${message.sender === "user" ? "text-blue-100" : "text-gray-500"}`}>
                        {message.timestamp.toLocaleTimeString("ar-SA", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                      {message.metadata?.confidence && (
                        <Badge variant="outline" className="text-xs">
                          دقة {message.metadata.confidence}%
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl max-w-[85%]">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <Brain className="w-4 h-4 text-blue-500" />
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">يحلل ويفكر...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="flex space-x-2 space-x-reverse bg-gray-50 p-3 rounded-xl border">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="اكتب رسالتك هنا... أو اختر من الاقتراحات أعلاه"
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="flex-1 border-0 bg-white shadow-sm focus:ring-2 focus:ring-blue-500"
          />
          <Button
            variant="outline"
            size="icon"
            onClick={handleVoiceInput}
            className={`${isListening ? "bg-red-100 border-red-300" : "hover:bg-blue-50"}`}
          >
            <Mic className={`w-4 h-4 ${isListening ? "text-red-600" : "text-gray-600"}`} />
          </Button>
          <Button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between text-xs text-gray-500 px-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>متصل • آخر تحديث: الآن</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>متوسط الاستجابة: 1.2 ثانية</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default MCPChat
