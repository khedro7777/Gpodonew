"use client"

import type React from "react"
import { useState } from "react"
import { Link } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Send,
  Shield,
  Users,
  Building2,
  Gavel,
  TrendingUp,
  Zap,
  CheckCircle,
} from "lucide-react"

const Footer = () => {
  const [email, setEmail] = useState("")
  const { toast } = useToast()

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      toast({
        title: "تم الاشتراك بنجاح",
        description: "شكراً لك! ستصلك آخر الأخبار والتحديثات",
      })
      setEmail("")
    }
  }

  const quickLinks = [
    { name: "الرئيسية", href: "/" },
    { name: "من نحن", href: "/about" },
    { name: "المجموعات", href: "/my-groups" },
    { name: "الخدمات", href: "/services" },
    { name: "الاستثمار", href: "/investment" },
  ]

  const legalLinks = [
    { name: "سياسة الخصوصية", href: "/privacy" },
    { name: "شروط الاستخدام", href: "/terms" },
    { name: "دليل المستخدم", href: "/user-guide" },
    { name: "التحكيم", href: "/arbitration" },
    { name: "الدعم", href: "/support" },
  ]

  const features = [
    { name: "التعاون الذكي", href: "/automation", icon: Zap },
    { name: "إدارة المجموعات", href: "/my-groups", icon: Users },
    { name: "تكوين الشركات", href: "/company-formation", icon: Building2 },
    { name: "التحكيم", href: "/arbitration", icon: Gavel },
    { name: "التحليلات", href: "/analytics", icon: TrendingUp },
  ]

  const socialLinks = [
    { name: "LinkedIn", icon: Linkedin, href: "#", color: "text-blue-600" },
    { name: "Twitter", icon: Twitter, href: "#", color: "text-blue-400" },
    { name: "Facebook", icon: Facebook, href: "#", color: "text-blue-700" },
    { name: "Instagram", icon: Instagram, href: "#", color: "text-pink-600" },
  ]

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white" dir="rtl">
      {/* Founders Message Section */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-16">
          <Card className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-white/20 backdrop-blur-sm">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-3xl mb-4 flex items-center justify-center gap-3 text-white">
                <Heart className="w-8 h-8 text-red-400" />💼 رسالة المؤسسين
              </CardTitle>
              <div className="flex justify-center gap-8 text-lg text-blue-200">
                <span>محمد حسنين</span>
                <span>•</span>
                <span>أحمد صديق</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 text-lg leading-relaxed text-gray-100">
              <p>
                نحن، محمد حسنين وأحمد صديق، نؤمن إيماناً راسخاً بأن مستقبل الأعمال يكمن في الذكاء التعاوني والشفافية
                وتمكين الأفراد والمجموعات من التفاوض بشكل جماعي وفعال.
              </p>
              <p>
                أسسنا gpodo.com لنقدم للجميع - المستقلين والشركات الناشئة والموردين والمشترين على حد سواء - فرصة عادلة
                لتكوين مجموعات ذكية وإدارة العقود بشكل احترافي والتحكم في عمليات التفاوض بمرونة وأمان.
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-4">
                  <Users className="w-6 h-6 text-blue-300" />
                  <span className="font-semibold">التمكين الجماعي</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-4">
                  <Shield className="w-6 h-6 text-green-300" />
                  <span className="font-semibold">العدالة التعاقدية</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-4">
                  <Zap className="w-6 h-6 text-yellow-300" />
                  <span className="font-semibold">التكامل الذكي</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 rounded-lg p-4">
                  <Globe className="w-6 h-6 text-purple-300" />
                  <span className="font-semibold">الاقتصاد التعاوني</span>
                </div>
              </div>

              <p>
                رؤيتنا هي أن تصبح GPO Smart حلقة وصل حيوية بين الأفراد والمؤسسات عبر الأسواق العالمية - أداة حقيقية
                للتفاوض العادل، وأساس للمشاريع التعاونية القائمة على مبادئ شفافة ومعترف بها قانونياً.
              </p>

              <div className="text-center pt-6 border-t border-white/20">
                <p className="text-xl font-bold text-blue-200">
                  نعدكم بالحفاظ على قيم الابتكار والحوكمة وحماية المستخدمين في كل تفاعل ومعاملة على هذه المنصة.
                </p>
                <div className="mt-4">
                  <p className="text-lg font-semibold">بإخلاص،</p>
                  <p className="text-blue-200">محمد حسنين وأحمد صديق</p>
                  <Badge className="mt-2 bg-blue-500/20 text-blue-200 border-blue-400/30">مؤسسا GPO Smart</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                🧠 GPO Smart
              </h3>
              <p className="text-gray-300 leading-relaxed">
                منصة التعاون الذكي والتفاوض العادل. نربط بين الأفراد والمؤسسات لتحقيق أفضل النتائج التجارية.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-blue-400" />
                <span>support@gpodo.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-green-400" />
                <span>+966 XX XXX XXXX</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-red-400" />
                <span>المملكة العربية السعودية</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Globe className="w-5 h-5 text-purple-400" />
                <span>www.gpodo.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors ${social.color}`}
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold text-blue-300">روابط سريعة</h4>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block text-gray-300 hover:text-blue-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="space-y-6">
            <h4 className="text-xl font-semibold text-purple-300">الميزات</h4>
            <div className="space-y-3">
              {features.map((feature) => (
                <Link
                  key={feature.name}
                  to={feature.href}
                  className="flex items-center gap-3 text-gray-300 hover:text-purple-400 transition-colors"
                >
                  <feature.icon className="w-4 h-4" />
                  {feature.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter & Legal */}
          <div className="space-y-6">
            {/* Newsletter */}
            <div>
              <h4 className="text-xl font-semibold text-green-300 mb-4">النشرة الإخبارية</h4>
              <p className="text-gray-300 text-sm mb-4">اشترك للحصول على آخر الأخبار والتحديثات</p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <Input
                  type="email"
                  placeholder="بريدك الإلكتروني"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                  required
                />
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Send className="w-4 h-4 ml-2" />
                  اشتراك
                </Button>
              </form>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-xl font-semibold text-orange-300 mb-4">قانوني ودعم</h4>
              <div className="space-y-2">
                {legalLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="block text-gray-300 hover:text-orange-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="text-center lg:text-right">
              <p className="text-gray-400">© 2024 GPO Smart Platform. جميع الحقوق محفوظة.</p>
              <p className="text-sm text-gray-500 mt-1">مطور بـ ❤️ في المملكة العربية السعودية</p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                <CheckCircle className="w-3 h-3 ml-1" />
                GDPR متوافق
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                <Shield className="w-3 h-3 ml-1" />
                ISO 27001
              </Badge>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                <Gavel className="w-3 h-3 ml-1" />
                UNCITRAL
              </Badge>
              <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30">
                <Building2 className="w-3 h-3 ml-1" />
                ICC معتمد
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
