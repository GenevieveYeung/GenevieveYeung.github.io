export type Locale = "en" | "zh-CN" | "zh-HK";
import { agentProjectContent } from "@/data/agent-projects";
import { naturalPhotographyContent, naturalProjectContent, naturalReadingContent, naturalUi, naturalWorkContent } from "@/data/i18n-natural";
import { workCopyOverrides } from "@/data/work-copy";
import { projectNarratives, type ProjectNarrative } from "@/data/project-narratives";
import { projectCaseStudies } from "@/data/project-case-studies";
import { chinesePhotographyContent, chineseProjectContent, chineseReadingContent, chineseUi, chineseWorkContent } from "@/data/chinese-localization";

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  "zh-CN": "简",
  "zh-HK": "繁",
};

export const localeNames: Record<Locale, string> = {
  en: "English",
  "zh-CN": "简体中文",
  "zh-HK": "繁體中文",
};

localeLabels["zh-CN"] = "简";
localeLabels["zh-HK"] = "繁";
localeNames["zh-CN"] = "Simplified Chinese";
localeNames["zh-HK"] = "Traditional Chinese";

const baseUi = {
  en: {
    nav: { work: "Experience", projects: "Projects", education: "Education", beyond: "Beyond Work", contact: "Contact", open: "Open navigation menu", close: "Close navigation menu", phone: "Copy phone number", email: "Copy email address", phoneCopied: "Phone copied", emailCopied: "Email copied", linkedin: "LinkedIn", jobsdb: "JobsDB" },
    hero: { greeting: "Hi, I’m Genevieve", heading: "Connecting data, AI and real-world decision making.", location: "Based in", lede: "I connect data, AI and practical decision-making across financial risk, healthcare and applied research.", work: "View my work", email: "Email me", profile: "Canadian · Hong Kong since 2022 · English / Cantonese / Mandarin", degree: "BSc Biomedical Engineering", major: "Secondary Major in Artificial Intelligence & Data Analytics", masters: "MSc Artificial Intelligence", caption: "Hong Kong / Canada · photography / city life", skills: ["Machine Learning", "Applied AI", "Data Automation"] },
    work: { eyebrow: "01 / EXPERIENCE", title: "Where technical work meets real operating contexts.", intro: "A closer look at the automation, research software, scientific data and clinical work I have taken on.", professional: "Professional practice", research: "Research software", scientific: "Scientific data", clinical: "Clinical research" },
    projects: { eyebrow: "02 / PROJECTS", title: "Projects built to answer practical questions.", intro: "Browse by capability, then open a project to see what it does, why it matters and how I built it.", filters: { all: "ALL", machineLearning: "MACHINE LEARNING", computerVision: "COMPUTER VISION", llm: "LLM", llmApplications: "LLM APPLICATIONS", biosignals: "BIOSIGNALS", dataAnalytics: "DATA ANALYTICS", aiSystems: "AI SYSTEMS", biomedicalEngineering: "BIOMEDICAL ENGINEERING" }, contribution: "My Contribution", methods: "Methods & Tools", highlights: "Project highlights", filterLabel: "Filter projects" },
    academic: { eyebrow: "ACADEMIC JOURNEY", title: "The academic foundation behind my work.", cue: "Scroll to trace the journey", polyu: "The Hong Kong Polytechnic University", hkust: "The Hong Kong University of Science and Technology", polyuDegree: "BSc Biomedical Engineering", majorLabel: "Secondary Major in", major: "Artificial Intelligence & Data Analytics", honours: "First Class Honours", gpa: "GPA 3.67 / 4.30", periodPolyu: "Aug 2022 – Jul 2026", periodHkust: "Sep 2026 – Expected 2027", bridge: "THE BRIDGE · SECONDARY MAJOR IN", masters: "MSc Artificial Intelligence", undergraduate: "UNDERGRADUATE HIGHLIGHTS", context: "POLYU · 2022–2026", recognition: "ACADEMIC RECOGNITION", deans: "Dean’s List", deansPeriod: "2023–24 · 2024–25", research: "FIRST-AUTHOR RESEARCH", brain: "BRAIN SCIENCE RESEARCH", prize: "Third Prize · English Group", parkin: "PARKINCARE", award: "Best Engineered Product Award", degreeCredential: "View degree credential", awardCredential: "View award certificate", supportingDocument: "SUPPORTING DOCUMENT", closeCredential: "Close credential viewer" },
    reading: { eyebrow: "SELECTED READING", title: "What I’m reading beyond the curriculum.", intro: "I like using books to explore ideas outside formal coursework — from economics and markets to practical data skills.", titles: "titles in the deck", hover: "Hover, then open a card", previous: "Open previous book", next: "Open next book", openNote: "Open reading note", noteOpen: "Reading note open", close: "Close reading note", examining: "NOW EXAMINING", archive: "CURATED CARD SPREAD", move: "Move across the deck to shift its emphasis" },
    beyond: { eyebrow: "BEYOND WORK", title: "Portrait photography & visual stories.", intro: "I create portrait photography content around people, atmosphere and city life. Travel photographs become a separate visual diary: small studies to keep from the road.", creator: "Photography Content Creator", stats: "3.5K+ followers · 74K+ likes & saves", profile: "View photography profile ↗", notes: "TRAVEL NOTES", notesSubtitle: "Small visual studies from the road.", works: "08 works", open: "Open artwork", click: "Click an artwork to enlarge", scroll: "Horizontal scroll →", closing: "A few things I notice when I’m not looking at a dataset.", viewer: "Travel note viewer", close: "Close artwork viewer", previous: "Previous artwork", next: "Next artwork" },
    contact: { eyebrow: "LET’S CONNECT", title: "Have a project, question, or conversation in mind?", intro: "I’m always glad to hear from people working on interesting things in AI, data, research, and beyond.", email: "Email me", phone: "Call me", linkedin: "LinkedIn", jobsdb: "JobsDB", footer: "AI · data · research · Hong Kong", back: "Back to top →" },
    labels: { switchTo: "Switch to", english: "English", simplified: "Simplified Chinese", traditional: "Traditional Chinese", languageSelector: "Language selector", selectedSkills: "Selected technical skills" },
  },
  "zh-CN": {
    nav: { work: "工作经历", projects: "项目经历", education: "学术经历", beyond: "工作之外", contact: "联系我", open: "打开导航菜单", close: "关闭导航菜单", phone: "复制电话号码", email: "复制电子邮箱", phoneCopied: "电话已复制", emailCopied: "邮箱已复制", linkedin: "LinkedIn", jobsdb: "JobsDB" },
    hero: { greeting: "你好，我是 Genevieve", heading: "AI 工程师、研究者与好奇的创造者。", location: "现居", lede: "我专注于机器学习、生物医学 AI、金融数据自动化与应用研究，用认真而务实的方式解决真实问题。", work: "查看我的作品", email: "联系邮箱", profile: "加拿大 · 2022 年起居于香港 · 英语 / 粤语 / 普通话", degree: "生物医学工程理学士", major: "第二专业：人工智能与数据分析", masters: "人工智能理学硕士", caption: "香港 / 加拿大 · 摄影 / 城市生活", skills: ["机器学习", "应用 AI", "数据自动化"] },
    work: { eyebrow: "01 / 工作经历", title: "让技术工作落地于真实的运营场景。", intro: "可展开的经历条目让页面保持从容，同时保留专业自动化、研究软件、科学数据与严谨数据采集的细节。", professional: "专业实践", research: "研究软件", scientific: "科学数据", clinical: "临床研究" },
    projects: { eyebrow: "02 / 项目经历", title: "按能力探索技术项目。", intro: "先按交叉能力筛选，再展开项目查看概览、证据、技术细节与项目图像。", filters: { all: "全部", machineLearning: "机器学习", computerVision: "计算机视觉", llm: "LLM", biosignals: "生物信号", aiSystems: "AI 系统" }, contribution: "个人贡献", methods: "方法", highlights: "项目亮点", filterLabel: "筛选项目经历" },
    academic: { eyebrow: "学术经历", title: "支撑我工作的学术基础。", cue: "滚动查看这段历程", polyu: "香港理工大学", hkust: "香港科技大学", polyuDegree: "生物医学工程理学士", majorLabel: "第二专业", major: "人工智能与数据分析", honours: "一级荣誉", gpa: "GPA 3.67 / 4.30", periodPolyu: "2022年8月 – 2026年6月", periodHkust: "2026年9月 – 预计 2027年", bridge: "", masters: "人工智能理学硕士", undergraduate: "本科阶段亮点", context: "理工大学 · 2022–2026", recognition: "学术认可", deans: "院长嘉许名单", deansPeriod: "2023–24 · 2024–25", research: "第一作者研究", brain: "脑科学研究", prize: "英语组 · 三等奖", parkin: "ParkinCare", award: "最佳工程产品奖", degreeCredential: "查看学位证书", awardCredential: "查看获奖证书", supportingDocument: "补充文件", closeCredential: "关闭证书查看器" },
    reading: { eyebrow: "精选阅读", title: "课程之外，我正在阅读。", intro: "我喜欢通过书籍探索正式课程以外的想法，从经济学与市场到实用的数据技能。", titles: "本书单标题", hover: "悬停后打开卡片", previous: "打开上一本书", next: "打开下一本书", openNote: "打开阅读笔记", noteOpen: "已打开阅读笔记", close: "关闭阅读笔记", examining: "正在查看", archive: "精选卡片展", move: "在卡片之间移动，改变关注重点" },
    beyond: { eyebrow: "工作之外", title: "肖像摄影与视觉故事。", intro: "我围绕人物、氛围与城市生活创作肖像摄影内容。旅行照片则成为另一份视觉日记，记录旅途中的小片段。", creator: "摄影内容创作者", stats: "3.5K+ 粉丝 · 74K+ 点赞与收藏", profile: "查看摄影主页 ↗", notes: "旅行记录", notesSubtitle: "旅途中的视觉片段。", works: "08 件作品", open: "打开作品", click: "点击作品放大", scroll: "横向滚动 →", closing: "不看数据集时，我会留意这些细节。", viewer: "旅行记录查看器", close: "关闭作品查看器", previous: "上一幅作品", next: "下一幅作品" },
    contact: { eyebrow: "保持联系", title: "有项目、问题，或想聊聊吗？", intro: "如果你正在 AI、数据、研究或相关领域做有趣的事，我很乐意听听。", email: "发邮件", phone: "打电话", linkedin: "LinkedIn", jobsdb: "JobsDB", footer: "AI · 数据 · 研究 · 香港", back: "回到顶部 →" },
    labels: { switchTo: "切换至", english: "English", simplified: "简体中文", traditional: "繁体中文", languageSelector: "语言选择", selectedSkills: "精选技术技能" },
  },
  "zh-HK": {
    nav: { work: "工作經驗", projects: "項目經驗", education: "學術經歷", beyond: "工作以外", contact: "聯絡我", open: "開啟導覽選單", close: "關閉導覽選單", phone: "複製電話號碼", email: "複製電郵地址", phoneCopied: "電話已複製", emailCopied: "電郵已複製", linkedin: "LinkedIn", jobsdb: "JobsDB" },
    hero: { greeting: "你好，我是 Genevieve", heading: "AI 工程師、研究員與好奇的創作者。", location: "現居", lede: "我專注於機器學習、生物醫學 AI、金融數據自動化及應用研究，以認真務實的方式解決實際問題。", work: "查看我的作品", email: "聯絡電郵", profile: "加拿大 · 2022 年起居於香港 · 英語 / 廣東話 / 普通話", degree: "生物醫學工程理學士", major: "第二專業：人工智能與數據分析", masters: "人工智能理學碩士", caption: "香港 / 加拿大 · 攝影 / 城市生活", skills: ["機器學習", "應用 AI", "數據自動化"] },
    work: { eyebrow: "01 / 工作經驗", title: "讓技術工作落實於真實的營運場景。", intro: "可展開的經歷條目讓頁面保持從容，同時保留專業自動化、研究軟件、科學數據及嚴謹數據收集的細節。", professional: "專業實踐", research: "研究軟件", scientific: "科學數據", clinical: "臨床研究" },
    projects: { eyebrow: "02 / 項目經驗", title: "按能力探索技術項目。", intro: "先按交叉能力篩選，再展開項目查看概覽、證據、技術細節及項目圖像。", filters: { all: "全部", machineLearning: "機器學習", computerVision: "電腦視覺", llm: "LLM", biosignals: "生物訊號", aiSystems: "AI 系統" }, contribution: "個人貢獻", methods: "方法", highlights: "項目亮點", filterLabel: "篩選項目經驗" },
    academic: { eyebrow: "學術經歷", title: "支撐我工作的學術基礎。", cue: "滾動查看這段歷程", polyu: "香港理工大學", hkust: "香港科技大學", polyuDegree: "生物醫學工程理學士", majorLabel: "第二專業", major: "人工智能與數據分析", honours: "一級榮譽", gpa: "GPA 3.67 / 4.30", periodPolyu: "2022年8月 – 2026年6月", periodHkust: "2026年9月 – 預計 2027年", bridge: "", masters: "人工智能理學碩士", undergraduate: "本科階段亮點", context: "理工大學 · 2022–2026", recognition: "學術認可", deans: "院長嘉許名單", deansPeriod: "2023–24 · 2024–25", research: "第一作者研究", brain: "腦科學研究", prize: "英語組 · 三等獎", parkin: "ParkinCare", award: "最佳工程產品獎", degreeCredential: "查看學位證書", awardCredential: "查看獎項證書", supportingDocument: "補充文件", closeCredential: "關閉證書查看器" },
    reading: { eyebrow: "精選閱讀", title: "課程以外，我正在閱讀。", intro: "我喜歡透過書籍探索正式課程以外的想法，從經濟學與市場到實用的數據技能。", titles: "本書單標題", hover: "懸停後開啟卡片", previous: "開啟上一本書", next: "開啟下一本書", openNote: "開啟閱讀筆記", noteOpen: "已開啟閱讀筆記", close: "關閉閱讀筆記", examining: "正在查看", archive: "精選卡片展", move: "在卡片之間移動，改變關注重點" },
    beyond: { eyebrow: "工作以外", title: "人像攝影與視覺故事。", intro: "我圍繞人物、氣氛與城市生活創作人像攝影內容。旅行照片則成為另一份視覺日記，記錄旅途中的小片段。", creator: "攝影內容創作者", stats: "3.5K+ 粉絲 · 74K+ 讚好及收藏", profile: "查看攝影主頁 ↗", notes: "旅行記錄", notesSubtitle: "旅途中的視覺片段。", works: "08 件作品", open: "開啟作品", click: "點擊作品放大", scroll: "橫向滾動 →", closing: "不看數據集時，我會留意這些細節。", viewer: "旅行記錄查看器", close: "關閉作品查看器", previous: "上一幅作品", next: "下一幅作品" },
    contact: { eyebrow: "保持聯絡", title: "有項目、問題，或想聊聊嗎？", intro: "如果你正在 AI、數據、研究或相關領域做有趣的事，我很樂意聽聽。", email: "發電郵", phone: "打電話", linkedin: "LinkedIn", jobsdb: "JobsDB", footer: "AI · 數據 · 研究 · 香港", back: "返回頂部 →" },
    labels: { switchTo: "切換至", english: "英文", simplified: "簡體中文", traditional: "繁體中文", languageSelector: "語言選擇", selectedSkills: "精選技術技能" },
  },
} as const;

type LocalizedExperience = { period: string; role: string; org: string; supporting?: string; tag: string; bullets: string[] };

const baseWorkContent: Record<Locale, LocalizedExperience[]> = {
  en: [
    { period: "Sep 2026 – Mar 2027", role: "Placement Trainee (Full-time), Risk Management Department", org: "The Hong Kong Mortgage Corporation Limited", supporting: "The Hong Kong Mortgage Corporation Limited · Summer Intern, Risk Management Department · May 2026 – Aug 2026", tag: "Professional practice", bullets: ["Re-engineered legacy Excel/VBA-based portfolio reporting in Python, integrating Project, Deal, Draw Record and Front-end Record data to automate exposure analysis, risk/return calculations, monthly movement tracking and standardised reporting.", "Supported portfolio credit-risk monitoring across exposure, internal ratings, credit-risk status and Stage 1 Expected Credit Loss (ECL), with monthly tracking of rating and risk-status movements.", "Supported annual counterparty credit reviews by comparing internal and external ratings, reviewing key rating drivers, and updating financial and limit-basis information from annual reports and supporting documents.", "Supported asset–liability management (ALM) analysis by comparing asset and liability weighted-average lives under base and adverse scenarios and assessing implications for reinvestment, liquidity and interest-rate risk."] },
    { period: "Jun 2025 – Aug 2025", role: "Biomedical Data Analysis Intern", org: "Hong Kong Society for the Blind", tag: "Scientific data", bullets: ["Developed a Python desktop GUI to automate single-file and batch fNIRS data processing, including configurable preprocessing and HbO/HbR/HbT extraction.", "Performed signal processing and statistical analysis on fNIRS data using band-pass filtering, t-tests and Pearson correlation, with brain-connectivity visualisation."] },
    { period: "Sep 2024 – Aug 2025", role: "AI Biomechanics Student Assistant", org: "The Hong Kong Polytechnic University", tag: "Research software", bullets: ["Developed a computer-vision and time-series deep-learning pipeline using BlazePose and six deep learning architectures to estimate biomechanical outputs from 23 participants and 146 smartphone videos; CNN–LSTM model achieved R² = 0.86 ± 0.08 and supported a first-author WCSST 2025 paper.", "Developed and evaluated CNN-based image classification models to distinguish knee osteoarthritis from non-osteoarthritis in X-ray images, including image cleaning and preprocessing."] },
    { period: "Jul 2024 – Aug 2024", role: "AI Medical Image Annotator", org: "The Hong Kong Polytechnic University", tag: "Dataset quality", bullets: ["Identified target objects in 2D medical images and applied class annotations", "Organised datasets and checked for missing labels, incorrect labels, and annotation consistency", "Prepared higher-quality training data for downstream image-recognition work"] },
    { period: "May 2024 – Jul 2024", role: "Biomechanics Data Science / R&D Intern", org: "CLAIRE Clinical AI Research Limited", tag: "Research software", bullets: ["Processed and analysed EMG data for biomechanical assessment, including signal preparation and interpretation of muscle-activity patterns.", "Used OpenSim with C3D and force-plate data to investigate biomechanical model/data inconsistencies and derive interpretable joint-loading and gait-analysis outputs.", "Developed Python- and MATLAB-based workflows for biomechanical data processing and quantitative analysis across experimental datasets."] },
    { period: "Mar 2023 – Mar 2025", role: "Clinical Data Collection Assistant", org: "The Hong Kong Polytechnic University", tag: "Clinical research", bullets: ["Collected and recorded scoliosis data for research, contributing to a vital database."] },
  ],
  "zh-CN": [
    { period: "2026年9月 – 2027年3月", role: "风险管理部全职培训生", org: "香港按揭证券有限公司", supporting: "香港按揭证券有限公司 · 风险管理部暑期实习生 · 2026年5月 – 2026年8月", tag: "专业实践", bullets: ["使用 Python 重构基于 Excel/VBA 的投资组合报告流程，整合 Project、Deal、Draw Record 和 Front-end Record 数据，实现自动计算、风险敞口分析与月度报告。", "建立 Python PDF 转数据流程，提取现金流记录、核对贷款头寸与利率，并通过重复项和异常检查生成经过验证的 Excel 输出。", "开发董事会文件更新与审阅流程，将内容映射至标准模板，并通过 Microsoft Word Compare 生成修订痕迹输出。", "设计用于金融研究与报告的 Codex Agent Skill，将研究输入转化为结构化分析和可供管理层使用的 PowerPoint 材料，并自动完成格式处理。"] },
    { period: "2025年6月 – 2025年8月", role: "生物医学数据分析实习生", org: "香港盲人辅导会", tag: "科学数据", bullets: ["开发用于 fNIRS 数据分析的交互式 Python 桌面 GUI，支持单文件与批量处理、可配置预处理、HbO/HbR/HbT 提取、统计分析及脑连接可视化。"] },
    { period: "2024年9月 – 2025年8月", role: "人工智能生物力学研究助理", org: "香港理工大学", tag: "研究软件", bullets: ["使用 BlazePose 和六种深度学习架构，基于 23 名参与者与 146 条手机视频，开发计算机视觉与时间序列深度学习流程以估计生物力学输出；CNN–LSTM 模型达到 R² = 0.86 ± 0.08，并支持第一作者 WCSST 2025 论文。", "开发并评估基于 CNN 的二分类器，从 X 光图像中区分膝骨关节炎与非骨关节炎，包含图像清理与预处理。"] },
    { period: "2024年7月 – 2024年8月", role: "AI 医学图像标注员", org: "香港理工大学", tag: "数据集质量", bullets: ["识别二维医学图像中的目标对象并进行类别标注。", "整理数据集，检查缺失、错误及不一致的标签。", "为后续图像识别工作准备更高质量的训练数据。"] },
    { period: "2024年5月 – 2024年7月", role: "生物力学数据科学 / 研发实习生", org: "CLAIRE 临床人工智能研究有限公司", tag: "研究软件", bullets: ["使用 Python、MATLAB 与 OpenSim 建立生物力学数据分析流程，处理 C3D、测力台及 EMG 数据，排查数据与模型不一致，并生成可解释的关节负荷与步态分析结果。"] },
    { period: "2023年3月 – 2025年3月", role: "临床数据采集助理", org: "香港理工大学", tag: "临床研究", bullets: ["采集并记录脊柱侧弯研究数据，为重要数据库建设作出贡献。"] },
  ],
  "zh-HK": [
    { period: "2026年5月 – 2026年8月", role: "風險管理暑期實習生", org: "香港按揭證券有限公司", tag: "專業實踐", bullets: ["使用 Python 重構基於 Excel/VBA 的投資組合報告流程，整合 Project、Deal、Draw Record 及 Front-end Record 數據，實現自動計算、風險敞口分析及月度報告。", "建立 Python PDF 轉數據流程，提取現金流記錄、核對貸款頭寸及利率，並透過重複項及異常檢查生成經驗證的 Excel 輸出。", "開發董事會文件更新及審閱流程，將內容映射至標準範本，並透過 Microsoft Word Compare 生成修訂痕跡輸出。", "設計用於金融研究及報告的 Codex Agent Skill，將研究輸入轉化為結構化分析及供管理層使用的 PowerPoint 材料，並自動完成格式處理。"] },
    { period: "2025年6月 – 2025年8月", role: "生物醫學數據分析實習生", org: "香港盲人輔導會", tag: "科學數據", bullets: ["開發用於 fNIRS 數據分析的互動式 Python 桌面 GUI，支援單一檔案及批次處理、可配置預處理、HbO/HbR/HbT 提取、統計分析及腦連接可視化。"] },
    { period: "2024年9月 – 2025年8月", role: "人工智能生物力學研究助理", org: "香港理工大學", tag: "研究軟件", bullets: ["使用 BlazePose 及六種深度學習架構，基於 23 名參與者及 146 條手機影片，開發電腦視覺與時間序列深度學習流程以估計生物力學輸出；CNN–LSTM 模型達到 R² = 0.86 ± 0.08，並支援第一作者 WCSST 2025 論文。", "開發及評估基於 CNN 的二分類器，從 X 光影像中區分膝關節炎與非膝關節炎，包含影像清理及預處理。"] },
    { period: "2024年7月 – 2024年8月", role: "AI 醫學影像標註員", org: "香港理工大學", tag: "數據集質素", bullets: ["識別二維醫學影像中的目標對象並進行類別標註。", "整理數據集，檢查缺失、錯誤及不一致的標籤。", "為後續影像識別工作準備更高質素的訓練數據。"] },
    { period: "2024年5月 – 2024年7月", role: "生物力學數據科學 / 研發實習生", org: "CLAIRE 臨床人工智能研究有限公司", tag: "研究軟件", bullets: ["使用 Python、MATLAB 及 OpenSim 建立生物力學數據分析流程，處理 C3D、測力台及 EMG 數據，排查數據與模型不一致，並生成可解釋的關節負荷及步態分析結果。"] },
    { period: "2023年3月 – 2025年3月", role: "臨床數據收集助理", org: "香港理工大學", tag: "臨床研究", bullets: ["收集及記錄脊柱側彎研究數據，為重要數據庫建設作出貢獻。"] },
  ],
};

const baseProjectContent: Record<Locale, Record<string, { title: string; summary: string; contribution: string; detail: string; highlights: string[]; award?: string }>> = {
  en: {
    "vgrf-koa-prediction": { title: "Smartphone-based vGRF Estimation & KOA Screening", summary: "An end-to-end research pipeline that combines smartphone video, force-plate data, pose / gait features, model comparison, vGRF estimation, and KOA screening.", contribution: "Built and evaluated the multimodal pipeline from video and force-plate alignment through feature extraction, deep-learning comparison, and final screening analysis.", detail: "vGRF estimation · KOA AUC ≈ 0.70", highlights: ["451 participants", "R² ≈ 0.96 ± 0.01 for vGRF estimation", "KOA screening AUC ≈ 0.70"] },
    medisim: { title: "MediSim — LLM Medical Diagnosis Simulation System", summary: "An LLM-powered virtual-patient simulation for practising consultation, test selection, diagnosis, and review in one guided workflow.", contribution: "Designed and integrated structured cases, patient personas, text / voice consultation, dynamic tests, diagnosis validation, and review records with local Ollama models and API-based LLMs.", detail: "medical diagnosis simulation", highlights: ["Virtual-patient generation", "Consultation dialogue with text / voice support", "Diagnosis and review loop"] },
    "fall-detection-system": { title: "Video-based Fall Detection & Real-time Alerting", summary: "A computer-vision and temporal-modelling pipeline that turns video into pose sequences, fall-state classification, and a real-time alert output.", contribution: "Built the pose-to-alert workflow and compared 1D CNN, RNN, LSTM, and CNN-Transformer model families in a consistent evaluation setup.", detail: "test accuracy", highlights: ["Video input → pose landmarks → temporal motion", "Temporal model comparison", "98.81% test accuracy"] },
    emopet: { title: "EmoPet — EEG Emotion Recognition & Interactive AI Companion", summary: "A biosignal-AI system that connects real-time EEG processing and emotion recognition to an interactive desktop companion.", contribution: "Connected filtering, STFT / wavelet-based preprocessing, CNN-GRU / CNN-LSTM sequence models, negative-emotion detection, desktop-pet responses, and optional local Ollama conversation.", detail: "accuracy · ROC-AUC 0.8314", highlights: ["EEG monitoring and emotion recognition", "78.1% accuracy · ROC-AUC 0.8314", "Local Ollama conversation support"] },
    parkincare: { title: "ParkinCare — AI-based Parkinson’s Screening System", summary: "An integrated Parkinson’s screening prototype that combines interactive tasks, spiral-drawing classification, and connected hardware inputs.", contribution: "Integrated the user flow from RFID login through drawing, grip / reaction-time, and memory tasks to result handling, connecting Unity with RFID, Arduino, and HX711 components.", detail: "classification accuracy", highlights: ["Spiral-drawing classification", "Grip strength, reaction time, and memory tasks", "95.83% classification accuracy"], award: "Best Engineered Product Award" },
    "colon-gland-segmentation": { title: "Colon Gland Segmentation — Histopathology Image Analysis", summary: "A medical-imaging segmentation study that compares U-Net-family architectures on colon-gland histopathology images.", contribution: "Worked through the segmentation pipeline from input images and masks to predicted masks and model evaluation.", detail: "AUC · Dice · pixel accuracy", highlights: ["Histopathology image segmentation", "Input image / ground-truth / predicted-mask comparison", "U-Net · Attention U-Net · Swin U-Net · V-Net"] },
    "aiot-edge-cloud-scheduling": { title: "Adaptive Edge–Cloud AI Scheduling for AIoT", summary: "A systems concept for coordinating AI workloads across edge and cloud environments through scheduling decisions.", contribution: "Defined the systems concept for routing incoming AI tasks through edge / cloud scheduling decisions.", detail: "edge–cloud scheduling", highlights: ["Incoming task handling", "Scheduler decision", "Edge / cloud routing"] },
  },
  "zh-CN": {
    "vgrf-koa-prediction": { title: "基于手机视频的 vGRF 估计与 KOA 筛查", summary: "一套端到端研究流程，结合手机视频、测力台数据、姿态 / 步态特征、模型比较、vGRF 估计与 KOA 筛查。", contribution: "构建并评估从视频与测力台对齐、特征提取、深度学习比较到最终筛查分析的多模态流程。", detail: "vGRF 估计 · KOA AUC ≈ 0.70", highlights: ["451 名参与者", "vGRF 估计 R² ≈ 0.96 ± 0.01", "KOA 筛查 AUC ≈ 0.70"] },
    medisim: { title: "MediSim — LLM 医疗诊断模拟系统", summary: "一个由 LLM 驱动的虚拟患者模拟流程，在同一套引导式体验中练习问诊、测试选择、诊断与复盘。", contribution: "使用本地 Ollama 模型和 API 型 LLM，设计并整合结构化病例、患者角色、文字 / 语音问诊、动态测试、诊断验证与记录复盘。", detail: "医疗诊断模拟", highlights: ["虚拟患者生成", "支持文字 / 语音的问诊对话", "诊断与复盘闭环"] },
    "fall-detection-system": { title: "视频跌倒检测与实时提醒", summary: "一套将视频转换为姿态序列、跌倒状态分类和实时提醒输出的计算机视觉与时间建模流程。", contribution: "建立姿态到提醒的流程，并在一致的评估设置下比较 1D CNN、RNN、LSTM 与 CNN-Transformer 模型。", detail: "测试准确率", highlights: ["视频输入 → 姿态关键点 → 时间运动", "时间模型比较", "98.81% 测试准确率"] },
    emopet: { title: "EmoPet — EEG 情绪识别与交互式 AI 伙伴", summary: "一个将实时 EEG 处理和情绪识别连接到交互式桌面伙伴的生物信号 AI 系统。", contribution: "整合滤波、STFT / 小波预处理、CNN-GRU / CNN-LSTM 序列模型、负面情绪检测、桌面宠物反应及可选的本地 Ollama 对话。", detail: "准确率 · ROC-AUC 0.8314", highlights: ["EEG 监测与情绪识别", "78.1% 准确率 · ROC-AUC 0.8314", "本地 Ollama 对话支持"] },
    parkincare: { title: "ParkinCare — AI 帕金森病筛查系统", summary: "一个结合交互任务、螺旋绘图分类与连接硬件输入的帕金森病筛查原型。", contribution: "整合从 RFID 登录、绘图、握力 / 反应时间与记忆任务到结果处理的用户流程，并连接 Unity、RFID、Arduino 和 HX711。", detail: "分类准确率", highlights: ["螺旋绘图分类", "握力、反应时间与记忆任务", "95.83% 分类准确率"], award: "最佳工程产品奖" },
    "colon-gland-segmentation": { title: "结肠腺体分割 — 组织病理图像分析", summary: "一项比较 U-Net 系列架构在结肠腺体组织病理图像上表现的医学图像分割研究。", contribution: "完成从输入图像和掩膜到预测掩膜与模型评估的分割流程。", detail: "AUC · Dice · 像素准确率", highlights: ["组织病理图像分割", "输入图像 / 真实掩膜 / 预测掩膜比较", "U-Net · Attention U-Net · Swin U-Net · V-Net"] },
    "aiot-edge-cloud-scheduling": { title: "面向 AIoT 的自适应边缘–云 AI 调度", summary: "一个通过调度决策协调边缘与云端 AI 工作负载的系统概念。", contribution: "定义将进入的 AI 任务路由至边缘 / 云端调度决策的系统方案。", detail: "边缘–云调度", highlights: ["进入任务处理", "调度器决策", "边缘 / 云端路由"] },
  },
  "zh-HK": {
    "vgrf-koa-prediction": { title: "基於手機影片的 vGRF 估計及 KOA 篩查", summary: "一套端到端研究流程，結合手機影片、測力台數據、姿態 / 步態特徵、模型比較、vGRF 估計及 KOA 篩查。", contribution: "建立並評估由影片及測力台對齊、特徵提取、深度學習比較至最終篩查分析的多模態流程。", detail: "vGRF 估計 · KOA AUC ≈ 0.70", highlights: ["451 名參與者", "vGRF 估計 R² ≈ 0.96 ± 0.01", "KOA 篩查 AUC ≈ 0.70"] },
    medisim: { title: "MediSim — LLM 醫療診斷模擬系統", summary: "一個由 LLM 驅動的虛擬病人模擬流程，在同一套引導式體驗中練習問診、測試選擇、診斷及覆核。", contribution: "使用本地 Ollama 模型及 API 型 LLM，設計並整合結構化病例、病人角色、文字 / 語音問診、動態測試、診斷驗證及記錄覆核。", detail: "醫療診斷模擬", highlights: ["虛擬病人生成", "支援文字 / 語音的問診對話", "診斷及覆核流程"] },
    "fall-detection-system": { title: "影片跌倒檢測及實時提示", summary: "一套將影片轉換為姿態序列、跌倒狀態分類及實時提示輸出的電腦視覺與時間建模流程。", contribution: "建立姿態到提示的流程，並在一致的評估設定下比較 1D CNN、RNN、LSTM 及 CNN-Transformer 模型。", detail: "測試準確率", highlights: ["影片輸入 → 姿態關鍵點 → 時間運動", "時間模型比較", "98.81% 測試準確率"] },
    emopet: { title: "EmoPet — EEG 情緒識別及互動式 AI 夥伴", summary: "一個將實時 EEG 處理及情緒識別連接至互動式桌面夥伴的生物訊號 AI 系統。", contribution: "整合濾波、STFT / 小波預處理、CNN-GRU / CNN-LSTM 序列模型、負面情緒檢測、桌面寵物反應及可選的本地 Ollama 對話。", detail: "準確率 · ROC-AUC 0.8314", highlights: ["EEG 監測及情緒識別", "78.1% 準確率 · ROC-AUC 0.8314", "本地 Ollama 對話支援"] },
    parkincare: { title: "ParkinCare — AI 柏金遜症篩查系統", summary: "一個結合互動任務、螺旋繪圖分類及連接硬件輸入的柏金遜症篩查原型。", contribution: "整合由 RFID 登入、繪圖、握力 / 反應時間及記憶任務至結果處理的用戶流程，並連接 Unity、RFID、Arduino 及 HX711。", detail: "分類準確率", highlights: ["螺旋繪圖分類", "握力、反應時間及記憶任務", "95.83% 分類準確率"], award: "最佳工程產品獎" },
    "colon-gland-segmentation": { title: "結腸腺體分割 — 組織病理影像分析", summary: "一項比較 U-Net 系列架構於結腸腺體組織病理影像表現的醫學影像分割研究。", contribution: "完成由輸入影像及掩膜至預測掩膜與模型評估的分割流程。", detail: "AUC · Dice · 像素準確率", highlights: ["組織病理影像分割", "輸入影像 / 真實掩膜 / 預測掩膜比較", "U-Net · Attention U-Net · Swin U-Net · V-Net"] },
    "aiot-edge-cloud-scheduling": { title: "面向 AIoT 的自適應邊緣–雲端 AI 調度", summary: "一個透過調度決策協調邊緣與雲端 AI 工作負載的系統概念。", contribution: "定義將進入的 AI 任務路由至邊緣 / 雲端調度決策的系統方案。", detail: "邊緣–雲端調度", highlights: ["進入任務處理", "調度器決策", "邊緣 / 雲端路由"] },
  },
};

const baseReadingContent: Record<Locale, Array<{ tagline: string; note: string; topics: string[] }>> = {
  en: [{ tagline: "A clearer map of growth, policy, and inflation.", note: "I’m reading this to build a clearer understanding of inflation, growth, policy, and how the broader economy works.", topics: ["Economics", "Macroeconomics", "Markets", "Policy"] }, { tagline: "A foundation for incentives, markets, and decisions.", note: "I’m reading this to strengthen my foundation in incentives, market behavior, and the logic behind economic decisions.", topics: ["Economics", "Microeconomics", "Incentives", "Market Behavior"] }, { tagline: "A practical refresher for everyday querying.", note: "I use this as a practical refresher for database basics and day-to-day querying skills.", topics: ["SQL", "Databases", "Data Skills"] }],
  "zh-CN": [{ tagline: "更清晰地理解增长、政策与通胀。", note: "我通过这本书建立对通胀、增长、政策及整体经济运行方式的更清晰理解。", topics: ["经济学", "宏观经济学", "市场", "政策"] }, { tagline: "理解激励、市场与决策的基础。", note: "我阅读这本书来巩固对激励机制、市场行为和经济决策逻辑的理解。", topics: ["经济学", "微观经济学", "激励", "市场行为"] }, { tagline: "日常查询的实用复习。", note: "我把它当作数据库基础和日常查询技能的实用复习材料。", topics: ["SQL", "数据库", "数据技能"] }],
  "zh-HK": [{ tagline: "更清晰地理解增長、政策與通脹。", note: "我透過這本書建立對通脹、增長、政策及整體經濟運作方式的更清晰理解。", topics: ["經濟學", "宏觀經濟學", "市場", "政策"] }, { tagline: "理解誘因、市場與決策的基礎。", note: "我閱讀這本書來鞏固對誘因、市場行為及經濟決策邏輯的理解。", topics: ["經濟學", "微觀經濟學", "誘因", "市場行為"] }, { tagline: "日常查詢的實用複習。", note: "我把它當作數據庫基礎及日常查詢技能的實用複習材料。", topics: ["SQL", "數據庫", "數據技能"] }],
};

const basePhotographyContent: Record<Locale, Array<{ title: string; season: string }>> = {
  en: [{ title: "Under Golden Eaves", season: "Autumn · Beijing" }, { title: "Between Blue Ridges", season: "Mountain light · open air" }, { title: "A Window of Gold", season: "Autumn · skyward" }, { title: "A Field of Gold", season: "Summer · gardens" }, { title: "Green Slopes, Quiet Pines", season: "Green slopes · quiet pines" }, { title: "Winter Light, Bare Branches", season: "Winter light · bare branches" }, { title: "Petals Along the Line", season: "Spring petals · Beijing" }, { title: "Where Water Meets Snow", season: "Snow line · open water" }],
  "zh-CN": [{ title: "金色屋檐下", season: "秋日 · 北京" }, { title: "蓝色山脊之间", season: "山间光线 · 旷野" }, { title: "一扇金色的窗", season: "秋日 · 仰望" }, { title: "一片金色田野", season: "夏日 · 花园" }, { title: "青坡与静默的松树", season: "青坡 · 静松" }, { title: "冬光与裸枝", season: "冬光 · 裸枝" }, { title: "沿线的花瓣", season: "春日花瓣 · 北京" }, { title: "水与雪相遇的地方", season: "雪线 · 开阔水面" }],
  "zh-HK": [{ title: "金色屋簷下", season: "秋日 · 北京" }, { title: "藍色山脊之間", season: "山間光線 · 曠野" }, { title: "一扇金色的窗", season: "秋日 · 仰望" }, { title: "一片金色田野", season: "夏日 · 花園" }, { title: "青坡與靜默的松樹", season: "青坡 · 靜松" }, { title: "冬光與裸枝", season: "冬光 · 裸枝" }, { title: "沿線的花瓣", season: "春日花瓣 · 北京" }, { title: "水與雪相遇的地方", season: "雪線 · 開闊水面" }],
};


// Native Chinese editorial pass: facts, metrics, dates and technical names remain unchanged.
const zhCNUi = {
  nav: { work: "工作经历", projects: "项目", education: "教育背景", beyond: "工作之外", contact: "联系我", open: "打开导航菜单", close: "关闭导航菜单", phone: "复制电话号码", email: "复制邮箱地址", phoneCopied: "电话号码已复制", emailCopied: "邮箱地址已复制", linkedin: "LinkedIn", jobsdb: "JobsDB" },
  hero: { greeting: "你好，我是 Genevieve", heading: "AI 工程师、研究者，也喜欢把想法真正做出来。", location: "现居香港", lede: "我主要在金融风险、医疗健康和应用研究中做 AI 与数据系统，喜欢把复杂问题做成真正可用的工具。", work: "查看项目", email: "邮件联系", profile: "香港 · 英语 / 粤语 / 普通话", degree: "生物医学工程理学士", major: "第二专业：人工智能与数据分析", masters: "人工智能理学硕士", caption: "香港 / 加拿大 · 摄影 / 城市生活", skills: ["机器学习", "应用 AI", "数据自动化"] },
  work: { eyebrow: "01 / 工作经历", title: "让技术真正解决现实问题。", intro: "这里记录了我在金融风险、自动化、AI 研究、科研数据和临床场景中的实际工作。", professional: "金融风险", research: "机器学习研究", scientific: "生物医学数据", clinical: "临床研究" },
  projects: { eyebrow: "02 / 项目", title: "从真实问题出发的项目。", intro: "按能力浏览项目，打开条目查看它解决什么问题、如何实现，以及我负责的部分。", filters: { all: "全部", machineLearning: "机器学习", computerVision: "计算机视觉", llm: "LLM", biosignals: "生物信号", aiSystems: "AI 系统" }, contribution: "我负责的部分", methods: "方法与工具", highlights: "项目亮点", filterLabel: "筛选项目" },
  academic: { eyebrow: "学术经历", title: "从生物医学工程走向人工智能。", cue: "滚动查看这段学习历程", polyu: "香港理工大学", hkust: "香港科技大学", polyuDegree: "生物医学工程理学士", majorLabel: "第二专业", major: "人工智能与数据分析", honours: "一级荣誉", gpa: "GPA 3.67 / 4.30", periodPolyu: "2022年8月 – 2026年6月", periodHkust: "2026年9月 – 预计 2027年", bridge: "", masters: "人工智能理学硕士", undergraduate: "本科阶段亮点", context: "理工大学 · 2022–2026", recognition: "学术荣誉", deans: "院长嘉许名单", deansPeriod: "2023–24 · 2024–25", research: "第一作者研究", brain: "脑科学研究", prize: "英语组 · 三等奖", parkin: "ParkinCare", award: "最佳工程产品奖", degreeCredential: "查看学位证书", awardCredential: "查看获奖证书", supportingDocument: "证书与相关文件", closeCredential: "关闭证书预览" },
  reading: { eyebrow: "阅读与学习", title: "课程之外，我也在探索新的想法与技能。", intro: "这里记录我在课程和项目之外主动学习的主题。", titles: "书单中的书", hover: "悬停后打开卡片", previous: "打开上一本书", next: "打开下一本书", openNote: "阅读笔记", noteOpen: "阅读笔记已打开", close: "关闭阅读笔记", examining: "正在查看", archive: "精选书卡", move: "在卡片之间移动，看看关注点如何变化" },
  beyond: { eyebrow: "工作之外", title: "人像摄影与视觉记录。", intro: "我拍人，也拍城市和日常。旅行照片则像一份视觉日记，留下路上的片段。", creator: "摄影内容创作者", stats: "3.5K+ 粉丝 · 74K+ 赞好及收藏", profile: "查看摄影主页 ↗", notes: "旅行记录", notesSubtitle: "路上的一些片段。", works: "08 件作品", open: "打开作品", click: "点击作品放大", scroll: "横向滚动 →", closing: "不看数据的时候，我也会记录一些眼前的东西。", viewer: "旅行记录查看器", close: "关闭作品查看器", previous: "上一幅作品", next: "下一幅作品" },
  contact: { eyebrow: "保持联系", title: "有项目想聊，或者只是想交流一下？", intro: "如果你也在做 AI、数据、研究或其他有意思的事情，欢迎来聊聊。", email: "邮件联系", phone: "电话联系", linkedin: "LinkedIn", jobsdb: "JobsDB", footer: "AI · 数据 · 研究 · 香港", back: "回到顶部 →" },
  labels: { switchTo: "切换至", english: "英文", simplified: "简体中文", traditional: "繁体中文", languageSelector: "语言选择", selectedSkills: "精选技术技能" },
} as const;

const zhHKUi = {
  nav: { work: "工作經歷", projects: "項目", education: "教育背景", beyond: "工作以外", contact: "聯絡我", open: "開啟導覽選單", close: "關閉導覽選單", phone: "複製電話號碼", email: "複製電郵地址", phoneCopied: "電話號碼已複製", emailCopied: "電郵地址已複製", linkedin: "LinkedIn", jobsdb: "JobsDB" },
  hero: { greeting: "你好，我是 Genevieve", heading: "AI 工程師、研究者，也喜歡把想法真正做出來。", location: "現居香港", lede: "我主要在金融風險、醫療健康及應用研究中做 AI 與資料系統，喜歡把複雜問題做成真正可用的工具。", work: "查看項目", email: "電郵聯絡", profile: "香港 · 英語 / 廣東話 / 普通話", degree: "生物醫學工程理學士", major: "第二專業：人工智能與數據分析", masters: "人工智能理學碩士", caption: "香港 / 加拿大 · 攝影 / 城市生活", skills: ["機器學習", "應用 AI", "數據自動化"] },
  work: { eyebrow: "01 / 工作經歷", title: "讓技術真正解決現實問題。", intro: "這裡記錄了我在金融風險、自動化、AI 研究、科研資料及臨床場景中的實際工作。", professional: "金融風險", research: "機器學習研究", scientific: "生物醫學資料", clinical: "臨床研究" },
  projects: { eyebrow: "02 / 項目", title: "由真實問題出發的項目。", intro: "按能力瀏覽項目，打開條目查看它解決甚麼問題、如何實現，以及我負責的部分。", filters: { all: "全部", machineLearning: "機器學習", computerVision: "電腦視覺", llm: "LLM", biosignals: "生物訊號", aiSystems: "AI 系統" }, contribution: "我負責的部分", methods: "方法與工具", highlights: "項目亮點", filterLabel: "篩選項目" },
  academic: { eyebrow: "學術經歷", title: "從生物醫學工程走向人工智能。", cue: "滾動查看這段學習歷程", polyu: "香港理工大學", hkust: "香港科技大學", polyuDegree: "生物醫學工程理學士", majorLabel: "第二專業", major: "人工智能與數據分析", honours: "一級榮譽", gpa: "GPA 3.67 / 4.30", periodPolyu: "2022年8月 – 2026年6月", periodHkust: "2026年9月 – 預計 2027年", bridge: "", masters: "人工智能理學碩士", undergraduate: "本科階段亮點", context: "理工大學 · 2022–2026", recognition: "學術榮譽", deans: "院長嘉許名單", deansPeriod: "2023–24 · 2024–25", research: "第一作者研究", brain: "腦科學研究", prize: "英語組 · 三等獎", parkin: "ParkinCare", award: "最佳工程產品獎", degreeCredential: "查看學位證書", awardCredential: "查看獎項證書", supportingDocument: "證書及相關文件", closeCredential: "關閉證書預覽" },
  reading: { eyebrow: "閱讀與學習", title: "課堂以外，我也在探索新的想法與技能。", intro: "這裡記錄我在課程及項目以外主動學習的主題。", titles: "書單中的書", hover: "懸停後開啟卡片", previous: "開啟上一本書", next: "開啟下一本書", openNote: "閱讀筆記", noteOpen: "閱讀筆記已開啟", close: "關閉閱讀筆記", examining: "正在查看", archive: "精選書卡", move: "在卡片之間移動，看看關注點如何變化" },
  beyond: { eyebrow: "工作以外", title: "人像攝影與視覺記錄。", intro: "我拍人，也拍城市和日常。旅行照片則像一份視覺日記，留下路上的片段。", creator: "攝影內容創作者", stats: "3.5K+ 粉絲 · 74K+ 讚好及收藏", profile: "查看攝影主頁 ↗", notes: "旅行記錄", notesSubtitle: "路上的一些片段。", works: "08 件作品", open: "開啟作品", click: "點擊作品放大", scroll: "橫向滾動 →", closing: "不看資料的時候，我也會記錄一些眼前的東西。", viewer: "旅行記錄查看器", close: "關閉作品查看器", previous: "上一幅作品", next: "下一幅作品" },
  contact: { eyebrow: "保持聯絡", title: "有項目想聊，或者只是想交流一下？", intro: "如果你也在做 AI、資料、研究或其他有意思的事情，歡迎找我聊聊。", email: "電郵聯絡", phone: "電話聯絡", linkedin: "LinkedIn", jobsdb: "JobsDB", footer: "AI · 資料 · 研究 · 香港", back: "返回頂部 →" },
  labels: { switchTo: "切換至", english: "英文", simplified: "簡體中文", traditional: "繁體中文", languageSelector: "語言選擇", selectedSkills: "精選技術技能" },
} as const;

const localizedUi = {
  ...naturalUi,
  "zh-CN": {
    ...naturalUi["zh-CN"],
    projects: { ...naturalUi["zh-CN"].projects, filters: { ...naturalUi["zh-CN"].projects.filters, llmApplications: "LLM 应用", dataAnalytics: "数据分析", biomedicalEngineering: "生物医学工程" }, contribution: "我的工作", methods: "方法与工具" },
    hero: { ...naturalUi["zh-CN"].hero, major: "第二专业：人工智能与数据分析" },
    academic: { ...naturalUi["zh-CN"].academic, majorLabel: "第二专业", bridge: "" },
  },
  "zh-HK": {
    ...naturalUi["zh-HK"],
    projects: { ...naturalUi["zh-HK"].projects, filters: { ...naturalUi["zh-HK"].projects.filters, llmApplications: "LLM 應用", dataAnalytics: "數據分析", biomedicalEngineering: "生物醫學工程" }, contribution: "我的工作", methods: "方法與工具" },
    hero: { ...naturalUi["zh-HK"].hero, major: "第二專業：人工智能與數據分析" },
    academic: { ...naturalUi["zh-HK"].academic, majorLabel: "第二專業", bridge: "" },
  },
} as const;

const refinedEnglishUi = {
  ...baseUi.en,
  hero: { ...baseUi.en.hero, lede: "I build practical AI and data systems across financial risk, healthcare and applied research.", profile: "Hong Kong · English / Cantonese / Mandarin" },
  work: { ...baseUi.en.work, title: "Where technical work meets real-world problems.", intro: "A closer look at my work across financial risk, automation, AI research, scientific data and clinical settings." },
  projects: { ...baseUi.en.projects, filters: { all: "ALL", machineLearning: "MACHINE LEARNING", computerVision: "COMPUTER VISION", llmApplications: "LLM APPLICATIONS", aiSystems: "AI SYSTEMS" } },
  reading: { ...baseUi.en.reading, eyebrow: "READING & LEARNING", title: "Ideas and skills I’m currently exploring beyond the classroom.", intro: "A small reading list for self-directed learning, alongside the work shown above." },
  contact: { ...baseUi.en.contact, phone: "Call me", jobsdb: "JobsDB" },
};
const refinedLocalizedUi = {
  "zh-CN": { ...localizedUi["zh-CN"], reading: { ...localizedUi["zh-CN"].reading, eyebrow: "阅读与学习", title: "我正在课外探索的想法与技能。", intro: "这里记录一些正在自学的主题，作为正式课程和实际项目之外的学习轨迹。" } },
  "zh-HK": { ...localizedUi["zh-HK"], reading: { ...localizedUi["zh-HK"].reading, eyebrow: "閱讀與學習", title: "課堂以外，我正在探索的想法與技能。", intro: "這裡記錄一些正在自學的主題，作為正式課程和實際項目以外的學習軌跡。" } },
} as const;
export const ui = { en: refinedEnglishUi, ...chineseUi } as const;
const workTags = ["FINANCIAL RISK", "BIOMEDICAL DATA", "ML RESEARCH", "DATASET QUALITY", "BIOMECHANICS", "CLINICAL RESEARCH"] as const;
const localizeWork = (locale: "zh-CN" | "zh-HK") => naturalWorkContent[locale].map((item, index) => {
  const override = (workCopyOverrides[locale] as unknown as Record<string, { bullets?: readonly string[] }>)[item.period];
  return { ...item, tag: workTags[index], bullets: [...(override?.bullets ?? item.bullets)] };
});

const mergeProjectCopy = (locale: Locale, base: Record<string, ProjectNarrative>) => Object.fromEntries(
  Object.entries(base).map(([slug, project]) => [slug, { ...project, ...(projectNarratives[locale][slug] ?? {}), ...(projectCaseStudies[locale][slug] ?? {}) }]),
) as Record<string, ProjectNarrative>;

export const workContent = { en: baseWorkContent.en.map((item, index) => ({ ...item, tag: workTags[index] })), ...chineseWorkContent } as const;
export const projectContent: Record<Locale, Record<string, ProjectNarrative>> = {
  en: { ...mergeProjectCopy("en", baseProjectContent.en), ...agentProjectContent.en },
  "zh-CN": { ...chineseProjectContent["zh-CN"], ...agentProjectContent["zh-CN"] },
  "zh-HK": { ...chineseProjectContent["zh-HK"], ...agentProjectContent["zh-HK"] },
};
export const readingContent = { en: baseReadingContent.en, ...chineseReadingContent } as const;
export const photographyContent = { en: basePhotographyContent.en, ...chinesePhotographyContent } as const;
