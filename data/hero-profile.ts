import type { Locale } from "@/data/i18n";

type HeroProfile = { eyebrow: string; headline: string[]; positioning: string; place: string; education: string; masters: string; email: string; call: string; hkust: string; polyu: string; portraitAlt: string };

export const heroProfile: Record<Locale, HeroProfile> = {
  en: {
    eyebrow: "AI Engineering & Applied Research",
    headline: ["From data to insights.", "From insights to impact."],
    positioning: "AI, Data Analytics, Automation & Financial Research | Risk Management",
    place: "Hong Kong · English / Cantonese / Mandarin",
    education: "BSc Biomedical Engineering · Secondary Major in AI & Data Analytics",
    masters: "MSc Artificial Intelligence",
    email: "Email",
    call: "Call",
    hkust: "The Hong Kong University of Science and Technology",
    polyu: "The Hong Kong Polytechnic University",
    portraitAlt: "Portrait of Genevieve Yeung",
  },
  "zh-CN": {
    eyebrow: "AI 工程与应用研究",
    headline: ["从数据到洞察，", "从洞察到影响。"],
    positioning: "AI、数据分析、自动化与金融研究 | 风险管理",
    place: "香港 · 英语 / 粤语 / 普通话",
    education: "生物医学工程理学士 · 第二专业：人工智能与数据分析",
    masters: "人工智能理学硕士",
    email: "邮件",
    call: "电话",
    hkust: "香港科技大学",
    polyu: "香港理工大学",
    portraitAlt: "Genevieve Yeung 的照片",
  },
  "zh-HK": {
    eyebrow: "AI 工程與應用研究",
    headline: ["從數據到洞察，", "從洞察到影響。"],
    positioning: "AI、數據分析、自動化與金融研究 | 風險管理",
    place: "香港 · 英語 / 廣東話 / 普通話",
    education: "生物醫學工程理學士 · 第二專業：人工智能與數據分析",
    masters: "人工智能理學碩士",
    email: "電郵",
    call: "電話",
    hkust: "香港科技大學",
    polyu: "香港理工大學",
    portraitAlt: "Genevieve Yeung 的照片",
  },
};
