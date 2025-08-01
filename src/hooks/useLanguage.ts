"use client"

import { useState, useEffect } from "react"

type Language = "en" | "ar"

interface LanguageState {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    "nav.dashboard": "Dashboard",
    "nav.groups": "Groups",
    "nav.suppliers": "Suppliers",
    "nav.contracts": "Contracts",
    "nav.analytics": "Analytics",
    "nav.settings": "Settings",
    "common.loading": "Loading...",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.delete": "Delete",
    "common.edit": "Edit",
    "common.create": "Create",
    "common.search": "Search",
    "common.filter": "Filter",
    "common.export": "Export",
    "common.import": "Import",
    "common.submit": "Submit",
    "common.close": "Close",
    "common.open": "Open",
    "common.view": "View",
    "common.download": "Download",
    "common.upload": "Upload",
    "common.refresh": "Refresh",
    "common.back": "Back",
    "common.next": "Next",
    "common.previous": "Previous",
    "common.confirm": "Confirm",
    "common.yes": "Yes",
    "common.no": "No",
    "common.ok": "OK",
    "common.error": "Error",
    "common.success": "Success",
    "common.warning": "Warning",
    "common.info": "Information",
  },
  ar: {
    "nav.dashboard": "لوحة التحكم",
    "nav.groups": "المجموعات",
    "nav.suppliers": "الموردين",
    "nav.contracts": "العقود",
    "nav.analytics": "التحليلات",
    "nav.settings": "الإعدادات",
    "common.loading": "جاري التحميل...",
    "common.save": "حفظ",
    "common.cancel": "إلغاء",
    "common.delete": "حذف",
    "common.edit": "تعديل",
    "common.create": "إنشاء",
    "common.search": "بحث",
    "common.filter": "تصفية",
    "common.export": "تصدير",
    "common.import": "استيراد",
    "common.submit": "إرسال",
    "common.close": "إغلاق",
    "common.open": "فتح",
    "common.view": "عرض",
    "common.download": "تحميل",
    "common.upload": "رفع",
    "common.refresh": "تحديث",
    "common.back": "رجوع",
    "common.next": "التالي",
    "common.previous": "السابق",
    "common.confirm": "تأكيد",
    "common.yes": "نعم",
    "common.no": "لا",
    "common.ok": "موافق",
    "common.error": "خطأ",
    "common.success": "نجح",
    "common.warning": "تحذير",
    "common.info": "معلومات",
  },
}

export function useLanguage(): LanguageState {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("language")
    return (saved as Language) || "en"
  })

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = lang
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["en"]] || key
  }

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = language
  }, [language])

  return {
    language,
    setLanguage,
    t,
  }
}
