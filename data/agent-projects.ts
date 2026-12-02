import type { ProjectNarrative } from "@/data/project-narratives";

type Locale = "en" | "zh-CN" | "zh-HK";

/** Copy for the four agent projects. */
export const agentProjectContent: Record<Locale, Record<string, ProjectNarrative>> = {
  "en": {
    "financial-research-to-report": {
      "title": "FinSight — AI-Powered Financial Research & Presentation Generation",
      "subtitle": "Financial data → Verified research → Editable presentations",
      "summary": "An AI workspace that turns financial data and research materials into editable presentation slides, with every financial figure checked against its original source.",
      "contribution": "Built the research and presentation prototype, including financial data collection, evidence tracking, AI-assisted slide design, interactive editing and numerical validation.",
      "detail": "Engineering tests passed",
      "highlights": [
        "Source-linked financial data",
        "Editable presentations",
        "Numerical validation"
      ],
      "processHeading": "How it works",
      "process": [
        {
          "kicker": "01 — Collect Data",
          "title": "Gather financial information",
          "detail": "Collect financial statements, economic data and research materials."
        },
        {
          "kicker": "02 — Build Evidence",
          "title": "Connect data to original sources",
          "detail": "Store financial figures, source references and supporting evidence."
        },
        {
          "kicker": "03 — Generate Slides",
          "title": "Turn research into presentations",
          "detail": "Use AI to organize findings and create editable charts, tables and slides."
        },
        {
          "kicker": "04 — Validate & Export",
          "title": "Check numbers before export",
          "detail": "Detect inconsistent figures before exporting the final presentation."
        }
      ],
      "methods": [
        "Python",
        "TypeScript",
        "LLM Agents",
        "Eurostat · IMF",
        "PPTX Export"
      ],
      "results": [
        {
          "value": "455",
          "label": "Engineering tests passed"
        },
        {
          "value": "5 decks",
          "label": "Produced using the prototype"
        }
      ],
      "repo": "https://github.com/HelloWorld2333666/financial-research-to-report"
    },
    "mas-executive-briefings": {
      "title": "ChipScope — Multi-Agent US–China AI & Semiconductor News Analysis",
      "subtitle": "News monitoring → AI research team → Executive briefing",
      "summary": "A team of AI agents that tracks US–China AI and semiconductor developments, researches important events, verifies information and produces structured intelligence briefings for human review.",
      "contribution": "Developed the multi-agent research workflow, including task delegation, specialized research agents, evidence verification, independent review and failure recovery.",
      "detail": "Personal merged contributions",
      "highlights": [
        "Parallel US–China research",
        "Evidence verification",
        "Independent editorial review"
      ],
      "processHeading": "How it works",
      "process": [
        {
          "kicker": "01 — Assign Research",
          "title": "Divide research responsibilities",
          "detail": "A Chief Editor agent assigns research tasks to US and China research teams."
        },
        {
          "kicker": "02 — Research in Parallel",
          "title": "Investigate important developments",
          "detail": "Specialized AI agents research government policies, companies and emerging technologies."
        },
        {
          "kicker": "03 — Verify Information",
          "title": "Check sources and review findings",
          "detail": "Verify supporting evidence, remove duplicate information and independently review findings."
        },
        {
          "kicker": "04 — Generate Briefing",
          "title": "Deliver a structured intelligence report",
          "detail": "Combine reviewed findings into an executive briefing for human approval."
        }
      ],
      "methods": [
        "TypeScript · Bun",
        "Python",
        "Codex Agents",
        "Multi-Agent Systems",
        "Sandboxing"
      ],
      "results": [
        {
          "value": "18 PRs",
          "label": "Personal merged contributions"
        },
        {
          "value": "2,495",
          "label": "Project tests passed in Oct 2026"
        }
      ],
      "repo": "https://github.com/Martin-CYL/MAS-for-Real-time-Monitoring-and-Executive-Briefings",
      "report": "/reports/chipscope-sample.html"
    },
    "evolutionary-agent-lab": {
      "title": "AgentFlow — Multi-Agent Task Planning & Automated Execution",
      "subtitle": "Complex tasks → AI teamwork → Verified results",
      "summary": "A platform that enables multiple AI agents to work together on complex tasks, divide responsibilities, execute code independently, exchange files and deliver results through independent verification.",
      "contribution": "Built the terminal control interface, permission-controlled Git tools, evaluation framework and dashboard. Improved execution speed, task reliability and recovery after interruptions.",
      "detail": "Personal merged contributions",
      "highlights": [
        "Task delegation",
        "Isolated code execution",
        "Human approval",
        "Independent evaluation"
      ],
      "processHeading": "How it works",
      "process": [
        {
          "kicker": "01 — Divide Tasks",
          "title": "Break a complex task into smaller tasks",
          "detail": "A coordinator agent assigns responsibilities to specialized AI agents."
        },
        {
          "kicker": "02 — Execute Independently",
          "title": "Work in separate environments",
          "detail": "Each agent uses controlled tools, private files and isolated code execution."
        },
        {
          "kicker": "03 — Collaborate",
          "title": "Exchange files and combine results",
          "detail": "Agents share completed work through recorded file transfers, with human approval for critical actions."
        },
        {
          "kicker": "04 — Evaluate & Deliver",
          "title": "Independently verify final outputs",
          "detail": "Check completed work against task requirements and return incorrect results for revision."
        }
      ],
      "methods": [
        "Python · SQLite",
        "Docker",
        "Textual · Git",
        "Multi-Agent Systems",
        "Automated Evaluation"
      ],
      "results": [
        {
          "value": "16 PRs",
          "label": "Personal merged contributions"
        },
        {
          "value": "972/972",
          "label": "Team engineering checks passed"
        }
      ],
      "repo": "https://github.com/Qingthefish/evolutionary-agent-lab"
    },
    "arin5203-agent-intervention": {
      "title": "ProofGuard — Memory Verification for Safe AI Agent Actions",
      "subtitle": "Memory compression → Evidence verification → Safer decisions",
      "summary": "A research project investigating how AI agents may forget important instructions during long conversations, and how checking the original evidence before taking action can reduce harmful decisions.",
      "contribution": "Developed the final evidence check before execution, human confirmation workflow and source verification mechanism. Analysed memory-related failures and intervention effectiveness.",
      "detail": "Correct decisions out of 33",
      "highlights": [
        "Memory-related failure analysis",
        "Pre-action verification",
        "Controlled simulation"
      ],
      "processHeading": "How it works",
      "process": [
        {
          "kicker": "01 — Compress Memory",
          "title": "Identify important information loss",
          "detail": "Study whether shortening conversation history causes AI agents to forget critical user instructions."
        },
        {
          "kicker": "02 — Retrieve Evidence",
          "title": "Recover relevant original information",
          "detail": "Retrieve available source records supporting the proposed action."
        },
        {
          "kicker": "03 — Verify Before Acting",
          "title": "Check whether the action is authorized",
          "detail": "Verify the required evidence, user permissions and information freshness."
        },
        {
          "kicker": "04 — Select a Safe Response",
          "title": "Execute, confirm or hand off",
          "detail": "Proceed when authorized, request human confirmation or stop automatic execution when evidence is insufficient."
        }
      ],
      "methods": [
        "Python · Ollama",
        "Agent Memory",
        "Evidence Retrieval",
        "Human-in-the-Loop",
        "Controlled Experiments"
      ],
      "results": [
        {
          "value": "11 → 30",
          "label": "Correct decisions out of 33"
        },
        {
          "value": "18 → 3",
          "label": "Harmful actions in simulated cases"
        }
      ],
      "repo": "https://github.com/Qingthefish/arin5203-agent-intervention",
      "note": "Results from a post-hoc comparison using 33 held-out synthetic contexts, not production deployment."
    }
  },
  "zh-CN": {
    "financial-research-to-report": {
      "title": "FinSight — AI 金融研究与演示文稿生成",
      "subtitle": "金融数据 → 核实研究 → 可编辑演示文稿",
      "summary": "一个 AI 工作台，把金融数据和研究资料变成可编辑的幻灯片，并将每个金融数字与原始来源核对。",
      "contribution": "我开发了研究与演示文稿原型，包括金融数据收集、证据追踪、AI 辅助幻灯片设计、交互编辑和数字核对。",
      "detail": "工程测试通过",
      "highlights": [
        "数据连接来源",
        "可编辑演示文稿",
        "数字核对"
      ],
      "processHeading": "实现流程",
      "process": [
        {
          "kicker": "01 — 收集数据",
          "title": "收集金融信息",
          "detail": "收集财务报表、经济数据和研究资料。"
        },
        {
          "kicker": "02 — 建立证据",
          "title": "把数据连接到原始来源",
          "detail": "保存金融数字、来源出处和支持证据。"
        },
        {
          "kicker": "03 — 生成幻灯片",
          "title": "把研究变成演示文稿",
          "detail": "用 AI 整理结论，制作可编辑的图表、表格和幻灯片。"
        },
        {
          "kicker": "04 — 核对与导出",
          "title": "导出前核对数字",
          "detail": "在导出最终文稿前，找出不一致的数字。"
        }
      ],
      "methods": [
        "Python",
        "TypeScript",
        "LLM 智能体",
        "Eurostat · IMF",
        "PPTX 导出"
      ],
      "results": [
        {
          "value": "455",
          "label": "工程测试通过"
        },
        {
          "value": "5 份",
          "label": "使用原型制作的幻灯片"
        }
      ],
      "repo": "https://github.com/HelloWorld2333666/financial-research-to-report"
    },
    "mas-executive-briefings": {
      "title": "ChipScope — 多智能体中美 AI 与半导体新闻分析",
      "subtitle": "新闻监测 → AI 研究团队 → 高管简报",
      "summary": "一组 AI 智能体，跟踪中美 AI 与半导体动态，研究重要事件，核实信息，并生成结构化简报供人审核。",
      "contribution": "我开发了多智能体研究流程，包括任务分派、专门研究智能体、证据核实、独立审核和失败恢复。",
      "detail": "个人已合并贡献",
      "highlights": [
        "中美并行研究",
        "证据核实",
        "独立编辑审核"
      ],
      "processHeading": "实现流程",
      "process": [
        {
          "kicker": "01 — 分配研究",
          "title": "划分研究职责",
          "detail": "总编辑智能体把研究任务分给美国和中国研究团队。"
        },
        {
          "kicker": "02 — 并行研究",
          "title": "调查重要动态",
          "detail": "专门的 AI 智能体研究政府政策、公司和新兴技术。"
        },
        {
          "kicker": "03 — 核实信息",
          "title": "检查来源并审核结论",
          "detail": "核实支持证据，去除重复信息，并独立审核结论。"
        },
        {
          "kicker": "04 — 生成简报",
          "title": "交付结构化报告",
          "detail": "把审核后的结论整合成高管简报，供人批准。"
        }
      ],
      "methods": [
        "TypeScript · Bun",
        "Python",
        "Codex 智能体",
        "多智能体系统",
        "沙箱隔离"
      ],
      "results": [
        {
          "value": "18 个 PR",
          "label": "个人已合并贡献"
        },
        {
          "value": "2,495",
          "label": "2026 年 10 月通过的项目测试"
        }
      ],
      "repo": "https://github.com/Martin-CYL/MAS-for-Real-time-Monitoring-and-Executive-Briefings",
      "report": "/reports/chipscope-sample.html"
    },
    "evolutionary-agent-lab": {
      "title": "AgentFlow — 多智能体任务规划与自动执行",
      "subtitle": "复杂任务 → AI 协作 → 核实结果",
      "summary": "一个平台，让多个 AI 智能体合作完成复杂任务：分工、独立执行代码、交换文件，并通过独立验证交付结果。",
      "contribution": "我开发了终端控制界面、受权限控制的 Git 工具、评估框架和仪表板，并改进了执行速度、任务可靠性和中断恢复。",
      "detail": "个人已合并贡献",
      "highlights": [
        "任务分派",
        "隔离执行代码",
        "人工批准",
        "独立评估"
      ],
      "processHeading": "实现流程",
      "process": [
        {
          "kicker": "01 — 拆分任务",
          "title": "把复杂任务拆成小任务",
          "detail": "协调智能体把职责分给专门的 AI 智能体。"
        },
        {
          "kicker": "02 — 独立执行",
          "title": "在各自的环境中工作",
          "detail": "每个智能体使用受控工具、私有文件和隔离的代码执行环境。"
        },
        {
          "kicker": "03 — 协作",
          "title": "交换文件并合并结果",
          "detail": "智能体通过有记录的文件传递分享成果，关键操作由人批准。"
        },
        {
          "kicker": "04 — 评估与交付",
          "title": "独立验证最终成果",
          "detail": "按任务要求检查成果，把不正确的结果退回修改。"
        }
      ],
      "methods": [
        "Python · SQLite",
        "Docker",
        "Textual · Git",
        "多智能体系统",
        "自动评估"
      ],
      "results": [
        {
          "value": "16 个 PR",
          "label": "个人已合并贡献"
        },
        {
          "value": "972/972",
          "label": "团队工程检查通过"
        }
      ],
      "repo": "https://github.com/Qingthefish/evolutionary-agent-lab"
    },
    "arin5203-agent-intervention": {
      "title": "ProofGuard — 保障 AI 智能体安全行动的记忆验证",
      "subtitle": "记忆压缩 → 证据核实 → 更安全的决定",
      "summary": "一个研究项目：探讨 AI 智能体如何在长对话中忘记重要指令，以及行动前检查原始证据如何减少有害决定。",
      "contribution": "我开发了执行前的最终证据检查、人工确认流程和来源核实机制，并分析了与记忆相关的失败和干预效果。",
      "detail": "33 个案例中的正确决定",
      "highlights": [
        "记忆相关失败分析",
        "行动前核实",
        "受控模拟"
      ],
      "processHeading": "实现流程",
      "process": [
        {
          "kicker": "01 — 压缩记忆",
          "title": "找出重要信息的丢失",
          "detail": "研究缩短对话记录是否会让 AI 智能体忘记关键的用户指令。"
        },
        {
          "kicker": "02 — 取回证据",
          "title": "恢复相关的原始信息",
          "detail": "取回支持拟议操作的来源记录。"
        },
        {
          "kicker": "03 — 行动前核实",
          "title": "检查操作是否获得授权",
          "detail": "核实所需证据、用户权限和信息是否仍然有效。"
        },
        {
          "kicker": "04 — 选择安全的处理",
          "title": "执行、确认或转交",
          "detail": "获授权时执行；否则请求人工确认，或在证据不足时停止自动执行。"
        }
      ],
      "methods": [
        "Python · Ollama",
        "智能体记忆",
        "证据取回",
        "人机协作",
        "对照实验"
      ],
      "results": [
        {
          "value": "11 → 30",
          "label": "33 个案例中的正确决定"
        },
        {
          "value": "18 → 3",
          "label": "模拟案例中的有害操作"
        }
      ],
      "repo": "https://github.com/Qingthefish/arin5203-agent-intervention",
      "note": "结果来自 33 个预留模拟案例的事后比较，并非实际部署。"
    }
  },
  "zh-HK": {
    "financial-research-to-report": {
      "title": "FinSight — AI 金融研究與簡報生成",
      "subtitle": "金融數據 → 核實研究 → 可編輯簡報",
      "summary": "一個 AI 工作台，把金融數據和研究資料變成可編輯的簡報，並將每個金融數字與原始來源核對。",
      "contribution": "我開發了研究與簡報原型，包括金融數據收集、證據追蹤、AI 輔助簡報設計、互動編輯和數字核對。",
      "detail": "工程測試通過",
      "highlights": [
        "數據連接來源",
        "可編輯簡報",
        "數字核對"
      ],
      "processHeading": "實現流程",
      "process": [
        {
          "kicker": "01 — 收集數據",
          "title": "收集金融資訊",
          "detail": "收集財務報表、經濟數據和研究資料。"
        },
        {
          "kicker": "02 — 建立證據",
          "title": "把數據連接到原始來源",
          "detail": "保存金融數字、來源出處和支持證據。"
        },
        {
          "kicker": "03 — 生成簡報",
          "title": "把研究變成簡報",
          "detail": "用 AI 整理結論，製作可編輯的圖表、表格和簡報。"
        },
        {
          "kicker": "04 — 核對與匯出",
          "title": "匯出前核對數字",
          "detail": "在匯出最終簡報前，找出不一致的數字。"
        }
      ],
      "methods": [
        "Python",
        "TypeScript",
        "LLM 智能體",
        "Eurostat · IMF",
        "PPTX 匯出"
      ],
      "results": [
        {
          "value": "455",
          "label": "工程測試通過"
        },
        {
          "value": "5 份",
          "label": "使用原型製作的簡報"
        }
      ],
      "repo": "https://github.com/HelloWorld2333666/financial-research-to-report"
    },
    "mas-executive-briefings": {
      "title": "ChipScope — 多智能體中美 AI 與半導體新聞分析",
      "subtitle": "新聞監測 → AI 研究團隊 → 高管簡報",
      "summary": "一組 AI 智能體，追蹤中美 AI 與半導體動態，研究重要事件，核實資訊，並生成結構化簡報供人審核。",
      "contribution": "我開發了多智能體研究流程，包括任務分派、專門研究智能體、證據核實、獨立審核和失敗恢復。",
      "detail": "個人已合併貢獻",
      "highlights": [
        "中美並行研究",
        "證據核實",
        "獨立編輯審核"
      ],
      "processHeading": "實現流程",
      "process": [
        {
          "kicker": "01 — 分配研究",
          "title": "劃分研究職責",
          "detail": "總編輯智能體把研究任務分給美國和中國研究團隊。"
        },
        {
          "kicker": "02 — 並行研究",
          "title": "調查重要動態",
          "detail": "專門的 AI 智能體研究政府政策、公司和新興技術。"
        },
        {
          "kicker": "03 — 核實資訊",
          "title": "檢查來源並審核結論",
          "detail": "核實支持證據，去除重複資訊，並獨立審核結論。"
        },
        {
          "kicker": "04 — 生成簡報",
          "title": "交付結構化報告",
          "detail": "把審核後的結論整合成高管簡報，供人批准。"
        }
      ],
      "methods": [
        "TypeScript · Bun",
        "Python",
        "Codex 智能體",
        "多智能體系統",
        "沙箱隔離"
      ],
      "results": [
        {
          "value": "18 個 PR",
          "label": "個人已合併貢獻"
        },
        {
          "value": "2,495",
          "label": "2026 年 10 月通過的項目測試"
        }
      ],
      "repo": "https://github.com/Martin-CYL/MAS-for-Real-time-Monitoring-and-Executive-Briefings",
      "report": "/reports/chipscope-sample.html"
    },
    "evolutionary-agent-lab": {
      "title": "AgentFlow — 多智能體任務規劃與自動執行",
      "subtitle": "複雜任務 → AI 協作 → 核實結果",
      "summary": "一個平台，讓多個 AI 智能體合作完成複雜任務：分工、獨立執行程式碼、交換檔案，並通過獨立驗證交付結果。",
      "contribution": "我開發了終端控制介面、受權限控制的 Git 工具、評估框架和儀表板，並改進了執行速度、任務可靠性和中斷恢復。",
      "detail": "個人已合併貢獻",
      "highlights": [
        "任務分派",
        "隔離執行程式碼",
        "人手批准",
        "獨立評估"
      ],
      "processHeading": "實現流程",
      "process": [
        {
          "kicker": "01 — 拆分任務",
          "title": "把複雜任務拆成小任務",
          "detail": "協調智能體把職責分給專門的 AI 智能體。"
        },
        {
          "kicker": "02 — 獨立執行",
          "title": "在各自的環境中工作",
          "detail": "每個智能體使用受控工具、私有檔案和隔離的程式碼執行環境。"
        },
        {
          "kicker": "03 — 協作",
          "title": "交換檔案並合併結果",
          "detail": "智能體通過有記錄的檔案傳遞分享成果，關鍵操作由人批准。"
        },
        {
          "kicker": "04 — 評估與交付",
          "title": "獨立驗證最終成果",
          "detail": "按任務要求檢查成果，把不正確的結果退回修改。"
        }
      ],
      "methods": [
        "Python · SQLite",
        "Docker",
        "Textual · Git",
        "多智能體系統",
        "自動評估"
      ],
      "results": [
        {
          "value": "16 個 PR",
          "label": "個人已合併貢獻"
        },
        {
          "value": "972/972",
          "label": "團隊工程檢查通過"
        }
      ],
      "repo": "https://github.com/Qingthefish/evolutionary-agent-lab"
    },
    "arin5203-agent-intervention": {
      "title": "ProofGuard — 保障 AI 智能體安全行動的記憶驗證",
      "subtitle": "記憶壓縮 → 證據核實 → 更安全的決定",
      "summary": "一個研究項目：探討 AI 智能體如何在長對話中忘記重要指令，以及行動前檢查原始證據如何減少有害決定。",
      "contribution": "我開發了執行前的最終證據檢查、人手確認流程和來源核實機制，並分析了與記憶相關的失敗和介入效果。",
      "detail": "33 個案例中的正確決定",
      "highlights": [
        "記憶相關失敗分析",
        "行動前核實",
        "受控模擬"
      ],
      "processHeading": "實現流程",
      "process": [
        {
          "kicker": "01 — 壓縮記憶",
          "title": "找出重要資訊的遺失",
          "detail": "研究縮短對話記錄是否會讓 AI 智能體忘記關鍵的用戶指令。"
        },
        {
          "kicker": "02 — 取回證據",
          "title": "恢復相關的原始資訊",
          "detail": "取回支持擬議操作的來源記錄。"
        },
        {
          "kicker": "03 — 行動前核實",
          "title": "檢查操作是否獲得授權",
          "detail": "核實所需證據、用戶權限和資訊是否仍然有效。"
        },
        {
          "kicker": "04 — 選擇安全的處理",
          "title": "執行、確認或轉交",
          "detail": "獲授權時執行；否則請求人手確認，或在證據不足時停止自動執行。"
        }
      ],
      "methods": [
        "Python · Ollama",
        "智能體記憶",
        "證據取回",
        "人機協作",
        "對照實驗"
      ],
      "results": [
        {
          "value": "11 → 30",
          "label": "33 個案例中的正確決定"
        },
        {
          "value": "18 → 3",
          "label": "模擬案例中的有害操作"
        }
      ],
      "repo": "https://github.com/Qingthefish/arin5203-agent-intervention",
      "note": "結果來自 33 個預留模擬案例的事後比較，並非實際部署。"
    }
  }
};
