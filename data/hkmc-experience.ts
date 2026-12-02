export type HkmcBlock = {
  number: string;
  heading: string;
  paragraphs: readonly [string, string];
};

export const hkmcExperience: Record<"en" | "zh-CN" | "zh-HK", readonly HkmcBlock[]> = {
  en: [
    {
      number: "01",
      heading: "Automation & Reporting",
      paragraphs: [
        "Automated legacy Excel/VBA, PDF and Word-based financial workflows in Python, covering portfolio reporting, cash-flow and loan-position reconciliation, board-paper updates, data validation and exception handling.",
        "Developing Power BI workflows to consolidate raw financial data into structured visual reports. Developed a Codex Agent Skill for financial research and management-ready PowerPoint generation.",
      ],
    },
    {
      number: "02",
      heading: "Credit Risk & Counterparty Review",
      paragraphs: [
        "Monitored portfolio credit exposure, internal ratings, credit-risk status and Stage 1 Expected Credit Loss (ECL), including monthly rating and risk-status movements.",
        "Supported annual counterparty reviews and internal risk-report updates using Bloomberg, Moody’s, S&P Global Ratings, Fitch Ratings and annual reports to assess financial performance, rating changes, outlooks and credit-limit information.",
      ],
    },
    {
      number: "03",
      heading: "Market & Sector Research",
      paragraphs: [
        "Researched corporate developments, negative news and emerging financial risks across AI and semiconductors, data-centre infrastructure, banking, insurance, mortgage-backed securities and sovereign debt, including the Middle East/GCC.",
        "Assessed potential impacts of adverse events through company financial statements, cash flows, business-segment revenue contributions and risk-mitigation measures, considering how external shocks could affect earnings, financing costs and credit quality under base and downside scenarios.",
      ],
    },
    {
      number: "04",
      heading: "ALM & Scenario Analysis",
      paragraphs: [
        "Performed asset–liability management (ALM) gap calculations using annual projected cash flows under different spread assumptions, income scenarios, reference years and investment tenors, and prepared corresponding analysis tables and visualisations.",
        "Assisted in compiling and organising ALM research materials, including asset and liability weighted-average lives (WAL), reinvestment, liquidity and interest-rate risks, historical claims and peer risk management practices.",
      ],
    },
  ],
  "zh-CN": [
    {
      number: "01",
      heading: "自动化与报告",
      paragraphs: [
        "使用 Python 将基于 Excel/VBA、PDF 和 Word 的旧有财务流程自动化，涵盖投资组合报告、现金流与贷款头寸核对、董事会文件更新、数据验证及异常处理。",
        "正在开发 Power BI 流程，将原始财务数据整合为结构化的可视化报告。已开发 Codex Agent Skill，用于金融研究及生成可供管理层使用的 PowerPoint。",
      ],
    },
    {
      number: "02",
      heading: "信用风险与交易对手审查",
      paragraphs: [
        "监测投资组合的信用敞口、内部评级、信用风险状态及第一阶段预期信用损失（ECL），包括每月评级和风险状态变动。",
        "协助年度交易对手审查及内部风险报告更新，运用彭博（Bloomberg）、穆迪、标普全球评级、惠誉评级及年报，评估财务表现、评级变动、评级展望及信用限额信息。",
      ],
    },
    {
      number: "03",
      heading: "市场与行业研究",
      paragraphs: [
        "研究人工智能与半导体、数据中心基础设施、银行、保险、按揭证券及主权债务（包括中东／海湾合作委员会地区）的企业动态、负面新闻和新兴金融风险。",
        "通过公司财务报表、现金流、业务分部收入贡献及风险缓释措施，评估不利事件的潜在影响，并考虑在基准及下行情景下，外部冲击可能如何影响盈利、融资成本和信用质量。",
      ],
    },
    {
      number: "04",
      heading: "资产负债管理与情景分析",
      paragraphs: [
        "根据年度预测现金流，在不同利差假设、收入情景、参考年份及投资期限下进行资产负债管理（ALM）缺口计算，并制作相应的分析表格和图表。",
        "协助汇编和整理 ALM 研究资料，包括资产与负债加权平均年期（WAL）、再投资、流动性及利率风险、历史理赔数据和同业风险管理做法。",
      ],
    },
  ],
  "zh-HK": [
    {
      number: "01",
      heading: "自動化與報告",
      paragraphs: [
        "使用 Python 將基於 Excel/VBA、PDF 及 Word 的舊有財務流程自動化，涵蓋投資組合報告、現金流與貸款持倉核對、董事會文件更新、數據驗證及異常處理。",
        "正在開發 Power BI 流程，將原始財務數據整合為結構化的視覺化報告。已開發 Codex Agent Skill，用於金融研究及製作可供管理層使用的 PowerPoint。",
      ],
    },
    {
      number: "02",
      heading: "信貸風險與交易對手審查",
      paragraphs: [
        "監察投資組合的信貸風險承擔、內部評級、信貸風險狀況及第一階段預期信貸損失（ECL），包括每月評級及風險狀況變動。",
        "協助年度交易對手審查及內部風險報告更新，運用彭博（Bloomberg）、穆迪、標普全球評級、惠譽評級及年報，評估財務表現、評級變動、評級展望及信貸限額資料。",
      ],
    },
    {
      number: "03",
      heading: "市場與行業研究",
      paragraphs: [
        "研究人工智能與半導體、數據中心基礎設施、銀行、保險、按揭證券及主權債務（包括中東／海灣合作委員會地區）的企業動態、負面新聞及新興金融風險。",
        "透過公司財務報表、現金流、業務分部收入貢獻及風險緩釋措施，評估不利事件的潛在影響，並考慮在基本及下行情景下，外部衝擊可能如何影響盈利、融資成本及信貸質素。",
      ],
    },
    {
      number: "04",
      heading: "資產負債管理與情景分析",
      paragraphs: [
        "根據年度預測現金流，在不同息差假設、收入情景、參考年份及投資年期下進行資產負債管理（ALM）缺口計算，並製作相應的分析表格及圖表。",
        "協助匯編及整理 ALM 研究資料，包括資產與負債加權平均年期（WAL）、再投資、流動性及利率風險、歷史理賠資料及同業風險管理做法。",
      ],
    },
  ],
};
