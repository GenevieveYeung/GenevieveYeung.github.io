"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, ChevronLeft, ChevronRight, ClipboardCheck, Clock, Code2, FileCheck2, Files, FileText, FolderCheck, HeartPulse, History, Link2, Network, Newspaper, SearchCheck, ShieldCheck, Smartphone, Users, Waves, X, type LucideIcon } from "lucide-react";
import type { Locale } from "@/data/i18n";
import type { Project } from "@/data/projects";

/** Longer, designed page bodies for some projects. The page frame (navigation, back links) stays in ProjectCaseStudy. */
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

function TextFile({ l, title, file, icon: Icon }: { l: L; title: string; file: string; icon: LucideIcon }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [text, setText] = useState("");
  const href = media("evolutionary-agent-lab", file);
  const open = () => {
    dialog.current?.showModal();
    if (!text) fetch(href).then(response => response.ok ? response.text() : Promise.reject()).then(setText).catch(() => setText(""));
  };
  return <>
    <button type="button" className="show-file" onClick={open}><Icon size={20} strokeWidth={1.6} aria-hidden="true" /><span><b>{title}</b><small>{file}</small></span><ArrowUpRight size={15} aria-hidden="true" /></button>
    <dialog ref={dialog} className="show-dialog" aria-label={title} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <button type="button" onClick={() => dialog.current?.close()} aria-label={l("Close", "关闭", "關閉")}><X size={18} aria-hidden="true" /></button>
      <h3>{file}</h3><pre>{text}</pre><a className="show-download" href={href} download>{l("Download original file", "下载原文件", "下載原始檔案")} <ArrowDown size={14} aria-hidden="true" /></a>
    </dialog>
  </>;
}

function AgentFlow({ l, ...rest }: BodyProps) {
  const slug = "evolutionary-agent-lab";
  const enlarge = l("Enlarge", "放大", "放大");
  const steps = [
    [l("Human request", "人提出要求", "人提出要求"), l("Describe the goal", "说明目标", "說明目標")],
    [l("Task delegation", "任务分派", "任務分派"), l("Assign the work", "分配工作", "分配工作")],
    [l("Agent collaboration", "智能体协作", "智能體協作"), l("Create and share files", "创建并共享文件", "建立並共享檔案")],
    [l("Review & delivery", "审核与交付", "審核與交付"), l("Check and return outputs", "检查并交回成果", "檢查並交回成果")],
  ];
  return <>
    <Header {...rest} eyebrow={l("Multi-agent systems · AI automation · Software engineering", "多智能体系统 · AI 自动化 · 软件工程", "多智能體系統 · AI 自動化 · 軟件工程")}
      title={l("What if AI could work together like a real team?", "如果 AI 能像真正的团队一样合作呢？", "如果 AI 能像真正的團隊一樣合作呢？")}
      lead={l("AgentFlow turns a single request into a coordinated team effort. AI agents divide the work, create and exchange files, and review the results before delivering code, documents and other useful outputs.", "AgentFlow 把一个要求变成有组织的团队工作。AI 智能体分工、创建并交换文件、审核结果，再交付代码、文档和其他有用的成果。", "AgentFlow 把一個要求變成有組織的團隊工作。AI 智能體分工、建立並交換檔案、審核結果，再交付程式碼、文件和其他有用的成果。")}
      extra={<a href="#demo">{l("See prototype", "查看原型", "查看原型")} <ArrowDown size={15} aria-hidden="true" /></a>} />
    <Stats items={[
      ["16 PRs", l("Personal contributions", "个人贡献", "個人貢獻"), l("Merged pull requests", "已合并的合并请求", "已合併的合併請求")],
      ["972/972", l("Engineering checks", "工程检查", "工程檢查"), l("Team checks passed", "团队检查全部通过", "團隊檢查全部通過")],
      ["119/119", l("Independent checks", "独立检查", "獨立檢查"), l("Two separate team development tasks", "两项独立的团队开发任务", "兩項獨立的團隊開發任務")],
    ]} />
    <Section kicker={l("01 / The problem", "01 / 问题", "01 / 問題")} title={l("Complex work needs more than a conversation.", "复杂的工作，只靠对话不够。", "複雜的工作，只靠對話不夠。")} intro={l("A single AI can answer a question. But completing a project often means planning, writing, testing and handing over work — all while keeping track of what has changed.", "单个 AI 可以回答问题。但完成一个项目往往要规划、编写、测试和交接，同时还要记清有哪些改动。", "單個 AI 可以回答問題。但完成一個項目往往要規劃、編寫、測試和交接，同時還要記清有哪些改動。")}>
      <Points boxed items={[
        [Network, l("Too much to manage", "事情太多", "事情太多"), l("One complex request can involve many different steps.", "一个复杂的要求可能包含许多不同步骤。", "一個複雜的要求可能包含許多不同步驟。")],
        [FolderCheck, l("Disconnected work", "工作脱节", "工作脫節"), l("Files and intermediate results need to be shared reliably.", "文件和中间结果需要可靠地共享。", "檔案和中間結果需要可靠地共享。")],
        [ClipboardCheck, l("Quality and control", "质量与控制", "質素與控制"), l("Mistakes need checking, and important decisions need human oversight.", "错误需要检查，重要决定需要人监督。", "錯誤需要檢查，重要決定需要人監督。")],
      ]} />
    </Section>
    <Section kicker={l("02 / The innovation", "02 / 创新", "02 / 創新")} title={l("An AI team, with a shared way of working.", "一支有共同工作方式的 AI 团队。", "一支有共同工作方式的 AI 團隊。")} intro={l("A coordinator breaks the request into smaller tasks and assigns them to specialist agents. Each works in its own workspace, exchanges completed files and submits work for review.", "协调者把要求拆成较小的任务，分派给专门的智能体。每个智能体在自己的工作区工作，交换完成的文件，并提交审核。", "協調者把要求拆成較小的任務，分派給專門的智能體。每個智能體在自己的工作區工作，交換完成的檔案，並提交審核。")}>
      <ol className="show-steps">{steps.map(([title, note], index) => <li key={title}>{index > 0 && <ArrowRight size={17} aria-hidden="true" />}<div><b>{title}</b><small>{note}</small></div></li>)}</ol>
      <Zoom l={l} image={{ src: media(slug, "cover.webp"), width: 1838, height: 856, alt: l("AgentFlow method: human task, coordinator and task tree, isolated workspaces, independent evaluation and checked deliverable", "AgentFlow 方法：人的任务、协调者与任务树、隔离的工作区、独立评估与经检查的成果", "AgentFlow 方法：人的任務、協調者與任務樹、隔離的工作區、獨立評估與經檢查的成果") }} caption={l("AgentFlow system workflow.", "AgentFlow 系统流程。", "AgentFlow 系統流程。")} link={enlarge} />
    </Section>
    <Section id="demo" kicker={l("03 / Working prototype", "03 / 可运行原型", "03 / 可運行原型")} title={l("One request. A whole team at work.", "一个要求，整支团队动起来。", "一個要求，整支團隊動起來。")} intro={l("In this real demonstration, a user asks AgentFlow to build a small program that divides resources fairly between departments. The platform organises the work and returns the generated program, tests and documentation.", "在这次真实演示中，用户请 AgentFlow 编写一个小程序，把资源公平分给各部门。平台安排工作，并交回生成的程序、测试和文档。", "在這次真實示範中，用戶請 AgentFlow 編寫一個小程式，把資源公平分給各部門。平台安排工作，並交回生成的程式、測試和文件。")}>
      <div className="show-two">
        <div className="show-stack">
          <div><h3>{l("01 · Describe the task", "01 · 说明任务", "01 · 說明任務")}</h3><Zoom l={l} image={{ src: media(slug, "input.webp"), width: 1418, height: 585, alt: l("Original task input in the Agent Lab web interface", "Agent Lab 网页界面中的原始任务", "Agent Lab 網頁介面中的原始任務") }} full={media(slug, "input-full.webp")} caption={l("Ask in natural language.", "用自然语言提出要求。", "用自然語言提出要求。")} link={enlarge} /></div>
          <div><h3>{l("02 · Review the agents’ work", "02 · 审核智能体的工作", "02 · 審核智能體的工作")}</h3><Zoom l={l} image={{ src: media(slug, "review.webp"), width: 1460, height: 979, alt: l("Actual agent task status and submitted test files", "智能体的实际任务状态与提交的测试文件", "智能體的實際任務狀態與提交的測試檔案") }} full={media(slug, "review-full.webp")} caption={l("A coding task is accepted; the next task submits its files for review.", "一项编程任务已通过；下一项任务提交文件待审核。", "一項編程任務已通過；下一項任務提交檔案待審核。")} link={enlarge} /></div>
        </div>
        <div><h3>{l("03 · Receive the deliverables", "03 · 收到成果", "03 · 收到成果")}</h3><Zoom l={l} image={{ src: media(slug, "final.webp"), width: 1330, height: 1140, alt: l("Actual final task list and coordinator output files", "实际的最终任务清单与协调者输出文件", "實際的最終任務清單與協調者輸出檔案") }} full={media(slug, "final-full.webp")} caption={l("Eight tasks accepted; the coordinator collects the final files.", "八项任务已通过；协调者汇集最终文件。", "八項任務已通過；協調者匯集最終檔案。")} link={enlarge} /></div>
      </div>
      <div className="show-note"><strong>{l("Demonstration result · 3 December 2026", "演示结果 · 2026 年 12 月 3 日", "示範結果 · 2026 年 12 月 3 日")}</strong><p>{l("7 delegated tasks, 26 file handoffs and 43 exported files. The operator accepted all 8 tasks; automated tests could not run because the local Docker environment failed.", "分派 7 项任务，交接文件 26 次，导出 43 个文件。操作者通过了全部 8 项任务；由于本地 Docker 环境故障，自动测试未能运行。", "分派 7 項任務，交接檔案 26 次，匯出 43 個檔案。操作者通過了全部 8 項任務；由於本機 Docker 環境故障，自動測試未能執行。")}</p></div>
      <div className="show-files">
        <TextFile l={l} icon={Code2} title={l("Generated program", "生成的程序", "生成的程式")} file="resource_allocator.py" />
        <TextFile l={l} icon={FileText} title={l("Usage guide", "使用说明", "使用說明")} file="USAGE.md" />
        <TextFile l={l} icon={FileText} title={l("Test report", "测试报告", "測試報告")} file="TEST_RESULTS.md" />
      </div>
    </Section>
    <Section kicker={l("04 / Why it matters", "04 / 意义", "04 / 意義")} title={l("From AI answers to actual work.", "从 AI 回答到实际工作。", "由 AI 回答到實際工作。")}>
      <Points items={[
        [Users, l("Teamwork", "团队合作", "團隊合作"), l("Different agents can handle different parts of a complex task.", "不同智能体可以处理复杂任务的不同部分。", "不同智能體可以處理複雜任務的不同部分。")],
        [FolderCheck, l("Tangible outputs", "实际成果", "實際成果"), l("The platform produces files, not just chat messages.", "平台产出文件，而不只是聊天消息。", "平台產出檔案，而不只是聊天訊息。")],
        [ShieldCheck, l("Human control", "由人把关", "由人把關"), l("People can inspect results and approve critical actions.", "人可以检查结果，并批准关键操作。", "人可以檢查結果，並批准關鍵操作。")],
      ]} />
    </Section>
    <section className="show-section show-contribution"><p className="show-kicker">{l("My contribution · Four-person HKUST project", "我的工作 · 香港科技大学四人项目", "我的工作 · 香港科技大學四人項目")}</p><p>{l("Built the terminal control interface, permission-controlled Git tools, evaluation framework and dashboard. Improved execution speed, task reliability and recovery after interruptions.", "开发了终端控制界面、受权限控制的 Git 工具、评估框架与仪表板，并提升了执行速度、任务可靠性与中断后的恢复能力。", "開發了終端控制介面、受權限控制的 Git 工具、評估框架與儀表板，並提升了執行速度、任務可靠性與中斷後的恢復能力。")}</p></section>
    <p className="show-source">{l("Sources: project repository; 3 December 2026 prototype screenshots and export. Team engineering checks and independent development checks are separate from the demonstration.", "来源：项目仓库；2026 年 12 月 3 日的原型截图与导出文件。团队工程检查和独立开发检查与本次演示分开进行。", "來源：項目儲存庫；2026 年 12 月 3 日的原型截圖與匯出檔案。團隊工程檢查和獨立開發檢查與本次示範分開進行。")}</p>
  </>;
}

function SlideGallery({ l, slug, names }: { l: L; slug: string; names: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const select = (index: number) => setCurrent(Math.max(0, Math.min(names.length - 1, index)));
  const number = (index: number) => String(index + 1).padStart(2, "0");
  const image = { src: media(slug, `slide-${current + 1}.webp`), width: 1601, height: 900, alt: `${l("Slide", "幻灯片", "投影片")} ${current + 1}: ${names[current]}` };
  return <div className="show-gallery" onKeyDown={event => {
    if (dialog.current?.open || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
    event.preventDefault();
    select(current + (event.key === "ArrowRight" ? 1 : -1));
  }}>
    <div className="show-gallery-main">
      <button type="button" className="show-gallery-nav" aria-label={l("Previous slide", "上一页", "上一頁")} disabled={current === 0} onClick={() => select(current - 1)}><ChevronLeft size={20} aria-hidden="true" /></button>
      <button type="button" className="show-zoom" aria-label={`${l("Enlarge", "放大", "放大")}: ${image.alt}`} onClick={() => dialog.current?.showModal()}><Image {...image} alt={image.alt} /></button>
      <button type="button" className="show-gallery-nav" aria-label={l("Next slide", "下一页", "下一頁")} disabled={current === names.length - 1} onClick={() => select(current + 1)}><ChevronRight size={20} aria-hidden="true" /></button>
    </div>
    <div className="show-gallery-footer"><b>{names[current]}</b><span aria-live="polite">{number(current)} / {number(names.length - 1)} · {l("Click to enlarge", "点击放大", "按一下放大")}</span></div>
    <div className="show-thumbs">{names.map((name, index) => <button key={name} type="button" aria-current={index === current} aria-label={`${l("Show slide", "显示幻灯片", "顯示投影片")} ${index + 1}: ${name}`} onClick={() => select(index)}><Image src={media(slug, `thumb-${index + 1}.webp`)} width={340} height={191} alt="" /><span>{number(index)} / {name}</span></button>)}</div>
    <dialog ref={dialog} className="show-dialog" aria-label={image.alt} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <button type="button" onClick={() => dialog.current?.close()} aria-label={l("Close", "关闭", "關閉")}><X size={18} aria-hidden="true" /></button>
      <Image {...image} alt={image.alt} loading="lazy" />
    </dialog>
  </div>;
}

function FinSight({ l, ...rest }: BodyProps) {
  const slug = "financial-research-to-report";
  const enlarge = l("Enlarge", "放大", "放大");
  return <>
    <div className="show-hero show-hero--wide">
      <Header {...rest} eyebrow={l("AI engineering · Financial research · Data visualization", "AI 工程 · 金融研究 · 数据可视化", "AI 工程 · 金融研究 · 數據視覺化")}
        title={l("From financial data to professional, editable presentations.", "从金融数据到专业、可编辑的演示文稿。", "由金融數據到專業、可編輯的簡報。")}
        lead={l("An AI workspace for researching financial data, choosing slide designs and exporting editable presentations with source-linked figures.", "一个 AI 工作台，用来研究金融数据、选择幻灯片设计，并导出可编辑、数字附有来源的演示文稿。", "一個 AI 工作台，用來研究金融數據、選擇投影片設計，並匯出可編輯、數字附有來源的簡報。")}
        extra={<a href="#sample">{l("Explore the sample", "查看示例", "查看示例")} <ArrowDown size={15} aria-hidden="true" /></a>} />
      <a className="show-sample" href="#sample"><Image src={media(slug, "slide-2.webp")} width={1601} height={900} alt={l("Generated emerging market inflation map", "生成的新兴市场通胀地图", "生成的新興市場通脹地圖")} priority /><span><strong>{l("Emerging Markets — Inflation & Debt", "新兴市场：通胀与债务", "新興市場：通脹與債務")}</strong><small>{l("Actual five-slide export · 4 Dec 2026", "实际导出的五页文稿 · 2026 年 12 月 4 日", "實際匯出的五頁簡報 · 2026 年 12 月 4 日")}</small><b>{l("Explore the report", "查看报告", "查看報告")} <ArrowDown size={13} aria-hidden="true" /></b></span></a>
    </div>
    <Section kicker={l("01 / The problem", "01 / 问题", "01 / 問題")} title={l("From scattered data to clear reports.", "从分散的数据到清晰的报告。", "由分散的數據到清晰的報告。")}>
      <Points boxed items={[
        [Files, l("Scattered data", "数据分散", "數據分散"), l("Reports, spreadsheets and public datasets.", "报告、表格与公开数据集。", "報告、試算表與公開數據集。")],
        [BarChart3, l("Manual design", "手工设计", "人手設計"), l("Repeated charting and formatting.", "反复制图和排版。", "反覆製圖和排版。")],
        [SearchCheck, l("Data errors", "数据错误", "數據錯誤"), l("Figures that must match their sources.", "数字必须与来源一致。", "數字必須與來源一致。")],
      ]} />
    </Section>
    <Section kicker={l("02 / The innovation", "02 / 创新", "02 / 創新")} title={l("Research, design and verify.", "研究、设计与核实。", "研究、設計與核實。")} intro={l("AI gathers evidence and proposes designs. Analysts choose, edit and review the final report.", "AI 收集证据并提出设计方案，分析师选择、编辑并审核最终报告。", "AI 收集證據並提出設計方案，分析師選擇、編輯並審核最終報告。")}>
      <Zoom l={l} image={{ src: media(slug, "workflow.png"), width: 1672, height: 941, alt: l("FinSight workflow: research inputs, evidence analysis, design alternatives, human choice, editing and export", "FinSight 流程：研究输入、证据分析、设计方案、人的选择、编辑与导出", "FinSight 流程：研究輸入、證據分析、設計方案、人的選擇、編輯與匯出") }} caption={l("FinSight workflow · Illustrative system diagram", "FinSight 流程 · 系统示意图", "FinSight 流程 · 系統示意圖")} link={enlarge} />
    </Section>
    <Section kicker={l("03 / Working prototype", "03 / 可运行原型", "03 / 可運行原型")} title={l("AI proposes. You decide.", "AI 提方案，你做决定。", "AI 提方案，你做決定。")}>
      <div className="show-trio">
        <div><h3>{l("Choose a design", "选择设计", "選擇設計")}</h3><Zoom l={l} image={{ src: media(slug, "choose.webp"), width: 1514, height: 1646, alt: l("Design alternatives for the same research page", "同一研究页面的不同设计方案", "同一研究頁面的不同設計方案") }} caption={l("Compare alternative layouts.", "比较不同版式。", "比較不同版式。")} link={enlarge} /></div>
        <div><h3>{l("Edit & check", "编辑与检查", "編輯與檢查")}</h3><Zoom l={l} image={{ src: media(slug, "editor.webp"), width: 1534, height: 1328, alt: l("FinSight editor with a completed slide and integrity checks", "FinSight 编辑器：完成的幻灯片与一致性检查", "FinSight 編輯器：完成的投影片與一致性檢查") }} caption={l("Check the figures against recorded data.", "用已记录的数据核对数字。", "用已記錄的數據核對數字。")} link={enlarge} /></div>
        <div><h3>{l("Trace the data", "追溯数据", "追溯數據")}</h3><Zoom l={l} image={{ src: media(slug, "data.webp"), width: 724, height: 1208, alt: l("FinSight data panel showing source and working values", "FinSight 数据面板：来源值与工作值", "FinSight 數據面板：來源值與工作值") }} caption={l("Inspect source values and changes.", "查看来源值与改动。", "查看來源值與改動。")} link={enlarge} /></div>
      </div>
    </Section>
    <Section id="sample" kicker={l("04 / Sample output", "04 / 成果示例", "04 / 成果示例")} title={l("Emerging markets — Inflation & debt", "新兴市场：通胀与债务", "新興市場：通脹與債務")} intro={l("A five-slide research report covering 13 emerging economies.", "一份五页的研究报告，涵盖 13 个新兴经济体。", "一份五頁的研究報告，涵蓋 13 個新興經濟體。")}>
      <SlideGallery l={l} slug={slug} names={[l("Inflation trends", "通胀趋势", "通脹趨勢"), l("Global inflation map", "全球通胀地图", "全球通脹地圖"), l("Forecast revisions", "预测修订", "預測修訂"), l("Interest burden", "利息负担", "利息負擔"), l("Research framework", "研究框架", "研究框架")]} />
      <div className="show-download-row"><a href={media(slug, "FinSight_Emerging_Markets_Example.pptx")} download>{l("Download original PPTX", "下载原始 PPTX", "下載原始 PPTX")} <ArrowDown size={14} aria-hidden="true" /></a><small>{l("Editable PowerPoint · 4 December 2026", "可编辑的 PowerPoint · 2026 年 12 月 4 日", "可編輯的 PowerPoint · 2026 年 12 月 4 日")}</small></div>
      <p className="show-small">{l("Original demo export; the first slide contains a test edit. Source: IMF WEO, as cited in the deck. Slide 5 illustrations by Storyset.", "原始演示导出文件；第一页含有一处测试修改。来源：文稿中注明的 IMF WEO。第 5 页插图来自 Storyset。", "原始示範匯出檔案；第一頁含有一處測試修改。來源：簡報中註明的 IMF WEO。第 5 頁插圖來自 Storyset。")}</p>
    </Section>
    <Section kicker={l("05 / Why it matters", "05 / 意义", "05 / 意義")} title={l("Keep the analyst in control.", "让分析师掌握主导权。", "讓分析師掌握主導權。")}>
      <p>{l("Source-linked data, selectable designs and editable output — without losing control of the report.", "数据附有来源、设计可以选择、成果可以编辑，报告始终由分析师掌控。", "數據附有來源、設計可以選擇、成果可以編輯，報告始終由分析師掌控。")}</p>
    </Section>
    <section className="show-section show-contribution"><p className="show-kicker">{l("My contribution", "我的工作", "我的工作")}</p><p>{l("Built the research workflow, evidence tracking, AI-assisted design, slide editor and numerical validation.", "开发了研究流程、证据追踪、AI 辅助设计、幻灯片编辑器与数字核对。", "開發了研究流程、證據追蹤、AI 輔助設計、投影片編輯器與數字核對。")}</p></section>
    <p className="show-source">{l("Working prototype · Research accuracy and time savings have not been independently established.", "可运行的原型 · 研究准确率与节省的时间尚未经独立验证。", "可運行的原型 · 研究準確率與節省的時間尚未經獨立驗證。")}</p>
  </>;
}

const bodies: Record<string, (props: BodyProps) => JSX.Element> = {
  "financial-research-to-report": FinSight,
  "mas-executive-briefings": ChipScope,
  "evolutionary-agent-lab": AgentFlow,
  "vgrf-koa-prediction": GaitGen,
  parkincare: ParkinCare,
};

export const hasShowcase = (slug: string) => slug in bodies;

export default function ProjectShowcase({ project, locale, links }: Omit<BodyProps, "l">) {
  const Body = bodies[project.slug];
  const l: L = (en, cn, hk) => ({ en, "zh-CN": cn, "zh-HK": hk })[locale];
  return <div className="show"><Body l={l} project={project} locale={locale} links={links} /></div>;
}
