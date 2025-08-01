import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Users,
  Shield,
  Globe,
  Heart,
  Mail,
  Linkedin,
  Twitter,
  CheckCircle,
  TrendingUp,
  Building2,
  Handshake,
} from "lucide-react"

const About = () => {
  const values = [
    {
      icon: Users,
      title: "التمكين الجماعي",
      description: "نؤمن بقوة العمل الجماعي والتفاوض المشترك لتحقيق أفضل النتائج للجميع",
    },
    {
      icon: Shield,
      title: "العدالة التعاقدية",
      description: "نضمن الشفافية والعدالة في جميع العقود والاتفاقيات",
    },
    {
      icon: Globe,
      title: "التكامل الذكي",
      description: "ندمج الأدوار المختلفة بذكاء لخلق بيئة تعاونية فعالة",
    },
    {
      icon: Handshake,
      title: "الاقتصاد التعاوني",
      description: "نربط بين الاقتصاد التعاوني والقانون التجاري الدولي",
    },
  ]

  const achievements = [
    { number: "10,000+", label: "مستخدم نشط", icon: Users },
    { number: "500+", label: "مجموعة تم تكوينها", icon: Building2 },
    { number: "95%", label: "معدل نجاح المفاوضات", icon: TrendingUp },
    { number: "50+", label: "دولة مشاركة", icon: Globe },
  ]

  const compliance = [
    { name: "UNCITRAL", description: "قانون التجارة الدولية" },
    { name: "ICC", description: "غرفة التجارة الدولية" },
    { name: "ISO 44001", description: "معايير التعاون الدولية" },
    { name: "GDPR", description: "حماية البيانات الأوروبية" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50" dir="rtl">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            من نحن
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            في GPO Smart، نؤمن بأن مستقبل الأعمال يكمن في الذكاء التعاوني والشفافية وتمكين الأفراد والمجموعات من التفاوض
            بشكل جماعي وفعال
          </p>
        </div>

        {/* Founders Message */}
        <Card className="mb-16 border-0 shadow-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-3xl mb-4 flex items-center justify-center gap-3">
              <Heart className="w-8 h-8" />
              رسالة المؤسسين
            </CardTitle>
            <div className="flex justify-center gap-8 text-lg">
              <span>محمد حسنين</span>
              <span>•</span>
              <span>أحمد صديق</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 text-lg leading-relaxed">
            <p>
              نحن، محمد حسنين وأحمد صديق، نؤمن إيماناً راسخاً بأن مستقبل الأعمال يكمن في الذكاء التعاوني والشفافية وتمكين
              الأفراد والمجموعات من التفاوض بشكل جماعي وفعال.
            </p>
            <p>
              أسسنا gpodo.com لنقدم للجميع - المستقلين والشركات الناشئة والموردين والمشترين على حد سواء - فرصة عادلة
              لتكوين مجموعات ذكية وإدارة العقود بشكل احترافي والتحكم في عمليات التفاوض بمرونة وأمان.
            </p>
            <p>في عالم مليء بالفجوات بين الحاجات والعرض، وبين الأفكار والتنفيذ، قررنا بناء حل عملي يقوم على:</p>
            <div className="grid md:grid-cols-2 gap-4 my-8">
              {values.map((value, index) => (
                <div key={index} className="flex items-center gap-3 bg-white/10 rounded-lg p-4">
                  <value.icon className="w-6 h-6" />
                  <span className="font-semibold">{value.title}</span>
                </div>
              ))}
            </div>
            <p>
              من خلال دمج خبرتنا في التجارة الدولية والتحكيم والتكنولوجيا وإدارة الأعمال، بنينا هذه المنصة لتحويل
              التفاوض من امتياز إلى عملية مهنية تشاركية - متاحة للجميع، وليس فقط لأصحاب النفوذ أو الميزانيات الكبيرة.
            </p>
            <p>
              رؤيتنا هي أن تصبح GPO Smart حلقة وصل حيوية بين الأفراد والمؤسسات عبر الأسواق العالمية - أداة حقيقية
              للتفاوض العادل، وأساس للمشاريع التعاونية القائمة على مبادئ شفافة ومعترف بها قانونياً.
            </p>
            <p className="font-semibold text-xl">
              نعدكم بالحفاظ على قيم الابتكار والحوكمة وحماية المستخدمين في كل تفاعل ومعاملة على هذه المنصة.
            </p>
            <div className="text-center pt-6 border-t border-white/20">
              <p className="text-xl font-bold">بإخلاص،</p>
              <p className="text-lg">محمد حسنين وأحمد صديق</p>
              <p className="text-sm opacity-90">مؤسسا GPO Smart</p>
            </div>
          </CardContent>
        </Card>

        {/* Our Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">قيمنا الأساسية</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">إنجازاتنا</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-8">
                  <achievement.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-blue-600 mb-2">{achievement.number}</div>
                  <div className="text-gray-600">{achievement.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* International Compliance */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">الامتثال الدولي</h2>
          <Card className="bg-gradient-to-r from-green-50 to-blue-50">
            <CardContent className="p-8">
              <p className="text-center text-lg mb-8 text-gray-700">منصتنا متوافقة مع المعايير الدولية الرائدة</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {compliance.map((item, index) => (
                  <div key={index} className="text-center">
                    <Badge className="bg-green-100 text-green-800 text-lg px-4 py-2 mb-2">
                      <CheckCircle className="w-4 h-4 ml-2" />
                      {item.name}
                    </Badge>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Founder Profiles */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">المؤسسان</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">م.ح</span>
                </div>
                <CardTitle className="text-2xl">محمد حسنين</CardTitle>
                <p className="text-blue-600 font-semibold">الشريك المؤسس والرئيس التنفيذي</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">
                  خبير في التجارة الدولية والتحكيم التجاري مع أكثر من 15 عاماً من الخبرة في إدارة المشاريع التعاونية
                  والمنصات الرقمية.
                </p>
                <div className="flex justify-center gap-4">
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 ml-2" />
                    mohamed@gpodo.com
                  </Button>
                  <Button variant="outline" size="sm">
                    <Linkedin className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">أ.ص</span>
                </div>
                <CardTitle className="text-2xl">أحمد صديق</CardTitle>
                <p className="text-purple-600 font-semibold">الشريك المؤسس ومدير التكنولوجيا</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">
                  مهندس برمجيات ومتخصص في تصميم المنصات الذكية مع خبرة واسعة في تطوير حلول الأعمال الرقمية والذكاء
                  الاصطناعي.
                </p>
                <div className="flex justify-center gap-4">
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 ml-2" />
                    ahmed@gpodo.com
                  </Button>
                  <Button variant="outline" size="sm">
                    <Twitter className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center">
          <CardContent className="p-12">
            <h2 className="text-3xl font-bold mb-6">انضم إلى مستقبل التعاون الذكي</h2>
            <p className="text-xl mb-8 opacity-90">كن جزءاً من ثورة التفاوض الجماعي والأعمال التعاونية</p>
            <div className="flex justify-center gap-4">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                ابدأ الآن
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                تواصل معنا
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default About
