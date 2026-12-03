import { projectContent, type Locale } from "@/data/i18n";
import type { ProjectResult } from "@/data/project-narratives";

/**
 * Single entry point for the Projects section.
 * Presentation (grouping, short names, validation notes) lives here; titles, overviews,
 * contributions, methods and links are read from projectContent, for the index and the detail pages alike.
 */
type Text = Record<Locale, string>;
type Detail = { heading: Text; body: Text };
export type Project = {
  slug: string;
  icon: string;
  name: Text;
  description: Text;
  figure?: { src: string; width: number; height: number };
  /** Optional demo recording. Files live in public/project-media/{slug}/. */
  video?: { src: string; width: number; height: number; description: Text; poster?: string };
  team?: Text;
  results?: { value: Text; label: Text }[];
  validation?: Text;
  engineering?: Text;
  /** Extra method or experiment notes that the figure does not show. */
  details?: Detail[];
  /** Show the process steps only when there is no figure to explain the workflow. */
  showProcess?: boolean;
};

const t = (en: string, cn: string, hk: string): Text => ({ en, "zh-CN": cn, "zh-HK": hk });
const same = (value: string): Text => t(value, value, value);
const icon = (name: string) => `/icons/portfolio/project-${name}.png`;
const figure = (slug: string, file: string, width: number, height: number) => ({ src: `/project-media/${slug}/${file}`, width, height });
const video = (slug: string, file: `${string}.mp4`, width: number, height: number, description: Text, poster?: string) => ({ src: `/project-media/${slug}/${file}`, width, height, description, poster: poster && `/project-media/${slug}/${poster}` });

export const projects: Project[] = [
  {
    slug: "financial-research-to-report", icon: icon("research-report"), name: same("FinSight"),
    description: t("Financial research and automated presentation generation", "金融研究与演示文稿自动生成", "金融研究與簡報自動生成"),
    figure: figure("financial-research-to-report", "cover.webp", 1842, 854),
    results: [{ value: t("5 decks", "5 份演示文稿", "5 份簡報"), label: t("Produced using the prototype", "使用原型制作", "使用原型製作") }],
    validation: t("The export check stops a final deck when its text or charts disagree with the recorded data. The prototype has not yet been accepted on a complete real task, and time savings have not been measured.", "当文字或图表与已记录的数据不一致时，导出检查会阻止生成最终文稿。原型尚未在完整的真实任务中通过验收，也未测量节省的时间。", "當文字或圖表與已記錄的數據不一致時，匯出檢查會阻止生成最終簡報。原型尚未在完整的真實任務中通過驗收，亦未量度節省的時間。"),
    engineering: t("455 engineering tests passed (code checks, not research accuracy).", "455 项工程测试通过（检查代码，不代表研究准确率）。", "455 項工程測試通過（檢查程式碼，不代表研究準確率）。"),
  },
  {
    slug: "mas-executive-briefings", icon: icon("briefings"), name: same("ChipScope"),
    description: t("US–China AI and semiconductor intelligence", "中美 AI 与半导体动态分析", "中美 AI 與半導體動態分析"),
    figure: figure("mas-executive-briefings", "cover.webp", 1842, 854),
    team: t("Two-person project. My teammate built the web app on the open-source Kanna project.", "两人项目。网页应用由队友基于开源项目 Kanna 开发。", "兩人項目。網頁應用由隊友基於開源項目 Kanna 開發。"),
    results: [{ value: t("Sample briefing", "简报示例", "簡報示例"), label: t("26 November 2026 edition, available above", "2026 年 11 月 26 日版，可在上方查看", "2026 年 11 月 26 日版，可在上方查看") }],
    validation: t("Every briefing is prepared for human review. The sample uses public information only.", "每份简报都供人审核。示例只使用公开信息。", "每份簡報都供人審核。示例只使用公開資料。"),
    engineering: t("18 merged pull requests by me; 2,495 project tests passed in October 2026.", "我有 18 个合并请求已合并；项目在 2026 年 10 月通过 2,495 项测试。", "我有 18 個合併請求已合併；項目於 2026 年 10 月通過 2,495 項測試。"),
  },
  {
    slug: "evolutionary-agent-lab", icon: icon("agent-lab"), name: same("AgentFlow"),
    description: t("Collaborative AI task planning and execution", "AI 协作任务规划与执行", "AI 協作任務規劃與執行"),
    figure: figure("evolutionary-agent-lab", "cover.webp", 1838, 856),
    team: t("Four-person course project. The results below belong to the team.", "四人课程项目。以下结果属于团队。", "四人課程項目。以下結果屬於團隊。"),
    results: [{ value: same("61 / 61 · 58 / 58"), label: t("Independent final checks on two team-written programming tasks", "两项团队自拟编程任务的独立最终检查", "兩項團隊自擬編程任務的獨立最終檢查") }],
    validation: t("In a small matched text test, one agent and the agent team each completed 4 of 4 tasks, using 12 and 35 model requests. This does not show that a team is better.", "在一项小型对照文字测试中，单个智能体和智能体团队都完成了 4 项任务，分别使用 12 次和 35 次模型请求。这不能说明团队更好。", "在一項小型對照文字測試中，單個智能體和智能體團隊都完成了 4 項任務，分別使用 12 次和 35 次模型請求。這不能說明團隊更好。"),
    engineering: t("16 merged pull requests by me; 972 of 972 team engineering checks passed.", "我有 16 个合并请求已合并；团队 972 项工程检查全部通过。", "我有 16 個合併請求已合併；團隊 972 項工程檢查全部通過。"),
  },
  {
    slug: "arin5203-agent-intervention", icon: icon("agent-safety"), name: same("ProofGuard"),
    description: t("Memory verification for safer AI agent actions", "让 AI 智能体更安全行动的记忆验证", "讓 AI 智能體更安全行動的記憶驗證"),
    figure: figure("arin5203-agent-intervention", "cover.webp", 1838, 856),
    team: t("Three-person course project. The results below belong to the team.", "三人课程项目。以下结果属于团队。", "三人課程項目。以下結果屬於團隊。"),
    results: [
      { value: t("11 → 30 of 33", "33 例中 11 → 30", "33 例中 11 → 30"), label: t("Correct decisions from a summary, before and after source lookup and proof checks", "使用摘要时，加入来源查找与证据检查前后的正确决定", "使用摘要時，加入來源查找與證據檢查前後的正確決定") },
      { value: same("18 → 3"), label: t("Harmful actions in the same comparison", "同一比较中的有害操作", "同一比較中的有害操作") },
    ],
    details: [{ heading: t("Experiment setup", "实验设置", "實驗設定"), body: t("Twenty synthetic case families gave 60 matched contexts. Nine families were used for development and eleven were held out. Six compressed-memory strategies shared a 384-token budget. The three remaining harmful actions came from holds removed before compression.", "20 组模拟案例形成 60 个配对情境：9 组用于开发，11 组预留测试。六种压缩记忆策略共用 384 个 token 的预算。剩余 3 次有害操作，是因为暂停指令在压缩前已被移除。", "20 組模擬案例形成 60 個配對情境：9 組用於開發，11 組預留測試。六種壓縮記憶策略共用 384 個 token 的預算。剩餘 3 次有害操作，是因為暫停指令在壓縮前已被移除。") }],
  },
  {
    slug: "medisim", icon: icon("medisim"), name: same("MediSim"),
    description: t("Virtual patients for medical training", "用于医学训练的虚拟患者", "用於醫學訓練的虛擬病人"),
    figure: figure("medisim", "cover.jpg", 1902, 711),
    results: [{ value: t("Working simulation", "可运行的模拟系统", "可運行的模擬系統"), label: t("From consultation and tests to diagnosis and review", "从问诊、检查到诊断与复盘", "由問診、檢查到診斷與檢討") }],
    validation: t("An educational prototype, not a clinical tool.", "这是教学原型，不是临床工具。", "這是教學原型，並非臨床工具。"),
  },
  {
    slug: "vgrf-koa-prediction", icon: icon("vgrf-koa"), name: same("GaitGEN"),
    description: t("Smartphone gait analysis and knee osteoarthritis screening", "手机步态分析与膝骨关节炎筛查", "手機步態分析與膝骨關節炎篩查"),
    figure: figure("vgrf-koa-prediction", "cover.png", 1563, 726),
    results: [
      { value: same("R² ≈ 0.96 ± 0.01"), label: t("vGRF estimation", "vGRF 估计", "vGRF 估計") },
      { value: same("AUC ≈ 0.70"), label: t("KOA screening", "KOA 筛查", "KOA 篩查") },
      { value: t("451 participants", "451 名参与者", "451 名參與者"), label: t("Paired smartphone video and force-plate dataset", "手机视频与测力台配对数据集", "手機影片與測力台配對數據集") },
    ],
    validation: t("Research evidence, not a clinically deployed system.", "这是研究结果，不是已投入临床使用的系统。", "這是研究結果，並非已投入臨床使用的系統。"),
    details: [{ heading: t("Method notes", "方法说明", "方法說明"), body: t("No force plate is needed when the trained model is used. KOA screening combines features from the estimated vGRF curve with age, sex and BMI.", "训练后的模型在使用时不需要测力台。KOA 筛查把估计的 vGRF 曲线特征与年龄、性别和 BMI 结合。", "訓練後的模型在使用時毋須測力台。KOA 篩查把估計的 vGRF 曲線特徵與年齡、性別和 BMI 結合。") }],
  },
  {
    slug: "parkincare", icon: icon("parkin-care"), name: same("ParkinCare"),
    description: t("AI-assisted Parkinson’s disease screening", "AI 辅助帕金森病筛查", "AI 輔助柏金遜症篩查"),
    figure: figure("parkincare", "cover.png", 1356, 471),
    video: video("parkincare", "demo.mp4", 1440, 822, t("The ParkinCare prototype in use, from RFID card login to spiral drawing, grip and memory tasks. The on-screen text is in Chinese.", "ParkinCare 原型的使用过程：RFID 卡登录、螺旋绘图、握力与记忆任务。画面文字为中文。", "ParkinCare 原型的使用過程：RFID 卡登入、螺旋繪圖、握力與記憶任務。畫面文字為中文。"), "poster.jpg"),
  },
  {
    slug: "emopet", icon: icon("emopet"), name: same("EmoPet"),
    description: t("EEG emotion recognition and interactive AI companion", "EEG 情绪识别与互动 AI 伙伴", "EEG 情緒識別與互動 AI 夥伴"),
    figure: figure("emopet", "cover.jpg", 1758, 906),
    results: [
      { value: same("78.1%"), label: t("EEG emotion-recognition accuracy", "EEG 情绪识别准确率", "EEG 情緒識別準確率") },
      { value: same("0.8314"), label: same("ROC-AUC") },
    ],
  },
  {
    slug: "colon-gland-segmentation", icon: icon("colon-gland"), name: t("Gland Segmentation", "腺体分割", "腺體分割"),
    description: t("Medical image segmentation using deep learning", "使用深度学习的医学图像分割", "使用深度學習的醫學影像分割"),
    figure: figure("colon-gland-segmentation", "cover.png", 1437, 423),
    results: [{ value: same("> 0.90"), label: t("AUC · Dice · pixel accuracy", "AUC · Dice · 像素准确率", "AUC · Dice · 像素準確率") }],
  },
  {
    slug: "fall-detection-system", icon: icon("fall-detection"), name: t("Fall Detection", "跌倒检测", "跌倒偵測"),
    description: t("Video-based fall detection and real-time alerts", "基于视频的跌倒检测与实时提醒", "基於影片的跌倒偵測與即時提示"),
    figure: figure("fall-detection-system", "cover.png", 1803, 441),
    validation: t("The result supports a prototype, not a deployed safety product.", "该结果支持原型，不代表已投入使用的安全产品。", "該結果支持原型，不代表已投入使用的安全產品。"),
  },
  {
    slug: "aiot-edge-cloud-scheduling", icon: icon("aiot-scheduling"), name: t("Edge–Cloud Scheduling", "边缘—云端调度", "邊緣—雲端調度"),
    description: t("Adaptive AIoT workload scheduling concept", "自适应 AIoT 任务调度概念", "自適應 AIoT 任務調度概念"),
    validation: t("A design concept. No experimental results are reported.", "这是设计概念，没有实验结果。", "這是設計概念，沒有實驗結果。"),
    showProcess: true,
  },
];

const groupSlugs: { id: string; heading: Text; slugs: string[] }[] = [
  { id: "agents", heading: t("AI Agents & Applications", "AI 智能体与应用", "AI 智能體與應用"), slugs: ["financial-research-to-report", "mas-executive-briefings", "evolutionary-agent-lab", "arin5203-agent-intervention", "medisim"] },
  { id: "biomedical", heading: t("Biomedical AI & Machine Learning", "生物医学 AI 与机器学习", "生物醫學 AI 與機器學習"), slugs: ["vgrf-koa-prediction", "parkincare", "emopet", "colon-gland-segmentation"] },
  { id: "systems", heading: t("Intelligent Systems", "智能系统", "智能系統"), slugs: ["fall-detection-system", "aiot-edge-cloud-scheduling"] },
];

export const projectGroups = groupSlugs.map(group => ({ ...group, projects: group.slugs.map(slug => projects.find(project => project.slug === slug)!) }));

export function getProject(slug: string, locale: Locale) {
  const project = projects.find(item => item.slug === slug);
  if (!project) return null;
  const content = projectContent[locale][slug];
  const results: ProjectResult[] = project.results?.map(item => ({ value: item.value[locale], label: item.label[locale] })) ?? content.results ?? [];
  return { project, content, results };
}

export const projectLabels: Record<Locale, Record<"heading" | "back" | "contribution" | "results" | "engineering" | "technologies" | "details" | "demo" | "fullSize" | "report" | "paper", string>> = {
  en: { heading: "Projects", back: "Back to Projects", contribution: "My Contribution", results: "Results & Validation", engineering: "Engineering record", technologies: "Technologies", details: "Technical Details", demo: "Project Demo", fullSize: "View full-size figure", report: "Sample report", paper: "Research paper" },
  "zh-CN": { heading: "项目", back: "返回项目", contribution: "我的工作", results: "结果与验证", engineering: "工程记录", technologies: "技术与方法", details: "技术细节", demo: "项目演示", fullSize: "查看原图", report: "报告示例", paper: "研究论文" },
  "zh-HK": { heading: "項目", back: "返回項目", contribution: "我的工作", results: "結果與驗證", engineering: "工程記錄", technologies: "技術與方法", details: "技術細節", demo: "項目演示", fullSize: "查看原圖", report: "報告示例", paper: "研究論文" },
};
