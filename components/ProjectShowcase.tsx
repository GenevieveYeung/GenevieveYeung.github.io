"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Clock, FileCheck2, FileText, HeartPulse, History, Link2, Newspaper, SearchCheck, Smartphone, Waves, X, type LucideIcon } from "lucide-react";
import type { Locale } from "@/data/i18n";
import type { Project } from "@/data/projects";

/** Longer, designed page bodies for three projects. The page frame (navigation, back links) stays in ProjectCaseStudy. */
type L = (en: string, cn: string, hk: string) => string;
type BodyProps = { l: L; project: Project; locale: Locale; links: { href: string; label: string }[] };
type Img = { src: string; width: number; height: number; alt: string };

const media = (slug: string, file: string) => `/project-media/${slug}/${file}`;

function Section({ id, kicker, title, intro, children }: { id?: string; kicker: string; title: string; intro?: string; children: ReactNode }) {
  return <section className="show-section" id={id}><p className="show-kicker">{kicker}</p><h2>{title}</h2>{intro && <p className="show-intro">{intro}</p>}{children}</section>;
}

function Zoom({ l, image, full, caption, link }: { l: L; image: Img; full?: string; caption: string; link?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = () => dialog.current?.showModal();
  return <figure className="show-figure">
    <button type="button" className="show-zoom" onClick={open} aria-label={`${l("Enlarge", "放大", "放大")}: ${image.alt}`}><Image {...image} alt={image.alt} /></button>
    <figcaption><span>{caption}</span>{link && <button type="button" onClick={open}>{link} <ArrowUpRight size={13} aria-hidden="true" /></button>}</figcaption>
    <dialog ref={dialog} className="show-dialog" onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <button type="button" onClick={() => dialog.current?.close()} aria-label={l("Close", "关闭", "關閉")}><X size={18} aria-hidden="true" /></button>
      <Image {...image} src={full ?? image.src} alt={image.alt} loading="lazy" />
    </dialog>
  </figure>;
}

function Header({ project, locale, eyebrow, title, lead, links, extra }: Pick<BodyProps, "project" | "locale" | "links"> & { eyebrow: string; title: string; lead: string; extra?: ReactNode }) {
  return <header className="study-header show-header">
    <p className="show-kicker">{eyebrow}</p>
    <div className="study-name"><Image src={project.icon} alt="" width={52} height={52} priority /><h1>{project.name[locale]}</h1></div>
    <p className="show-title">{title}</p>
    <p className="show-lead">{lead}</p>
    {(links.length > 0 || extra) && <div className="study-links">{links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={15} aria-hidden="true" /></a>)}{extra}</div>}
  </header>;
}

function Stats({ items }: { items: [string, string, string?][] }) {
  return <dl className="show-stats">{items.map(([value, label, note]) => <div key={label}><dt>{value}</dt><dd><b>{label}</b>{note && <small>{note}</small>}</dd></div>)}</dl>;
}

function Points({ items, boxed }: { items: [LucideIcon, string, string][]; boxed?: boolean }) {
  return <div className={boxed ? "show-points show-points--boxed" : "show-points"}>{items.map(([Icon, title, text]) => <div key={title}><Icon size={28} strokeWidth={1.6} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></div>)}</div>;
}

function ChipScope({ l, links, ...rest }: BodyProps) {
  const slug = "mas-executive-briefings";
  return <>
    <div className="show-hero">
      <Header {...rest} links={links.filter(link => !link.href.startsWith("/reports/"))}
        eyebrow={l("Multi-agent systems · AI & semiconductors · Research automation", "多智能体系统 · AI 与半导体 · 研究自动化", "多智能體系統 · AI 與半導體 · 研究自動化")}
        title={l("From breaking news to executive intelligence.", "从突发新闻到高管情报。", "由突發新聞到高管情報。")}
        lead={l("ChipScope monitors US–China AI and semiconductor developments, turning scattered information into source-linked executive briefings. Specialised AI agents research, verify and review; Nex schedules and delivers.", "ChipScope 监测中美 AI 与半导体动态，把分散的信息整理成附有来源链接的高管简报。专门的 AI 智能体负责研究、核实与审核，Nex 负责定时与发送。", "ChipScope 監測中美 AI 與半導體動態，把分散的資訊整理成附有來源連結的高管簡報。專門的 AI 智能體負責研究、核實與審核，Nex 負責定時與發送。")}
        extra={<a href="#demo">{l("See prototype", "查看原型", "查看原型")} <ArrowDown size={15} aria-hidden="true" /></a>} />
      <a className="show-pdf" href="/reports/chipscope-sample.pdf" target="_blank" rel="noopener noreferrer">
        <span className="show-pdf-page"><Image src={media(slug, "briefing-page.png")} width={833} height={1179} alt={l("First page of the sample briefing", "简报示例首页", "簡報示例首頁")} priority /></span>
        <span className="show-pdf-text"><small><FileText size={14} aria-hidden="true" /> {l("PDF · 12 pages", "PDF · 12 页", "PDF · 12 頁")}</small><strong>{l("Sample executive briefing", "高管简报示例", "高管簡報示例")}</strong><span>{l("26 November 2026", "2026 年 11 月 26 日", "2026 年 11 月 26 日")}</span><b>{l("Open PDF", "打开 PDF", "開啟 PDF")} <ArrowUpRight size={14} aria-hidden="true" /></b></span>
      </a>
    </div>
    <Stats items={[
      ["79", l("Source checks", "来源检查", "來源檢查"), l("Automated source discovery", "自动发现来源", "自動發現來源")],
      [l("~10 sec", "约 10 秒", "約 10 秒"), l("Initial discovery", "初步发现", "初步發現"), l("Pre-search, not full report generation", "仅为预搜索，不是生成完整报告的时间", "僅為預搜尋，並非生成完整報告的時間")],
      ["2", l("Research teams", "研究团队", "研究團隊"), l("US and China", "美国与中国", "美國與中國")],
    ]} />
    <Section kicker={l("01 / The problem", "01 / 问题", "01 / 問題")} title={l("The challenge: too much news, too little clarity.", "挑战：新闻太多，脉络不清。", "挑戰：新聞太多，脈絡不清。")} intro={l("Export controls, company announcements and technology updates are scattered across two countries and languages.", "出口管制、公司公告和技术动态分散在两个国家、两种语言之中。", "出口管制、公司公告和技術動態分散在兩個國家、兩種語言之中。")}>
      <Points boxed items={[
        [Newspaper, l("Fragmented information", "信息分散", "資訊分散"), l("Scattered English and Chinese sources.", "中英文来源各处分散。", "中英文來源各處分散。")],
        [SearchCheck, l("Uncertain evidence", "证据不确定", "證據不確定"), l("Claims, dates and regulatory status need checking.", "说法、日期与监管状态都需要核实。", "說法、日期與監管狀態都需要核實。")],
        [History, l("Repetitive monitoring", "重复监测", "重複監測"), l("The same research must be repeated regularly.", "同样的研究需要定期重做。", "同樣的研究需要定期重做。")],
      ]} />
    </Section>
    <Section kicker={l("02 / The innovation", "02 / 创新", "02 / 創新")} title={l("An AI research team, not a single chatbot.", "一支 AI 研究团队，而非单个聊天机器人。", "一支 AI 研究團隊，而非單個聊天機械人。")} intro={l("A chief editor delegates US and China research. Separate agents verify evidence and review the draft before human sign-off.", "主编把美国与中国的研究分派出去。其他智能体核实证据并审核草稿，最后由人签核。", "主編把美國與中國的研究分派出去。其他智能體核實證據並審核草稿，最後由人簽核。")}>
      <Zoom l={l} image={{ src: media(slug, "workflow.webp"), width: 2048, height: 901, alt: l("ChipScope research and executive briefing workflow", "ChipScope 研究与高管简报流程", "ChipScope 研究與高管簡報流程") }} caption={l("Research scope → multi-agent research and review → executive briefing. Click to enlarge.", "研究范围 → 多智能体研究与审核 → 高管简报。点击放大。", "研究範圍 → 多智能體研究與審核 → 高管簡報。按一下放大。")} />
    </Section>
    <Section id="demo" kicker={l("03 / Working prototype", "03 / 可运行原型", "03 / 可運行原型")} title={l("Set a topic. Get scheduled briefings.", "设定主题，定时收到简报。", "設定主題，定時收到簡報。")} intro={l("Ask in plain language; Nex runs the research and emails the digest and PDF report.", "用日常语言提出要求，Nex 会运行研究，并用电子邮件发送摘要与 PDF 报告。", "用日常語言提出要求，Nex 會執行研究，並以電郵發送摘要與 PDF 報告。")}>
      <div className="show-two">
        <div><h3>{l("01 · Schedule in natural language", "01 · 用自然语言设定时间", "01 · 用自然語言設定時間")}</h3><Zoom l={l} image={{ src: media(slug, "schedule.png"), width: 1696, height: 1308, alt: l("Nex scheduled monitoring task and run summary", "Nex 定时监测任务与运行摘要", "Nex 定時監測任務與執行摘要") }} caption={l("28 Nov 2026 · Daily task at 9 a.m. HKT", "2026 年 11 月 28 日 · 每天香港时间上午 9 时", "2026 年 11 月 28 日 · 每天香港時間上午 9 時")} /></div>
        <div><h3>{l("02 · Receive the executive digest", "02 · 收到高管摘要", "02 · 收到高管摘要")}</h3><Zoom l={l} image={{ src: media(slug, "digest.png"), width: 2264, height: 1214, alt: l("Nex email briefing with source links", "附来源链接的 Nex 电子邮件简报", "附來源連結的 Nex 電郵簡報") }} caption={l("28 Nov 2026 · Email digest", "2026 年 11 月 28 日 · 电子邮件摘要", "2026 年 11 月 28 日 · 電郵摘要")} /></div>
      </div>
      <div className="show-note"><strong>{l("Prototype evaluation", "原型评估", "原型評估")}</strong><p>{l("6 of 7 repeated runs completed in 46–60 minutes. The latest was ready for human review after two review rounds.", "7 次重复运行中有 6 次在 46–60 分钟内完成。最近一次经过两轮审核后，可交由人审核。", "7 次重複執行中有 6 次在 46–60 分鐘內完成。最近一次經過兩輪審核後，可交由人審核。")}</p></div>
    </Section>
    <Section kicker={l("04 / Why it matters", "04 / 意义", "04 / 意義")} title={l("Less manual research. More traceable intelligence.", "更少手工研究，更可追溯的情报。", "更少人手研究，更可追溯的情報。")}>
      <Points items={[
        [Clock, l("Continuous monitoring", "持续监测", "持續監測"), l("Scheduled updates.", "定时更新。", "定時更新。")],
        [Link2, l("Traceable evidence", "证据可追溯", "證據可追溯"), l("Findings linked to original sources.", "发现附有原始来源链接。", "發現附有原始來源連結。")],
        [FileCheck2, l("Decision-ready reporting", "可供决策的报告", "可供決策的報告"), l("Concise reports for human review.", "供人审核的简明报告。", "供人審核的簡明報告。")],
      ]} />
    </Section>
    <section className="show-section show-contribution"><p className="show-kicker">{l("My contribution · Two-person HKUST project", "我的工作 · 香港科技大学两人项目", "我的工作 · 香港科技大學兩人項目")}</p><p>{l("I designed the multi-agent workflow, task allocation, verification and editorial review, and led briefing Skill prompt development. My teammate built Nex (based on the open-source Kanna project), scheduling and email delivery.", "我设计了多智能体流程、任务分派、核实与编辑审核，并主导简报 Skill 的提示词开发。队友开发了 Nex（基于开源项目 Kanna）、定时与电子邮件发送。", "我設計了多智能體流程、任務分派、核實與編輯審核，並主導簡報 Skill 的提示詞開發。隊友開發了 Nex（基於開源項目 Kanna）、定時與電郵發送。")}</p></section>
    <p className="show-source">{l("Sources: ARIN6900 Interim Report (Figures 1, 3–4); 26 November 2026 sample briefing. Working research prototype.", "来源：ARIN6900 中期报告（图 1、3–4）；2026 年 11 月 26 日简报示例。可运行的研究原型。", "來源：ARIN6900 中期報告（圖 1、3–4）；2026 年 11 月 26 日簡報示例。可運行的研究原型。")}</p>
  </>;
}

function GaitGen({ l, ...rest }: BodyProps) {
  const slug = "vgrf-koa-prediction";
  const steps = [
    [l("Walking video", "步行视频", "步行影片"), l("Single side view", "单一侧面视角", "單一側面視角")],
    [l("Body landmarks", "身体关键点", "身體關鍵點"), "BlazePose"],
    [l("Force waveform", "受力波形", "受力波形"), "GaitGEN / LSTM"],
    [l("KOA screening", "KOA 筛查", "KOA 篩查"), l("Gait + demographics", "步态 + 人口特征", "步態 + 人口特徵")],
  ];
  return <>
    <Header {...rest} eyebrow={l("Computer vision · Biomechanics · Healthcare", "计算机视觉 · 生物力学 · 医疗健康", "電腦視覺 · 生物力學 · 醫療健康")}
      title={l("Can a smartphone estimate the forces generated during walking?", "手机能估计步行时产生的力吗？", "手機能估計步行時產生的力嗎？")}
      lead={l("GaitGEN turns a single smartphone walking video into estimates of the forces between the foot and the ground, reducing reliance on specialised measurement equipment and exploring a more accessible way to screen for knee osteoarthritis (KOA).", "GaitGEN 从一段手机步行视频估计脚与地面之间的力，减少对专业测量设备的依赖，并探索更易取得的膝骨关节炎（KOA）筛查方式。", "GaitGEN 從一段手機步行影片估計腳與地面之間的力，減少對專業測量設備的依賴，並探索更易取得的膝骨關節炎（KOA）篩查方式。")} />
    <Stats items={[
      ["1", l("Smartphone camera", "部手机相机", "部手機相機"), l("No force plate during inference", "推理时不需要测力台", "推理時毋須測力台")],
      ["0.96 ± 0.01", l("Force estimation R²", "受力估计 R²", "受力估計 R²"), l("Best tested model · LSTM", "测试中最佳模型 · LSTM", "測試中最佳模型 · LSTM")],
      ["0.95", l("Best KOA AUC", "最佳 KOA AUC", "最佳 KOA AUC"), l("Combined features · cohort including younger subjects", "组合特征 · 队列包含较年轻的受试者", "組合特徵 · 隊列包含較年輕的受試者")],
    ]} />
    <Section kicker={l("01 / The problem", "01 / 问题", "01 / 問題")} title={l("Walking reveals more than movement.", "步行透露的不只是动作。", "步行透露的不只是動作。")} intro={l("Knee osteoarthritis can alter the way people walk and load their feet. Ground reaction force (GRF) captures these biomechanical changes, but measuring it conventionally requires specialised equipment.", "膝骨关节炎会改变人的步态和脚部受力。地面反作用力（GRF）能反映这些生物力学变化，但传统测量需要专业设备。", "膝骨關節炎會改變人的步態和腳部受力。地面反作用力（GRF）能反映這些生物力學變化，但傳統測量需要專業設備。")}>
      <div className="show-two show-compare">
        <article><Image src={media(slug, "laboratory.png")} width={1198} height={652} alt={l("Traditional force measurement and motion capture equipment", "传统测力与动作捕捉设备", "傳統測力與動作捕捉設備")} /><div><p className="show-tag">{l("Traditional measurement", "传统测量", "傳統測量")}</p><h3>{l("Specialised laboratory equipment", "专业实验室设备", "專業實驗室設備")}</h3><p>{l("Force plates or sensors · High cost · Trained operators", "测力台或传感器 · 成本高 · 需受训人员", "測力台或感測器 · 成本高 · 需受訓人員")}</p></div></article>
        <article><Image src={media(slug, "smartphone.png")} width={1200} height={652} alt={l("Concept illustration of smartphone gait recording and estimated signals", "手机步态录制与估计信号示意图", "手機步態錄製與估計訊號示意圖")} /><div><p className="show-tag show-tag--ours">{l("GaitGEN approach", "GaitGEN 方法", "GaitGEN 方法")}</p><h3>{l("One ordinary smartphone", "一部普通手机", "一部普通手機")}</h3><p>{l("Side-view walking video · No force plate at inference", "侧面步行视频 · 推理时不需要测力台", "側面步行影片 · 推理時毋須測力台")}</p></div></article>
      </div>
      <p className="show-bridge"><strong>{l("The question:", "问题：", "問題：")}</strong> {l("Can we recover useful biomechanical information from video alone?", "只凭视频，能否得到有用的生物力学信息？", "只憑影片，能否得到有用的生物力學資訊？")}</p>
    </Section>
    <Section kicker={l("02 / The innovation", "02 / 创新", "02 / 創新")} title={l("From pixels to physical forces.", "从像素到真实的力。", "由像素到真實的力。")} intro={l("A camera captures movement, not force. GaitGEN learns the relationship between the two, then extracts gait features for KOA classification research.", "相机拍到的是动作，不是力。GaitGEN 学习两者的关系，再提取步态特征，用于 KOA 分类研究。", "相機拍到的是動作，不是力。GaitGEN 學習兩者的關係，再提取步態特徵，用於 KOA 分類研究。")}>
      <ol className="show-steps">{steps.map(([title, note], index) => <li key={title}>{index > 0 && <ArrowRight size={17} aria-hidden="true" />}<div><b>{title}</b><small>{note}</small></div></li>)}</ol>
      <div className="show-two show-methods">
        <div><h3>{l("Train in the laboratory", "在实验室训练", "在實驗室訓練")}</h3><p>{l("Learn from synchronised smartphone videos and force-plate measurements.", "从同步的手机视频与测力台数据中学习。", "從同步的手機影片與測力台數據中學習。")}</p></div>
        <div><h3>{l("Apply with a smartphone", "用手机应用", "用手機應用")}</h3><p>{l("Estimate vertical GRF from new videos without force-measurement equipment.", "不用测力设备，从新视频估计垂直 GRF。", "毋須測力設備，從新影片估計垂直 GRF。")}</p></div>
      </div>
      <Zoom l={l} image={{ src: media(slug, "workflow.png"), width: 1613, height: 749, alt: l("GaitGEN methodology diagram", "GaitGEN 方法流程图", "GaitGEN 方法流程圖") }} caption={l("Original research workflow: force estimation and subsequent KOA classification. Click to enlarge.", "原研究流程：受力估计及其后的 KOA 分类。点击放大。", "原研究流程：受力估計及其後的 KOA 分類。按一下放大。")} />
    </Section>
    <Section kicker={l("03 / Results", "03 / 结果", "03 / 結果")} title={l("From force estimation to screening potential.", "从受力估计到筛查潜力。", "由受力估計到篩查潛力。")} intro={l("The estimated forces closely track the measured signals in the original example below. The resulting gait features were also evaluated for symptomatic KOA classification.", "在下面的原始例子中，估计的力与测得的信号很接近。得到的步态特征也用于评估有症状 KOA 的分类。", "在下面的原始例子中，估計的力與測得的訊號很接近。得到的步態特徵亦用於評估有症狀 KOA 的分類。")}>
      <div className="show-outcomes">
        <Zoom l={l} image={{ src: media(slug, "waveforms.png"), width: 1006, height: 899, alt: l("Measured and predicted left and right vertical ground reaction force", "左右脚垂直地面反作用力的实测与预测", "左右腳垂直地面反作用力的實測與預測") }} caption={l("Original experimental waveforms · measured (blue) vs. predicted (orange), left and right feet.", "原始实验波形 · 实测（蓝）与预测（橙），左右脚。", "原始實驗波形 · 實測（藍）與預測（橙），左右腳。")} />
        <div className="show-metrics">
          <div><h3>{l("01 · Vertical force estimation", "01 · 垂直力估计", "01 · 垂直力估計")}</h3><b>0.96 ± 0.01</b><p>{l("R² · LSTM, best of six tested architectures", "R² · LSTM，六种测试架构中最佳", "R² · LSTM，六種測試架構中最佳")}</p><small>{l("RMSE: 7.96 ± 1.59% body weight", "RMSE：体重的 7.96 ± 1.59%", "RMSE：體重的 7.96 ± 1.59%")}</small></div>
          <div><h3>{l("02 · Symptomatic KOA classification", "02 · 有症状 KOA 分类", "02 · 有症狀 KOA 分類")}</h3><b>0.9513 <i>AUC</i></b><p>{l("88.79% accuracy · best tested configuration", "准确率 88.79% · 测试中最佳配置", "準確率 88.79% · 測試中最佳配置")}</p><small>{l("GRF features + age, sex and BMI; cohort including younger subjects.", "GRF 特征 + 年龄、性别与 BMI；队列包含较年轻的受试者。", "GRF 特徵 + 年齡、性別與 BMI；隊列包含較年輕的受試者。")}</small></div>
          <details><summary>{l("View force-estimation model comparison", "查看受力估计模型比较", "查看受力估計模型比較")}</summary><Image src={media(slug, "models.png")} width={1036} height={784} alt={l("Six-model comparison table", "六种模型比较表", "六種模型比較表")} /><small>{l("Original final-year project results table.", "毕业项目原始结果表。", "畢業項目原始結果表。")}</small></details>
        </div>
      </div>
    </Section>
    <Section kicker={l("04 / Why it matters", "04 / 意义", "04 / 意義")} title={l("Bringing biomechanical assessment beyond the lab.", "让生物力学评估走出实验室。", "讓生物力學評估走出實驗室。")}>
      <Points items={[
        [Smartphone, l("Accessible", "易取得", "易取得"), l("Less reliance on specialised hardware.", "减少对专业硬件的依赖。", "減少對專業硬件的依賴。")],
        [Waves, l("Interpretable", "可解释", "可解釋"), l("Physically meaningful force signals from video.", "从视频得到有物理意义的力信号。", "從影片得到有物理意義的力訊號。")],
        [HeartPulse, l("Clinical potential", "临床潜力", "臨床潛力"), l("A foundation for accessible gait and KOA screening research.", "为易取得的步态与 KOA 筛查研究打下基础。", "為易取得的步態與 KOA 篩查研究打下基礎。")],
      ]} />
      <p className="show-small">{l("Research prototype; clinical validation is required.", "研究原型，仍需临床验证。", "研究原型，仍需臨床驗證。")}</p>
    </Section>
    <section className="show-section show-contribution"><p className="show-kicker">{l("My contribution", "我的工作", "我的工作")}</p><p>{l("Designed and implemented the video-to-force workflow, including signal synchronisation, pose estimation, deep-learning evaluation, gait feature extraction and KOA classification.", "设计并实现从视频到力的流程，包括信号同步、姿态估计、深度学习评估、步态特征提取与 KOA 分类。", "設計並實現由影片到力的流程，包括訊號同步、姿態估計、深度學習評估、步態特徵提取與 KOA 分類。")}</p></section>
    <p className="show-source">{l("Research figures: original final-year project presentation and existing project workflow. KOA metrics: supplementary classification-results slide (best configuration shown). The classification result is cohort- and feature-dependent.", "研究图片：毕业项目原始演示文稿与既有项目流程图。KOA 指标：补充分类结果页（显示最佳配置）。分类结果取决于队列与所用特征。", "研究圖片：畢業項目原始簡報與既有項目流程圖。KOA 指標：補充分類結果頁（顯示最佳配置）。分類結果取決於隊列與所用特徵。")}</p>
  </>;
}

function ParkinCare({ l, ...rest }: BodyProps) {
  const slug = "parkincare";
  const { video } = rest.project;
  const games = [
    ["game-drawing.webp", l("Path drawing", "路径绘图", "路徑繪圖"), l("AI classifies spiral drawings to explore motor-function screening.", "AI 对螺旋绘图分类，探索运动功能筛查。", "AI 對螺旋繪圖分類，探索運動功能篩查。")],
    ["game-memory.webp", l("Short-term memory", "短期记忆", "短期記憶"), l("Recall and select the correct fish.", "回忆并选出正确的鱼。", "回憶並選出正確的魚。")],
    ["game-fishing.webp", l("Fishing task", "钓鱼任务", "釣魚任務"), l("Catch fish using quick reactions and measured grip strength.", "用快速反应和测得的握力钓鱼。", "用快速反應和測得的握力釣魚。")],
  ];
  return <>
    <Header {...rest} eyebrow={l("Biomedical AI · Interactive software · Custom hardware", "生物医学 AI · 互动软件 · 定制硬件", "生物醫學 AI · 互動軟件 · 自訂硬件")}
      title={l("What if Parkinson’s screening felt like playing a game?", "如果帕金森病筛查像玩游戏一样呢？", "如果柏金遜症篩查像玩遊戲一樣呢？")}
      lead={l("ParkinCare combines interactive games, AI-based drawing analysis and custom sensing hardware to explore accessible motor and cognitive screening for older adults.", "ParkinCare 结合互动游戏、AI 绘图分析与定制传感硬件，为长者探索更易取得的运动与认知筛查。", "ParkinCare 結合互動遊戲、AI 繪圖分析與自訂感測硬件，為長者探索更易取得的運動與認知篩查。")} />
    <Stats items={[
      ["95.83%", l("Spiral-drawing classification", "螺旋绘图分类", "螺旋繪圖分類"), l("Classification accuracy", "分类准确率", "分類準確率")],
      [l("3 games", "3 个游戏", "3 個遊戲"), l("4 assessment dimensions", "4 个评估维度", "4 個評估維度"), l("Drawing, memory, reaction time and grip strength", "绘图、记忆、反应时间与握力", "繪圖、記憶、反應時間與握力")],
      [l("Awarded", "获奖", "獲獎"), l("Best Engineered Product Award", "最佳工程产品奖", "最佳工程產品獎")],
    ]} />
    <div className="show-poster">
      <Zoom l={l} image={{ src: media(slug, "project-poster-small.jpg"), width: 1200, height: 1901, alt: l("ParkinCare project poster: product overview, ResNet-50 drawing classification, three games, console, RFID and gripper", "ParkinCare 项目海报：产品概览、ResNet-50 绘图分类、三个游戏、主机、RFID 与握力器", "ParkinCare 項目海報：產品概覽、ResNet-50 繪圖分類、三個遊戲、主機、RFID 與握力器") }} full={media(slug, "project-poster.webp")} caption={l("Original project poster", "原项目海报", "原項目海報")} link={l("View full-size poster", "查看完整海报", "查看完整海報")} />
      <div className="show-side">
        <section><p className="show-kicker">{l("01 / The problem", "01 / 问题", "01 / 問題")}</p><h2>{l("Screening can be more engaging.", "筛查可以更有趣。", "篩查可以更有趣。")}</h2><p>{l("Repeated motor and cognitive assessments can be difficult to sustain. ParkinCare is designed for regular use in nursing homes and senior activity centres.", "重复的运动与认知评估不易坚持。ParkinCare 为护老院与长者活动中心的日常使用而设计。", "重複的運動與認知評估不易堅持。ParkinCare 為護老院與長者活動中心的日常使用而設計。")}</p></section>
        <section><p className="show-kicker">{l("02 / The solution", "02 / 方案", "02 / 方案")}</p><h2>{l("One console, multiple assessments.", "一台主机，多项评估。", "一部主機，多項評估。")}</h2><p>{l("Users play Unity games. ResNet-50 analyses spiral drawings, a custom gripper measures force, and RFID links sessions to each user.", "用户玩 Unity 游戏。ResNet-50 分析螺旋绘图，定制握力器测量力度，RFID 把每次测试与用户关联。", "用戶玩 Unity 遊戲。ResNet-50 分析螺旋繪圖，自訂握力器量度力度，RFID 把每次測試與用戶關聯。")}</p></section>
        {video && <section className="study-demo"><p className="show-kicker" id="show-demo">{l("03 / Project demo", "03 / 项目演示", "03 / 項目演示")}</p>
          <video src={video.src} poster={video.poster} width={video.width} height={video.height} controls playsInline preload="metadata" aria-labelledby="show-demo" aria-describedby="show-demo-text" />
          <h3>{l("See ParkinCare in action", "看看 ParkinCare 如何运作", "看看 ParkinCare 如何運作")}</h3><p id="show-demo-text">{video.description[rest.locale]}</p></section>}
      </div>
    </div>
    <Section kicker={l("04 / How it works", "04 / 运作方式", "04 / 運作方式")} title={l("Three games. Four assessment dimensions.", "三个游戏，四个评估维度。", "三個遊戲，四個評估維度。")}>
      <div className="show-games">{games.map(([file, title, text]) => <article key={file}><Image src={media(slug, file)} width={466} height={274} alt={title} /><h3>{title}</h3><p>{text}</p></article>)}</div>
    </Section>
    <section className="show-section show-two show-closing">
      <div><p className="show-kicker">{l("My contribution", "我的工作", "我的工作")}</p><h2>{l("Connecting AI, games and hardware.", "连接 AI、游戏与硬件。", "連接 AI、遊戲與硬件。")}</h2><p>{l("Integrated Unity game flows, AI image classification, RFID identification and Arduino/HX711 sensing hardware into a single interactive system.", "把 Unity 游戏流程、AI 图像分类、RFID 识别与 Arduino/HX711 传感硬件整合成一个互动系统。", "把 Unity 遊戲流程、AI 影像分類、RFID 識別與 Arduino/HX711 感測硬件整合成一個互動系統。")}</p></div>
      <div><p className="show-kicker">{l("Technologies", "技术", "技術")}</p><h2>{l("Tools & methods", "工具与方法", "工具與方法")}</h2><p>ResNet-50 · Unity · Arduino · HX711 · RFID</p></div>
    </section>
    <p className="show-source">{l("Research and engineering prototype for screening support, not a clinical diagnosis. Source: original Group 5 poster.", "用于辅助筛查的研究与工程原型，不是临床诊断。来源：第 5 组原始海报。", "用於輔助篩查的研究與工程原型，並非臨床診斷。來源：第 5 組原始海報。")}</p>
  </>;
}

const bodies: Record<string, (props: BodyProps) => JSX.Element> = {
  "mas-executive-briefings": ChipScope,
  "vgrf-koa-prediction": GaitGen,
  parkincare: ParkinCare,
};

export const hasShowcase = (slug: string) => slug in bodies;

export default function ProjectShowcase({ project, locale, links }: Omit<BodyProps, "l">) {
  const Body = bodies[project.slug];
  const l: L = (en, cn, hk) => ({ en, "zh-CN": cn, "zh-HK": hk })[locale];
  return <div className="show"><Body l={l} project={project} locale={locale} links={links} /></div>;
}
