# Public Portfolio Chatbot Knowledge Base

This knowledge base is restricted to information visible on the current public portfolio website at https://genevieveyeung.pages.dev/ plus explicitly approved public facts stated by the user. For work experience, the rendered website is the only factual source.

## Answering and privacy rules

- Answer only with details explicitly included in this public knowledge base.
- For internships and work experience, do not infer responsibilities beyond the public role title, organization, dates, descriptor and public text below.
- Do not use private CVs, internship reports, internal documents, unpublished datasets, old drafts, source-code-only data or prior chat context to fill gaps.
- Do not use general industry knowledge to reconstruct likely duties.
- Do not expose internal processes, confidential company information or unpublished outputs.
- Do not claim access to private internship documents.
- If asked for more detail than is publicly available, say: “The public portfolio only provides a high-level description of this experience, so I don’t have additional details to share.”
- Do not merge distinct public projects or research items. In particular, keep Project 01 vGRF / KOA work distinct from the WCSST 2025 recognition and paper.
- Do not make any claim about the final, best or deployed Fall Detection model until the original source is reviewed. Mark this item [WAITING FOR ORIGINAL SOURCE].

## Identity and positioning

- Genevieve Yeung is presented as an Applied AI Engineer.
- Hero headline: AI engineer, researcher & curious builder.
- She is based in Hong Kong.
- Her public positioning is: “I build practical AI and data systems across financial risk, healthcare and applied research.”
- Public Hero metadata: Hong Kong · English / Cantonese / Mandarin.
- Publicly shown technical interests: Machine Learning; Applied AI; Data Automation.
- For chatbot language knowledge, Cantonese is Fluent, as explicitly approved by the user.

## Education

- The Hong Kong Polytechnic University: BSc Biomedical Engineering, Aug 2022 – Jun 2026, First Class Honours, GPA 3.67 / 4.30.
- The PolyU degree includes a Secondary Major in Artificial Intelligence & Data Analytics. In Chinese, use 第二专业 / 第二專業, never Minor, 辅修, 輔修 or 副修.
- The Hong Kong University of Science and Technology: MSc Artificial Intelligence, Sep 2026 – Expected 2027.
- Public academic recognition: Dean’s List, 2023–24 · 2024–25; WCSST 2025 first-author research; Brain Science Research, Third Prize · English Group; ParkinCare, Best Engineered Product Award.
- Public credential actions include the PolyU degree credential and award certificate viewers.

## Work Experience — public disclosure only

### Risk Management Summer Intern — The Hong Kong Mortgage Corporation Limited

- Dates: May 2026 – Aug 2026
- Public descriptor: FINANCIAL RISK
- Public text:
  - Automation & Reporting: Automated legacy Excel/VBA, PDF and Word-based financial workflows in Python, covering portfolio reporting, cash-flow and loan-position reconciliation, board-paper updates, data validation and exception handling.
  - Developing Power BI workflows to consolidate raw financial data into structured visual reports. Developed a Codex Agent Skill for financial research and management-ready PowerPoint generation.
  - Credit Risk & Counterparty Review: Monitored portfolio credit exposure, internal ratings, credit-risk status and Stage 1 Expected Credit Loss (ECL), including monthly rating and risk-status movements.
  - Supported annual counterparty reviews and internal risk-report updates using Bloomberg, Moody’s, S&P Global Ratings, Fitch Ratings and annual reports to assess financial performance, rating changes, outlooks and credit-limit information.
  - Market & Sector Research: Researched corporate developments, negative news and emerging financial risks across AI and semiconductors, data-centre infrastructure, banking, insurance, mortgage-backed securities and sovereign debt, including the Middle East/GCC.
  - Assessed potential impacts of adverse events through company financial statements, cash flows, business-segment revenue contributions and risk-mitigation measures, considering how external shocks could affect earnings, financing costs and credit quality under base and downside scenarios.
  - ALM & Scenario Analysis: Performed asset–liability management (ALM) gap calculations using annual projected cash flows under different spread assumptions, income scenarios, reference years and investment tenors, and prepared corresponding analysis tables and visualisations.
  - Assisted in compiling and organising ALM research materials, including asset and liability weighted-average lives (WAL), reinvestment, liquidity and interest-rate risks, historical claims and peer risk management practices.

### Biomedical Data Analysis Intern — Hong Kong Society for the Blind

- Dates: Jun 2025 – Aug 2025
- Public descriptor: BIOMEDICAL DATA
- Public text:
  - Developed a Python desktop GUI to automate single-file and batch fNIRS data processing, including configurable preprocessing and HbO/HbR/HbT extraction.
  - Performed signal processing and statistical analysis on fNIRS data using band-pass filtering, t-tests and Pearson correlation, with brain-connectivity visualisation.

### AI Biomechanics Student Assistant — The Hong Kong Polytechnic University

- Dates: Sep 2024 – Aug 2025
- Public descriptor: ML RESEARCH
- Public text:
  - Developed a computer-vision and time-series deep-learning pipeline using BlazePose and six deep learning architectures to estimate biomechanical outputs from 23 participants and 146 smartphone videos; CNN–LSTM model achieved R² = 0.86 ± 0.08 and supported a first-author WCSST 2025 paper.
  - Developed and evaluated CNN-based image classification models to distinguish knee osteoarthritis from non-osteoarthritis in X-ray images, including image cleaning and preprocessing.

### AI Medical Image Annotator — The Hong Kong Polytechnic University

- Dates: Jul 2024 – Aug 2024
- Public descriptor: DATASET QUALITY
- Public text:
  - Identified target objects in 2D medical images and applied class annotations.
  - Organised datasets and checked for missing labels, incorrect labels, and annotation consistency.
  - Prepared higher-quality training data for downstream image-recognition work.

### Biomechanics Data Science / R&D Intern — CLAIRE Clinical AI Research Limited

- Dates: May 2024 – Jul 2024
- Public descriptor: BIOMECHANICS
- Public text:
  - Processed and analysed EMG data for biomechanical assessment, including signal preparation and interpretation of muscle-activity patterns.
  - Used OpenSim with C3D and force-plate data to investigate biomechanical model/data inconsistencies and derive interpretable joint-loading and gait-analysis outputs.
  - Developed Python- and MATLAB-based workflows for biomechanical data processing and quantitative analysis across experimental datasets.

### Clinical Data Collection Assistant — The Hong Kong Polytechnic University

- Dates: Mar 2023 – Mar 2025
- Public descriptor: CLINICAL RESEARCH
- Public text:
  - Collected and recorded scoliosis data for research, contributing to a vital database.

## Projects

### Smartphone-based vGRF Estimation & KOA Screening

- Category: MACHINE LEARNING
- Summary: Smartphone gait video → vGRF estimation → KOA screening.
- Overview: A lightweight biomechanical screening system that estimates vertical ground reaction force from smartphone gait video, then uses derived gait features to support KOA screening.
- Results: 451 participants; R² ≈ 0.96 ± 0.01 for vGRF estimation; AUC ≈ 0.70 for KOA screening.
- Process: Capture Gait; Extract Motion; Estimate vGRF; Screen KOA.
- Contribution: Built and evaluated the workflow from smartphone video and force-plate alignment through pose estimation, vGRF modelling, feature extraction and KOA classification.
- Methods and tools: BlazePose; deep-learning model comparison; Random Forest; smartphone video + force-plate data.

### MediSim — LLM Medical Diagnosis Simulation System

- Category: LLM APPLICATIONS
- Summary: A guided virtual-patient experience for practising clinical reasoning.
- Overview: A virtual-patient system that lets users practise consultation, test selection, diagnosis and review in one guided workflow.
- Contribution: Designed the case structure and connected patient personas, text and voice consultation, dynamic tests, diagnosis validation and review records across local and API-based LLMs.
- Methods and tools: LLM Applications; Ollama; text / voice interaction; structured clinical cases.
- Public workflow: Virtual-patient generation; consultation dialogue with text / voice support; diagnosis and review loop.

### Video-based Real-time Fall Detection

- Category: COMPUTER VISION
- Summary: Real-time video monitoring · 98.81% test accuracy.
- Overview: A real-time fall-detection system that continuously monitors video, identifies fall events and triggers an immediate alert.
- Results: 98.81% fall-detection test accuracy; real-time fall-state alert output.
- Process: Video Input; Pose Estimation; Temporal Motion; Fall Classification; Real-time Alert.
- Contribution: Built the end-to-end real-time detection workflow, engineered pose-based temporal features, compared multiple sequence-model architectures and integrated the final classifier into a live alerting pipeline.
- Public methods and tools: MediaPipe Pose; temporal feature extraction; 1D CNN / RNN / BiLSTM / CNN–Transformer.
- Status: [WAITING FOR ORIGINAL SOURCE] for any additional claim about the final, best or deployed model.

### EmoPet — EEG Emotion Recognition & Interactive AI Companion

- Category: AI SYSTEMS
- Summary: Turning EEG signals into an interactive desktop companion.
- Overview: An interactive desktop companion that reads EEG signals, recognises emotional states and responds through a lightweight AI character.
- Results: 78.1% EEG emotion-recognition accuracy; public workflow text also shows ROC-AUC 0.8314.
- Contribution: Connected signal filtering, STFT and wavelet preprocessing, CNN-GRU / CNN-LSTM models, negative-emotion detection, desktop-pet responses and optional local Ollama conversation.
- Methods and tools: EEG signal processing; STFT / wavelet denoising; CNN-GRU / CNN-LSTM; Ollama.

### ParkinCare — Gamified Parkinson’s Screening System

- Category: AI SYSTEMS
- Summary: Gamified screening · AI + software + custom hardware.
- Overview: A gamified Parkinson’s screening system that lets users complete multiple motor and cognitive assessments through one interactive experience.
- Results: 95.83% spiral-drawing classification accuracy; Best Engineered Product Award.
- User experience: Login; Play & Assess; Multi-modal Measurement; AI & Sensor Analysis; Screening Result.
- Contribution: Integrated the Unity-based game flow with AI image classification, RFID user identification and custom Arduino/HX711 sensing hardware. Implemented drawing, grip-strength, reaction-time and memory challenges within the same workflow.
- Methods and tools: ResNet-based spiral classification; Unity; Arduino; HX711; RFID; Drawing; Grip Strength; Reaction Time; Memory.

### Colon Gland Segmentation — Histopathology Image Analysis

- Category: COMPUTER VISION
- Summary: Comparing segmentation models for medical-image analysis.
- Overview: An image-segmentation project that automates colon-gland boundary extraction from histopathology images to make tissue structures easier to analyse.
- Result: >0.90 for AUC · Dice · pixel accuracy.
- Contribution: Built the evaluation workflow from input images and ground-truth masks through predicted masks, model comparison and segmentation metrics.
- Methods and tools: U-Net; Attention U-Net; Swin U-Net; V-Net.

### Adaptive Edge–Cloud AI Scheduling for AIoT

- Category: AI SYSTEMS
- Summary: Deploying AI effectively under real-world computing constraints.
- Overview: A resource-aware AIoT framework designed to make AI models practical on devices with limited computing resources.
- Scope: AIoT; Edge–cloud scheduling logic.
- Process: Receive AI workload; Evaluate deployment conditions; Select compute location; Execute efficiently.
- Contribution: Designed an adaptive scheduling concept for deploying AI workloads across edge and cloud resources, focusing on how runtime constraints guide where each incoming task should run.
- Methods and tools: AI Systems; incoming AI workload; scheduler decision; edge execution / cloud offloading.

## Research and awards

- WCSST 2025 is publicly presented as first-author research and linked to a PDF.
- The public site lists WCSST 2025 separately from Project 01; do not merge their participant counts, datasets, models or metrics.
- Publicly named biomechanics method: BlazePose. OpenPose is not included because it is not visible on the current site.
- Publicly named biosignal experience: EEG and EMG. ECG is not included because it is not visible on the current site.
- Awards: Dean’s List; WCSST 2025 first-author research; Brain Science Research Third Prize · English Group; ParkinCare Best Engineered Product Award.

## Public skills and tools

- Hero skills: Machine Learning; Applied AI; Data Automation.
- Finance skills: Power BI (developing); Bloomberg; financial statement analysis; credit rating research; counterparty risk monitoring; ALM gap analysis; scenario analysis.
- Publicly named tools/methods: Python; MATLAB; BlazePose; MediaPipe Pose; Random Forest; Ollama; LLM Applications; EEG; STFT; wavelet denoising; CNN-GRU; CNN-LSTM; ResNet; Unity; RFID; Arduino; HX711; U-Net; Attention U-Net; Swin U-Net; V-Net; OpenSim; C3D; EMG; fNIRS; HbO; HbR; HbT.
- The public site shows local and API-based LLMs for MediSim and local Ollama conversation for EmoPet. It does not disclose additional personal provider experimentation details, so those are not included here.

## Reading and learning

- Section: Reading & Learning
- Supporting copy: Ideas and skills I’m currently exploring beyond the classroom.
- Principles of Economics — Macroeconomics, N. Gregory Mankiw: reading note about inflation, growth, policy and how the broader economy works.
- Principles of Economics — Microeconomics, N. Gregory Mankiw: reading note about incentives, market behavior and economic decisions.
- SQL in 10 Minutes, Ben Forta: practical refresher for database basics and day-to-day querying skills.
- Public SQL topics: SQL; Databases; Data Skills.

## Photography and Beyond Work

- Genevieve is publicly presented primarily as a Photography Content Creator focused on portrait photography content around people, atmosphere and city life.
- Travel photographs are explicitly presented as a separate visual diary / Travel Notes section.
- Public audience figures: 3.5K+ followers · 74K+ likes & saves.
- There are 08 public travel-note works: Under Golden Eaves; Between Blue Ridges; A Window of Gold; A Field of Gold; Green Slopes, Quiet Pines; Winter Light, Bare Branches; Petals Along the Line; Where Water Meets Snow.
- Public personal line: A few things I notice when I’m not looking at a dataset.

## Contact and public links

- Email copy action: genevieveyeung@gmail.com
- Phone copy action: +852 6080 4041
- LinkedIn: https://www.linkedin.com/in/siu-kwun-yeung-114b4b2b7
- JobsDB: https://hk.jobsdb.com/profiles/siukwun-yeung-bstvmqtfcs
- WCSST paper: https://genevieveyeung.pages.dev/research/wcsst-2025-vgrf-koa.pdf
- Photography profile: https://www.xiaohongshu.com/user/profile/5c28979b000000000501f290?xsec_token=YBJHKc3JttUBchJqVZsD8jlf8UoWTUV-lOVtUkcim0Q9E=&xsec_source=app_share&xhsshare=WeixinSession&appuid=5c28979b000000000501f290&apptime=1786347824&share_id=83aeb314271c4afda9808224638087ec

## Localization notes

- EN, zh-CN and zh-HK expose the same public work entries, dates, organizations, projects, education facts, metrics and links.
- The CLAIRE title is inconsistent across locales: English says “Biomechanics Data Science / R&D Intern”, while the Chinese versions say “临床 AI 研究与开发实习生” / “臨床 AI 研究與開發實習生”. Do not silently choose between them; report the wording shown for the selected locale.
- Chinese education wording preserves the BSc and Secondary Major hierarchy: 生物医学工程理学士 / 生物醫學工程理學士; 第二专业 / 第二專業.
- Chinese versions use different natural translations for headings and UI, while project names and technical acronyms remain recognizable.

## Public disclosure boundary

More detailed internship task information exists in private source material but is intentionally excluded. The chatbot must not reconstruct or reveal it. If a question requires details beyond the work entries above, use the restricted-answer response from the rules at the top of this file.
