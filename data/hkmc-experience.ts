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
        "Automated legacy Excel/VBA, PDF and Word-based financial workflows in Python, covering portfolio reporting, cash-flow and loan-position reconciliation, and board-paper updates, with validation and exception controls.",
        "Developed a Codex Agent Skill to turn validated financial research and source materials into structured, management-ready PowerPoint presentations.",
      ],
    },
    {
      number: "02",
      heading: "Credit Risk & Ratings",
      paragraphs: [
        "Monitored portfolio credit quality through exposure, internal ratings, credit-risk status and Stage 1 Expected Credit Loss (ECL), including monthly rating and risk-status movements.",
        "Reviewed counterparty credit quality by reconciling internal and external ratings, investigating rating drivers and updating financial and limit-basis information from annual reports.",
      ],
    },
    {
      number: "03",
      heading: "Market & Sector Research",
      paragraphs: [
        "Researched emerging credit and market risks across data-centre infrastructure and the Middle East/GCC, covering corporate fundamentals, sovereign resilience, sector exposure and market developments.",
        "Built base and downside views to identify how external shocks could transmit through earnings, fiscal conditions, financing costs and market pricing.",
      ],
    },
    {
      number: "04",
      heading: "ALM & Scenario Research",
      paragraphs: [
        "Supported ALM-related research by reviewing asset and liability tenor assumptions, base and adverse scenarios, and related liquidity and interest-rate risks.",
        "Reviewed historical claims and peer practices to support broader discussion of ALM risks and monitoring approaches.",
      ],
    },
  ],
  "zh-CN": [
    {
      number: "01",
      heading: "自动化与报告",
      paragraphs: [
        "用 Python 把基于 Excel/VBA、PDF 和 Word 的旧有财务流程自动化，涵盖投资组合报告、现金流和贷款头寸核对，以及董事会文件更新，并加入验证和异常检查。",
        "开发 Codex Agent Skill，将经过验证的金融研究和来源材料整理成结构化、可供管理层使用的 PowerPoint 演示文稿。",
      ],
    },
    {
      number: "02",
      heading: "信贷风险与评级",
      paragraphs: [
        "通过风险敞口、内部评级、信贷风险状态和第一阶段预期信用损失（ECL）监控投资组合的信贷质量，并跟踪每月评级和风险状态变化。",
        "通过核对内部与外部评级、调查评级变化原因，以及根据年报更新财务和限额依据，审查交易对手的信贷质量。",
      ],
    },
    {
      number: "03",
      heading: "市场与行业研究",
      paragraphs: [
        "研究数据中心基础设施和中东／海湾合作委员会（GCC）地区的新兴信贷与市场风险，涵盖企业基本面、主权韧性、行业敞口和市场动态。",
        "建立基准和下行情景，分析外部冲击可能如何通过盈利、财政状况、融资成本和市场定价传导。",
      ],
    },
    {
      number: "04",
      heading: "ALM 与情景研究",
      paragraphs: [
        "支持资产负债管理（ALM）相关研究，审阅资产和负债期限假设、基准及不利情景，以及相关的流动性和利率风险。",
        "回顾历史理赔资料和同业做法，为进一步讨论 ALM 风险及监控方式提供支持。",
      ],
    },
  ],
  "zh-HK": [
    {
      number: "01",
      heading: "自動化與報告",
      paragraphs: [
        "用 Python 把基於 Excel/VBA、PDF 及 Word 的舊有財務流程自動化，涵蓋投資組合報告、現金流及貸款持倉核對，以及董事會文件更新，並加入驗證及例外情況檢查。",
        "開發 Codex Agent Skill，將經驗證的金融研究及來源資料整理成結構化、供管理層使用的 PowerPoint 簡報。",
      ],
    },
    {
      number: "02",
      heading: "信貸風險與評級",
      paragraphs: [
        "透過風險承擔、內部評級、信貸風險狀況及第一階段預期信貸損失（ECL）監察投資組合的信貸質素，並追蹤每月評級及風險狀況變化。",
        "透過核對內部及外部評級、調查評級變化原因，以及根據年報更新財務及限額依據，審查交易對手的信貸質素。",
      ],
    },
    {
      number: "03",
      heading: "市場與行業研究",
      paragraphs: [
        "研究數據中心基礎設施及中東／海灣合作委員會（GCC）地區的新興信貸及市場風險，涵蓋企業基本面、主權韌性、行業風險承擔及市場動態。",
        "建立基本及下行情景，分析外部衝擊可能如何透過盈利、財政狀況、融資成本及市場定價傳導。",
      ],
    },
    {
      number: "04",
      heading: "ALM 與情景研究",
      paragraphs: [
        "支援資產負債管理（ALM）相關研究，審閱資產及負債年期假設、基本及不利情景，以及相關流動性及利率風險。",
        "回顧歷史理賠資料及同業做法，為進一步討論 ALM 風險及監察方式提供支援。",
      ],
    },
  ],
};
