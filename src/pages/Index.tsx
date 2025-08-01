"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useNavigate } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"
import {
  Users,
  Building2,
  TrendingUp,
  Wrench,
  Package,
  Gavel,
  ShoppingCart,
  Search,
  Filter,
  Globe,
  Shield,
  Zap,
  Brain,
  ArrowRight,
  Star,
  CheckCircle,
  MapPin,
} from "lucide-react"
import PortalsGrid from "@/components/home/PortalsGrid"
import Footer from "@/components/home/Footer"

const Index = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedCountry, setSelectedCountry] = React.useState("")
  const [selectedType, setSelectedType] = React.useState("")
  const [selectedStatus, setSelectedStatus] = React.useState("")

  const featuredGroups = [
    {
      id: "1",
      title: "مجموعة شراء الأجهزة الإلكترونية",
      description: "نبحث عن موردين للأجهزة الإلكترونية بأسعار الجملة",
      members: 12,
      maxMembers: 50,
      country: "السعودية",
      type: "شراء تعاوني",
      status: "نشط",
      discount: "15%",
      category: "إلكترونيات",
      rating: 4.5,
      verified: true,
    },
    {
      id: "2",
      title: "استثمار في الذكاء الاصطناعي",
      description: "استثمار جماعي في شركات الذكاء الاصطناعي الناشئة",
      members: 7,
      maxMembers: 20,
      country: "الإمارات",
      type: "استثمار",
      status: "البحث عن أعضاء",
      category: "تكنولوجيا",
      rating: 4.8,
      verified: true,
    },
    {
      id: "3",
      title: "تصدير الشاي بالجملة",
      description: "عرض خصم متدرج لتصدير الشاي عالي الجودة",
      members: 23,
      maxMembers: 100,
      country: "مصر",
      type: "عرض خصم",
      status: "متاح للانضمام",
      discount: "25%",
      category: "مواد غذائية",
      rating: 4.6,
      verified: true,
    },
  ]

  const countries = ["السعودية", "الإمارات", "مصر", "الأردن", "لبنان", "الكويت", "قطر", "البحرين"]

  const groupTypes = ["شراء تعاوني", "تسويق تعاوني", "تكوين شركات", "استثمار", "عرض خصم"]

  const statuses = ["نشط", "البحث عن أعضاء", "متاح للانضمام", "مكتمل"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50" dir="rtl">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Brain className="w-8 h-8 text-blue-200" />
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-1">GPO Smart Platform 2025</Badge>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              مستقبل الأعمال
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                التعاونية الذكية
              </span>
            </h1>

            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              منصة موحدة للتعاقد الذكي بين المشترين والموردين والمستقلين مدعومة بالذكاء الاصطناعي وتقنية البلوك تشين
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 text-lg font-semibold"
                onClick={() => (user ? navigate("/dashboard") : navigate("/auth"))}
              >
                {user ? "لوحة التحكم" : "ابدأ الآن مجاناً"}
                <ArrowRight className="w-5 h-5 mr-2" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg bg-transparent"
                onClick={() => navigate("/create-group")}
              >
                إنشاء مجموعة
                <Users className="w-5 h-5 mr-2" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">500+</div>
                <div className="text-blue-200 text-sm">مجموعة نشطة</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">10K+</div>
                <div className="text-blue-200 text-sm">عضو مسجل</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">$2M+</div>
                <div className="text-blue-200 text-sm">قيمة الصفقات</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">15</div>
                <div className="text-blue-200 text-sm">دولة</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">اكتشف الفرص المناسبة لك</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                استخدم الفلاتر الذكية للعثور على المجموعات والعروض التي تناسب احتياجاتك
              </p>
            </div>

            <Card className="p-6 shadow-lg border-0 bg-gradient-to-r from-gray-50 to-white">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder="ابحث عن مجموعات، منتجات، خدمات..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pr-10 h-12 border-gray-200 focus:border-blue-500"
                    />
                  </div>
                </div>

                <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                  <SelectTrigger className="h-12">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <SelectValue placeholder="الدولة" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="h-12">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-gray-400" />
                      <SelectValue placeholder="نوع المجموعة" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {groupTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button className="h-12 bg-blue-600 hover:bg-blue-700 px-8">
                  <Filter className="w-4 h-4 ml-2" />
                  بحث
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">كيف تبدأ رحلتك معنا؟</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">اختر الطريقة التي تناسبك للمشاركة في منصة GPO الذكية</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-white hover:-translate-y-2">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
                  <Users className="w-8 h-8 text-blue-600 group-hover:text-white" />
                </div>
                <CardTitle className="text-xl">انضم لمجموعة</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">انضم إلى مجموعات الشراء التعاوني والاستثمار</p>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 bg-transparent"
                  onClick={() => navigate("/my-groups")}
                >
                  تصفح المجموعات
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-white hover:-translate-y-2">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-600 transition-colors">
                  <Package className="w-8 h-8 text-green-600 group-hover:text-white" />
                </div>
                <CardTitle className="text-xl">قدم عرضاً</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">قدم عروضك كمورد أو مقدم خدمات</p>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-green-600 group-hover:text-white group-hover:border-green-600 bg-transparent"
                  onClick={() => navigate("/suppliers")}
                >
                  ابدأ كمورد
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-white hover:-translate-y-2">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600 transition-colors">
                  <Wrench className="w-8 h-8 text-purple-600 group-hover:text-white" />
                </div>
                <CardTitle className="text-xl">قدم خدمة</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">اعرض خدماتك المهنية والاستشارية</p>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-purple-600 group-hover:text-white group-hover:border-purple-600 bg-transparent"
                  onClick={() => navigate("/freelancer-dashboard")}
                >
                  ابدأ كمستقل
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-white hover:-translate-y-2">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-600 transition-colors">
                  <ShoppingCart className="w-8 h-8 text-orange-600 group-hover:text-white" />
                </div>
                <CardTitle className="text-xl">عروض الخصم</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">استفد من عروض الخصم الجماعية المتدرجة</p>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-orange-600 group-hover:text-white group-hover:border-orange-600 bg-transparent"
                  onClick={() => navigate("/discount-offers")}
                >
                  تصفح العروض
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Groups */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">المجموعات المميزة</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">اكتشف أحدث المجموعات النشطة والعروض المتاحة للانضمام</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {featuredGroups.map((group) => (
              <Card
                key={group.id}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white hover:-translate-y-1"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-3">
                    <Badge
                      className={`${
                        group.status === "نشط"
                          ? "bg-green-100 text-green-800"
                          : group.status === "البحث عن أعضاء"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {group.status}
                    </Badge>
                    {group.verified && (
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                        <span className="text-xs text-blue-600">موثق</span>
                      </div>
                    )}
                  </div>

                  <CardTitle className="text-xl mb-2 group-hover:text-blue-600 transition-colors">
                    {group.title}
                  </CardTitle>

                  <p className="text-gray-600 text-sm leading-relaxed">{group.description}</p>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">الأعضاء:</span>
                      <span className="font-medium">
                        {group.members}/{group.maxMembers}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">الدولة:</span>
                      <span className="font-medium">{group.country}</span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">النوع:</span>
                      <Badge variant="outline" className="text-xs">
                        {group.type}
                      </Badge>
                    </div>

                    {group.discount && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">الخصم:</span>
                        <Badge className="bg-red-100 text-red-800 text-xs">حتى {group.discount}</Badge>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">التقييم:</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="font-medium">{group.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                      onClick={() => navigate(`/group/${group.id}`)}
                    >
                      عرض التفاصيل
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => navigate(`/group/${group.id}`)}>
                      انضمام سريع
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" onClick={() => navigate("/my-groups")} className="px-8">
              عرض جميع المجموعات
              <ArrowRight className="w-4 h-4 mr-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section className="py-16 bg-gradient-to-r from-indigo-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Brain className="w-8 h-8 text-blue-600" />
              <Badge className="bg-blue-100 text-blue-800 px-4 py-1">مدعوم بالذكاء الاصطناعي</Badge>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">مساعدك الذكي في كل خطوة</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              استفد من قوة الذكاء الاصطناعي لاتخاذ قرارات أفضل وإدارة أعمالك بكفاءة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center p-6 border-0 bg-white/80 backdrop-blur-sm">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gavel className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">المساعد القانوني</h3>
              <p className="text-gray-600 text-sm">صياغة العقود وتحليل المخاطر وإنشاء اتفاقيات البيع تلقائياً</p>
            </Card>

            <Card className="text-center p-6 border-0 bg-white/80 backdrop-blur-sm">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">محلل السوق</h3>
              <p className="text-gray-600 text-sm">اقتراح موردين عالميين مع التقييمات وتحليل اتجاهات السوق</p>
            </Card>

            <Card className="text-center p-6 border-0 bg-white/80 backdrop-blur-sm">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">مترجم ذكي</h3>
              <p className="text-gray-600 text-sm">ترجمة سياقية دقيقة وإعادة بناء الجمل للتواصل العالمي</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">لماذا تختار منصة GPO؟</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              منصة شاملة تجمع بين التكنولوجيا المتقدمة والأمان والشفافية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">أمان متقدم</h3>
              <p className="text-gray-600 text-sm">حماية البيانات بتقنية البلوك تشين وIPFS</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">أتمتة ذكية</h3>
              <p className="text-gray-600 text-sm">أتمتة العمليات والمهام المتكررة بالذكاء الاصطناعي</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">تعاون فعال</h3>
              <p className="text-gray-600 text-sm">أدوات تعاون متقدمة للمجموعات والفرق</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">وصول عالمي</h3>
              <p className="text-gray-600 text-sm">اتصل مع موردين ومستقلين من جميع أنحاء العالم</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Portals Grid */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <PortalsGrid />
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">ابدأ رحلتك في عالم الأعمال التعاونية</h2>
            <p className="text-xl mb-8 text-blue-100">انضم إلى آلاف المستخدمين الذين يحققون نجاحات استثنائية معنا</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 text-lg"
                onClick={() => navigate("/auth")}
              >
                إنشاء حساب مجاني
                <ArrowRight className="w-5 h-5 mr-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg bg-transparent"
                onClick={() => navigate("/about")}
              >
                تعرف على المنصة
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Index
