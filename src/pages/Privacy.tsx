import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Lock,
  Eye,
  Share2,
  UserCheck,
  Cookie,
  Baby,
  RefreshCw,
  Mail,
  CheckCircle,
  AlertTriangle,
  Globe,
} from "lucide-react"

const Privacy = () => {
  const sections = [
    {
      icon: Eye,
      title: "المعلومات التي نجمعها",
      content: [
        "المعلومات الشخصية: الاسم الكامل، البريد الإلكتروني، الجنسية، رقم الهاتف، ووثائق التحقق من الهوية (عند الحاجة)",
        "البيانات التقنية: عنوان IP، نوع المتصفح، معلومات الجهاز، نظام التشغيل",
        "نشاط المستخدم: المشاركة في المجموعات، تفاعلات العقود، التصويت، العروض المقدمة، وطلبات التحكيم",
      ],
    },
    {
      icon: UserCheck,
      title: "كيف نستخدم بياناتك",
      content: [
        "التحقق من هويتك وحالة حسابك",
        "تمكين المشاركة في المجموعات والعقود والمفاوضات",
        "إرسال الإشعارات المهمة (التصويت، العروض، نتائج التحكيم)",
        "تحسين خدمات المنصة واقتراحات الذكاء الاصطناعي",
        "الامتثال للمتطلبات القانونية والتنظيمية",
      ],
    },
    {
      icon: Lock,
      title: "تخزين البيانات والأمان",
      content: [
        "البيانات محفوظة بأمان على خوادم Namecheap مع قواعد بيانات PostgreSQL مشفرة",
        "الوصول مقيد على الأدوار المخولة باستخدام طبقات مصادقة آمنة",
        "الوثائق الحساسة (مثل KYC والعقود) مشفرة ومؤرخة زمنياً (دعم IPFS للنزاهة القانونية)",
      ],
    },
    {
      icon: Share2,
      title: "مشاركة البيانات",
      content: [
        "لا نبيع أو نؤجر بياناتك الشخصية",
        "قد تتم مشاركة البيانات فقط مع:",
        "• السلطات القانونية (إذا كان مطلوباً بموجب القانون)",
        "• مقدمي الخدمات المعتمدين (مثل المستشارين القانونيين أو معالجي المدفوعات) بموافقتك",
      ],
    },
    {
      icon: Shield,
      title: "حقوقك",
      content: [
        "الوصول إلى معلوماتك الشخصية أو تحديثها",
        "طلب حذف حسابك والبيانات المرتبطة به",
        "الانسحاب من أي مجموعة أو مفاوضة في أي وقت",
      ],
    },
    {
      icon: Cookie,
      title: "ملفات تعريف الارتباط والتتبع",
      content: [
        "GPO Smart يستخدم ملفات تعريف الارتباط الوظيفية لـ:",
        "• جلسات تسجيل الدخول",
        "• تفضيلات اللغة",
        "• تتبع حالة المجموعة",
        "لا نستخدم ملفات تعريف الارتباط الإعلانية أو تتبع الطرف الثالث",
      ],
    },
    {
      icon: Baby,
      title: "خصوصية الأطفال",
      content: ["المنصة مخصصة للمستخدمين من عمر 18 سنة فما فوق", "لا نجمع البيانات عن قصد من القُصر"],
    },
    {
      icon: RefreshCw,
      title: "تحديثات هذه السياسة",
      content: [
        "قد نحدث هذه السياسة لتعكس التغييرات القانونية أو التقنية أو التشغيلية",
        "سيتم إشعارك مسبقاً بأي تعديلات مهمة",
      ],
    },
  ]

  const legalBasis = [
    { name: "GDPR", description: "اللائحة العامة لحماية البيانات الأوروبية" },
    { name: "UNCITRAL", description: "قانون التجارة الدولية" },
    { name: "ICC", description: "مبادئ غرفة التجارة الدولية" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50" dir="rtl">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center">
              <Shield className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-6">
            سياسة الخصوصية
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            في WWW.GPODO.COM، نقدر بعمق الثقة التي تضعونها فينا. تحدد سياسة الخصوصية هذه كيفية جمع واستخدام وتخزين
            وحماية معلوماتكم الشخصية عند استخدام منصتنا.
          </p>
          <Badge className="mt-4 bg-green-100 text-green-800 px-4 py-2">
            <CheckCircle className="w-4 h-4 ml-2" />
            ساري المفعول من تاريخ: يناير 2024
          </Badge>
        </div>

        {/* Trust Banner */}
        <Card className="mb-12 bg-gradient-to-r from-blue-600 to-green-600 text-white border-0">
          <CardContent className="p-8 text-center">
            <Lock className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">التزامنا بحماية خصوصيتك</h2>
            <p className="text-lg opacity-90">
              نحن ملتزمون بحماية بياناتك الشخصية وضمان شفافية كاملة في كيفية استخدامها. خصوصيتك وأمانك هما أولويتنا
              القصوى.
            </p>
          </CardContent>
        </Card>

        {/* Main Sections */}
        <div className="space-y-8 mb-16">
          {sections.map((section, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                  {index + 1}. {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <p className="text-gray-700 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Section */}
        <Card className="mb-12 bg-gradient-to-r from-purple-50 to-blue-50 border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <Mail className="w-8 h-8 text-blue-600" />
              9. تواصل معنا
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg mb-4">لأي استفسارات حول بياناتك أو هذه السياسة، تواصل معنا:</p>
            <div className="bg-white rounded-lg p-6 border border-blue-200">
              <div className="flex items-center gap-3 text-blue-600 font-semibold text-lg">
                <Mail className="w-5 h-5" />
                support@gpodo.com
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Legal Basis */}
        <Card className="mb-12 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl">
              <Globe className="w-8 h-8 text-green-600" />
              الأساس القانوني
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg mb-6">هذه السياسة متوافقة مع المعايير الدولية لحماية الخصوصية، بما في ذلك:</p>
            <div className="grid md:grid-cols-3 gap-6">
              {legalBasis.map((item, index) => (
                <div key={index} className="text-center p-4 bg-green-50 rounded-lg">
                  <Badge className="bg-green-100 text-green-800 text-lg px-4 py-2 mb-3">
                    <CheckCircle className="w-4 h-4 ml-2" />
                    {item.name}
                  </Badge>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <p className="text-sm text-yellow-800">
                  <strong>ملاحظة مهمة:</strong> هذه السياسة متوافقة مع مبادئ معالجة البيانات في التجارة عبر الحدود وفقاً
                  لمعايير GDPR وUNCITRAL وICC.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer CTA */}
        <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white text-center border-0">
          <CardContent className="p-8">
            <Shield className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">خصوصيتك محمية معنا</h2>
            <p className="text-lg opacity-90 mb-6">نحن ملتزمون بأعلى معايير الأمان والشفافية في حماية بياناتك</p>
            <Badge className="bg-white text-blue-600 px-6 py-2 text-lg">
              <Lock className="w-4 h-4 ml-2" />
              محمي بتشفير 256-bit SSL
            </Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Privacy
