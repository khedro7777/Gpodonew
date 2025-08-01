import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  FileText,
  UserCheck,
  Target,
  Users,
  Copyright,
  CreditCard,
  Gavel,
  AlertTriangle,
  RefreshCw,
  Globe,
  Mail,
  CheckCircle,
  Shield,
  Scale,
} from "lucide-react"

const Terms = () => {
  const sections = [
    {
      icon: CheckCircle,
      title: "قبول الشروط",
      content: [
        "بالوصول إلى منصة GPO Smart أو التسجيل فيها، فإنك تقر بأنك قد قرأت وفهمت ووافقت على الالتزام بشروط الاستخدام هذه",
        "تنطبق هذه الشروط أيضاً على سياسة الخصوصية وقواعد التحكيم الخاصة بنا",
        "إذا كنت لا توافق على هذه الشروط، يرجى عدم استخدام المنصة",
      ],
    },
    {
      icon: UserCheck,
      title: "الأهلية",
      content: [
        "يجب أن تكون 18 سنة أو أكبر لاستخدام المنصة",
        "يجب تقديم معلومات تسجيل دقيقة وكاملة",
        "أنت مسؤول عن الحفاظ على سرية بيانات اعتماد حسابك",
        "يجب إكمال عملية التحقق من الهوية (KYC) عند الطلب",
      ],
    },
    {
      icon: Target,
      title: "الغرض من المنصة",
      content: [
        "تكوين مجموعات للمشتريات أو التسويق أو الاستثمار",
        "التفاوض على العقود والتصويت عليها",
        "التفاعل مع الموردين والمستقلين",
        "التحكيم القانوني والتوثيق",
        "جميع المستخدمين يوافقون على المشاركة بحسن نية والامتثال لقواعد المنصة",
      ],
    },
    {
      icon: Users,
      title: "مسؤوليات المستخدم",
      content: [
        "تقديم معلومات صادقة وإكمال KYC عند الحاجة",
        "احترام قرارات المجموعات التي تنضم إليها",
        "عدم نشر أو إرسال محتوى ضار أو غير قانوني أو احتيالي",
        "استخدام أدوات التواصل باحترام ومهنية",
        "الالتزام بجميع القوانين المحلية والدولية المعمول بها",
      ],
    },
    {
      icon: Copyright,
      title: "الملكية الفكرية",
      content: [
        "جميع محتويات المنصة والتصميم والميزات مملوكة لـ GPO Smart أو مرخصيها",
        "لا يجوز نسخ أو إعادة إنتاج أو توزيع مواد المنصة بدون إذن",
        "لا يجوز الهندسة العكسية أو محاولة استخراج الكود المصدري",
        "المحتوى الذي ينشئه المستخدمون يبقى ملكاً لهم مع منح المنصة حق الاستخدام",
      ],
    },
    {
      icon: CreditCard,
      title: "الدفع والرسوم",
      content: [
        "بعض الخدمات تتطلب نقاط أو رسوم، معروضة بوضوح في كل بوابة",
        "المبالغ المستردة تتم معالجتها فقط في حالة فشل النظام أو الاحتيال المثبت",
        "جميع المدفوعات تخضع لتحقيق المنصة",
        "الرسوم قابلة للتغيير مع إشعار مسبق",
      ],
    },
    {
      icon: Gavel,
      title: "التحكيم وحل النزاعات",
      content: [
        "جميع النزاعات بين المستخدمين أو بين المستخدمين والمنصة ستتم معالجتها من خلال بوابة التحكيم والتوثيق المدمجة",
        "نتبع بروتوكول ORDA ومبادئ التحكيم الدولية",
        "قرارات التحكيم نهائية وملزمة لجميع الأطراف",
        "يحق للمنصة تعليق النشاط في حالة النزاعات الخطيرة",
      ],
    },
    {
      icon: AlertTriangle,
      title: "إنهاء الحساب",
      content: [
        "تحتفظ GPO Smart بالحق في تعليق أو إنهاء الحسابات التي تنتهك شروط الاستخدام",
        "يمكن تجميد نشاط المجموعة في حالة الاحتيال أو النزاع أو سوء السلوك",
        "يمكن للمستخدمين إغلاق حساباتهم في أي وقت مع مراعاة الالتزامات الجارية",
        "البيانات المحذوفة لا يمكن استردادها",
      ],
    },
    {
      icon: Shield,
      title: "تحديد المسؤولية",
      content: [
        "GPO Smart غير مسؤولة عن المحتوى الذي ينشئه المستخدمون أو عروض الطرف الثالث",
        "الخسائر الناتجة عن فشل المفاوضات أو الاستثمارات",
        "المشاكل التقنية خارج نطاق سيطرتنا",
        "أفعال أو إهمال المستخدمين الآخرين",
        "الحد الأقصى للمسؤولية هو المبلغ المدفوع للمنصة",
      ],
    },
    {
      icon: RefreshCw,
      title: "التعديلات",
      content: [
        "يمكننا تحديث هذه الشروط في أي وقت لتعكس التغييرات القانونية أو التشغيلية",
        "الاستمرار في استخدام المنصة بعد التحديثات يعني قبولك للشروط المنقحة",
        "سيتم إشعارك بالتغييرات الرئيسية عبر البريد الإلكتروني أو إشعار المنصة",
        "يُنصح بمراجعة الشروط بانتظام",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50" dir="rtl">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <FileText className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            شروط الاستخدام
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            مرحباً بك في GPO Smart، منصة ذكية مصممة لتسهيل المشتريات التعاونية والتفاوض العادل والتفاعلات المنظمة
            للمجموعات للمهنيين والموردين والمستقلين والمستثمرين حول العالم.
          </p>
          <Badge className="mt-4 bg-blue-100 text-blue-800 px-4 py-2">
            <CheckCircle className="w-4 h-4 ml-2" />
            ساري المفعول من تاريخ: يناير 2024
          </Badge>
        </div>

        {/* Agreement Banner */}
        <Card className="mb-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardContent className="p-8 text-center">
            <Scale className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">اتفاقية ملزمة قانونياً</h2>
            <p className="text-lg opacity-90">
              باستخدام هذه المنصة، فإنك توافق على الالتزام بهذه الشروط والأحكام. يرجى قراءتها بعناية قبل المتابعة.
            </p>
          </CardContent>
        </Card>

        {/* Main Sections */}
        <div className="space-y-8 mb-16">
          {sections.map((section, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  {index + 1}. {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <p className="text-gray-700 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Governing Law */}
        <Card className="mb-12 bg-gradient-to-r from-green-50 to-blue-50 border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <Globe className="w-8 h-8 text-green-600" />
              11. القانون الحاكم
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg mb-6">
              تخضع هذه الاتفاقية لمبادئ القانون التجاري الدولي والقوانين المحلية المعمول بها:
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-white rounded-lg border border-green-200">
                <Badge className="bg-green-100 text-green-800 text-lg px-4 py-2 mb-3">UNCITRAL</Badge>
                <p className="text-sm text-gray-600">قانون التجارة الدولية</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
                <Badge className="bg-blue-100 text-blue-800 text-lg px-4 py-2 mb-3">ICC</Badge>
                <p className="text-sm text-gray-600">غرفة التجارة الدولية</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border border-purple-200">
                <Badge className="bg-purple-100 text-purple-800 text-lg px-4 py-2 mb-3">Local Laws</Badge>
                <p className="text-sm text-gray-600">القوانين المحلية المعمول بها</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Section */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <Mail className="w-8 h-8 text-blue-600" />
              12. التواصل
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg mb-4">للأسئلة أو المخاوف المتعلقة بهذه الشروط:</p>
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <div className="flex items-center gap-3 text-blue-600 font-semibold text-lg">
                <Mail className="w-5 h-5" />
                legal@gpodo.com
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer CTA */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center border-0">
          <CardContent className="p-8">
            <FileText className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">ابدأ رحلتك مع GPO Smart</h2>
            <p className="text-lg opacity-90 mb-6">
              بقبولك لهذه الشروط، تصبح جزءاً من مجتمع التعاون الذكي والتفاوض العادل
            </p>
            <div className="flex justify-center gap-4">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                إنشاء حساب
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                تسجيل الدخول
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Terms
