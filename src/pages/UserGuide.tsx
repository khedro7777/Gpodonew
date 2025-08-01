"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  UserPlus,
  LayoutDashboard,
  Users,
  Building2,
  MessageSquare,
  FileText,
  Gavel,
  Smartphone,
  HelpCircle,
  CheckCircle,
  ArrowRight,
  Play,
  Shield,
  Zap,
  Target,
  Globe,
  Mail,
  Phone,
  TrendingUp,
} from "lucide-react"

const UserGuide = () => {
  const [activeStep, setActiveStep] = useState(0)

  const gettingStartedSteps = [
    {
      title: "إنشاء حسابك",
      icon: UserPlus,
      content: [
        "زيارة www.gpodo.com",
        "النقر على 'إنشاء حساب'",
        "إدخال: الاسم الكامل، البريد الإلكتروني، البلد واللغة",
        "اختيار دورك (مشتري، مورد، مستقل، إلخ)",
        "التحقق بـ OTP أو تعيين كلمة مرور",
        "رفع وثائق KYC (عند الحاجة)",
        "انتظار تفعيل الحساب",
      ],
    },
    {
      title: "لوحة التحكم الخاصة بك",
      icon: LayoutDashboard,
      content: [
        "💼 محفظتي - النقاط والمعاملات",
        "👥 مجموعاتي - الانضمام أو إنشاء غرف التعاون",
        "📬 صندوق الوارد/الصادر - الإشعارات والتواصل",
        "🤖 مساعد MCP - نصائح ذكية وتنبيهات مدعومة بالذكاء الاصطناعي",
      ],
    },
    {
      title: "الانضمام أو إنشاء مجموعة",
      icon: Users,
      content: [
        "للانضمام: تصفح من الصفحة الرئيسية، اختر بطاقة مجموعة، انقر [انضمام]",
        "للإنشاء: اذهب إلى 'بدء مجموعة جديدة'، أدخل اسم المجموعة والنشاط التجاري",
        "تحديد قواعد الأعضاء ومنطق التصويت",
        "دعوة الآخرين وتعيين الأدوار",
      ],
    },
  ]

  const features = [
    {
      category: "أدوات التعاون",
      icon: MessageSquare,
      items: [
        "📊 عرض الجدول الزمني - تقدم المجموعة المرئي",
        "📬 صندوق الوارد / صندوق الاقتراحات",
        "🗳️ التصويت / صندوق القرار",
        "📑 العقود والعروض",
        "📂 التحكيم والشكاوى",
        "✅ مدير المهام - تعيين وتتبع وإكمال مهام المجموعة",
        "📢 الإشعارات الفورية - تنبيهات فورية",
      ],
    },
    {
      category: "تكوين الشركات",
      icon: Building2,
      items: [
        "اختيار شركة فردية أو جماعية",
        "ملء التفاصيل القانونية والملكية",
        "التصويت الداخلي على الهيكل",
        "دعوة المستشارين القانونيين عند الحاجة",
        "إنشاء العقود بصيغة PDF",
      ],
    },
    {
      category: "حل النزاعات (وحدة ORDA)",
      icon: Gavel,
      items: [
        "تقديم شكواك داخل المجموعة",
        "رفع الأدلة وتجميد المجموعة",
        "مراجعة المحكم وإصدار الحكم",
        "تخزين القرارات بأمان (IPFS أو Timechain)",
      ],
    },
    {
      category: "الميزات الذكية",
      icon: Zap,
      items: [
        "📌 مساعد MCP - في كل علامة تبويب لإرشادك",
        "⭐ نظام السمعة - التقييمات والعلامات والتعليقات",
        "🔗 دفتر Timechain - إجراءات المجموعة المؤرخة زمنياً",
        "📈 ملاح السوق - رؤى ذكية",
        "🔔 Webhook / الإشعارات الفورية",
        "📥 مصدر PDF - تنزيل التقرير بنقرة واحدة",
      ],
    },
  ]

  const userRoles = [
    {
      role: "المشتري",
      icon: Target,
      description: "ينشئ مجموعات الشراء ويدير المفاوضات",
      permissions: ["إنشاء المجموعات", "إدارة التصويت", "الموافقة على العقود"],
    },
    {
      role: "المورد",
      icon: Building2,
      description: "يقدم العروض ويشارك في المفاوضات",
      permissions: ["تقديم العروض", "المشاركة في المناقشات", "إدارة الملف الشخصي"],
    },
    {
      role: "المستقل",
      icon: Users,
      description: "يقدم الخدمات المتخصصة للمجموعات",
      permissions: ["عرض الخدمات", "إدارة المشاريع", "التواصل المباشر"],
    },
    {
      role: "المستثمر",
      icon: TrendingUp,
      description: "يستثمر في المشاريع والمجموعات",
      permissions: ["الاستثمار", "مراقبة الأداء", "التصويت على القرارات"],
    },
  ]

  const supplyContractSteps = [
    {
      step: "LOI",
      title: "خطاب النوايا",
      description: "التعبير الأولي عن الاهتمام بالصفقة",
    },
    {
      step: "ICPO",
      title: "أمر الشراء التجاري",
      description: "طلب رسمي للشراء مع التفاصيل",
    },
    {
      step: "FCO",
      title: "العرض التجاري الكامل",
      description: "عرض شامل من المورد",
    },
    {
      step: "SPA",
      title: "اتفاقية البيع والشراء",
      description: "العقد النهائي الملزم قانونياً",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50" dir="rtl">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center">
              <BookOpen className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-6">
            دليل المستخدم
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            طريقك إلى التعاون الذكي والتفاوض الفعال
          </p>
          <Badge className="mt-4 bg-green-100 text-green-800 px-4 py-2">
            <Play className="w-4 h-4 ml-2" />
            ابدأ رحلتك الآن
          </Badge>
        </div>

        <Tabs defaultValue="getting-started" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 h-auto p-1">
            <TabsTrigger value="getting-started" className="flex items-center gap-2 p-3">
              <UserPlus className="w-4 h-4" />
              البداية
            </TabsTrigger>
            <TabsTrigger value="features" className="flex items-center gap-2 p-3">
              <Zap className="w-4 h-4" />
              الميزات
            </TabsTrigger>
            <TabsTrigger value="roles" className="flex items-center gap-2 p-3">
              <Users className="w-4 h-4" />
              الأدوار
            </TabsTrigger>
            <TabsTrigger value="contracts" className="flex items-center gap-2 p-3">
              <FileText className="w-4 h-4" />
              العقود
            </TabsTrigger>
            <TabsTrigger value="support" className="flex items-center gap-2 p-3">
              <HelpCircle className="w-4 h-4" />
              الدعم
            </TabsTrigger>
          </TabsList>

          {/* Getting Started */}
          <TabsContent value="getting-started" className="space-y-8">
            <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white border-0">
              <CardContent className="p-8 text-center">
                <UserPlus className="w-12 h-12 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-4">🚀 البدء</h2>
                <p className="text-lg opacity-90">اتبع هذه الخطوات البسيطة لبدء رحلتك مع GPO Smart</p>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {gettingStartedSteps.map((step, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <step.icon className="w-6 h-6 text-blue-600" />
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {step.content.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center gap-3">
                          <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Features */}
          <TabsContent value="features" className="space-y-8">
            <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0">
              <CardContent className="p-8 text-center">
                <Zap className="w-12 h-12 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-4">⚙️ الميزات الذكية</h2>
                <p className="text-lg opacity-90">اكتشف جميع الأدوات والميزات المتاحة في المنصة</p>
              </CardContent>
            </Card>

            <div className="grid lg:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <feature.icon className="w-8 h-8 text-blue-600" />
                      {feature.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {feature.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-start gap-3">
                          <ArrowRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Mobile PWA */}
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Smartphone className="w-8 h-8 text-green-600" />🌐 تطبيق الهاتف المحمول PWA
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">الميزات:</h3>
                    <div className="space-y-2">
                      {[
                        "إضافة GPO Smart إلى الشاشة الرئيسية",
                        "يعمل دون اتصال بالإنترنت مع service workers",
                        "تسجيل دخول ببصمة الإصبع",
                        "دعم كامل للإشعارات",
                      ].map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-green-200">
                    <h4 className="font-semibold mb-2">كيفية التثبيت:</h4>
                    <ol className="space-y-1 text-sm">
                      <li>1. افتح gpodo.com في متصفح الهاتف</li>
                      <li>2. انقر على "إضافة إلى الشاشة الرئيسية"</li>
                      <li>3. اتبع التعليمات لإكمال التثبيت</li>
                    </ol>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* User Roles */}
          <TabsContent value="roles" className="space-y-8">
            <Card className="bg-gradient-to-r from-orange-600 to-red-600 text-white border-0">
              <CardContent className="p-8 text-center">
                <Users className="w-12 h-12 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-4">👥 أدوار المستخدمين</h2>
                <p className="text-lg opacity-90">تعرف على الأدوار المختلفة وصلاحياتها في المنصة</p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
              {userRoles.map((role, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <role.icon className="w-8 h-8 text-blue-600" />
                      {role.role}
                    </CardTitle>
                    <p className="text-gray-600">{role.description}</p>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold mb-3">الصلاحيات:</h4>
                    <div className="space-y-2">
                      {role.permissions.map((permission, permIndex) => (
                        <div key={permIndex} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm">{permission}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Supply Contract Lifecycle */}
          <TabsContent value="contracts" className="space-y-8">
            <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0">
              <CardContent className="p-8 text-center">
                <FileText className="w-12 h-12 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-4">📄 دورة حياة عقود التوريد</h2>
                <p className="text-lg opacity-90">فهم المراحل المختلفة لعملية التعاقد من البداية إلى النهاية</p>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {supplyContractSteps.map((step, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge className="bg-indigo-100 text-indigo-800 px-3 py-1">{step.step}</Badge>
                          <h3 className="text-xl font-semibold">{step.title}</h3>
                        </div>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                      {index < supplyContractSteps.length - 1 && <ArrowRight className="w-6 h-6 text-gray-400" />}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-0">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-orange-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-orange-800 mb-2">ملاحظة مهمة:</h3>
                    <p className="text-orange-700">
                      جميع العقود في المنصة تتبع المعايير الدولية وتخضع لبروتوكول ORDA للتحكيم في حالة النزاعات. كل
                      مرحلة موثقة ومؤرخة زمنياً لضمان الشفافية والمساءلة.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support */}
          <TabsContent value="support" className="space-y-8">
            <Card className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white border-0">
              <CardContent className="p-8 text-center">
                <HelpCircle className="w-12 h-12 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-4">🔐 الأمان والدعم</h2>
                <p className="text-lg opacity-90">نحن هنا لمساعدتك في كل خطوة من رحلتك</p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Shield className="w-6 h-6 text-green-600" />
                    الأمان والحماية
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>بياناتك محمية وفقاً لمبادئ GDPR</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>جميع الإجراءات مسجلة بأمان</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>تشفير 256-bit SSL</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>مراجعة أمنية منتظمة</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <HelpCircle className="w-6 h-6 text-blue-600" />📞 هل تحتاج مساعدة؟
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <MessageSquare className="w-5 h-5 text-blue-600" />
                      <span>استخدم الدردشة المباشرة</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <BookOpen className="w-5 h-5 text-green-600" />
                      <span>زيارة مركز المساعدة</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                      <Mail className="w-5 h-5 text-purple-600" />
                      <span>support@gpodo.com</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <Card className="bg-gradient-to-r from-gray-50 to-blue-50 border-0">
              <CardHeader>
                <CardTitle className="text-center text-2xl">تواصل معنا</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div className="space-y-2">
                    <Mail className="w-8 h-8 text-blue-600 mx-auto" />
                    <h3 className="font-semibold">البريد الإلكتروني</h3>
                    <p className="text-sm text-gray-600">support@gpodo.com</p>
                  </div>
                  <div className="space-y-2">
                    <Phone className="w-8 h-8 text-green-600 mx-auto" />
                    <h3 className="font-semibold">الهاتف</h3>
                    <p className="text-sm text-gray-600">+966 XX XXX XXXX</p>
                  </div>
                  <div className="space-y-2">
                    <Globe className="w-8 h-8 text-purple-600 mx-auto" />
                    <h3 className="font-semibold">الموقع</h3>
                    <p className="text-sm text-gray-600">www.gpodo.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Final CTA */}
        <Card className="mt-16 bg-gradient-to-r from-blue-600 to-green-600 text-white text-center border-0">
          <CardContent className="p-12">
            <BookOpen className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">مرحباً بك في عصر جديد من التعاون الذكي</h2>
            <p className="text-xl opacity-90 mb-8">ابدأ رحلتك الآن واكتشف قوة التفاوض الجماعي والأعمال التعاونية</p>
            <div className="flex justify-center gap-4">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <Play className="w-5 h-5 ml-2" />
                ابدأ الآن
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                <HelpCircle className="w-5 h-5 ml-2" />
                تواصل معنا
              </Button>
            </div>
            <p className="mt-6 text-sm opacity-75">– فريق GPO Smart</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default UserGuide
