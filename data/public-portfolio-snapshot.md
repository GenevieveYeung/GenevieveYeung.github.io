# Public Portfolio Snapshot

Audited source: https://genevieveyeung.pages.dev/

Audit basis: the rendered public website in a real browser at 1440 × 900 and 390 × 844, including language switching, work/project accordions, credential modals, reading cards, artwork controls, and public links. This snapshot records only information a normal visitor can see through the website UI.

## Identity

- Name: Genevieve Yeung
- Portfolio title: Genevieve Yeung — Applied AI Engineer
- Base: Hong Kong

## Hero

- Headline: AI engineer, researcher & curious builder.
- Location line: Based in Hong Kong.
- Positioning: I build practical AI and data systems across financial risk, healthcare and applied research.
- Public metadata: Hong Kong · English / Cantonese / Mandarin
- Academic path shown in the Hero: BSc Biomedical Engineering → Secondary Major in Artificial Intelligence & Data Analytics → MSc Artificial Intelligence
- Selected technical skills shown: Machine Learning; Applied AI; Data Automation

## Education

### The Hong Kong Polytechnic University / PolyU

- Public institution label: POLYU
- Dates: Aug 2022 – Jun 2026
- Degree: BSc Biomedical Engineering
- Institution: The Hong Kong Polytechnic University
- Secondary major: Artificial Intelligence & Data Analytics
- Honours: First Class Honours
- GPA: 3.67 / 4.30
- Public action: View degree credential
- Public credential modal: POLYU DEGREE CREDENTIAL; BSc Biomedical Engineering · Artificial Intelligence & Data Analytics · First Class Honours

### The Hong Kong University of Science and Technology / HKUST

- Public institution label: HKUST
- Dates: Sep 2026 – Expected 2027
- Degree: MSc Artificial Intelligence
- Institution: The Hong Kong University of Science and Technology

### Undergraduate recognition associated with PolyU

- Dean’s List — 2023–24 · 2024–25
- WCSST 2025 — First-author Research
- Public paper link: Read the WCSST 2025 paper ↗ — `/research/wcsst-2025-vgrf-koa.pdf`
- Brain Science Research — Third Prize · English Group
- Public award modal: BRAIN SCIENCE RESEARCH; Third Prize · English Group
- ParkinCare — Best Engineered Product Award
- Public award modal: Best Engineered Product Award; ParkinCare · Service-learning Project Exhibition · 16 April 2025

## Work Experience

Only the following six entries and the text shown after opening their accordions are public on the current website.

### Risk Management Summer Intern

- Public title: Risk Management Summer Intern
- Organization: The Hong Kong Mortgage Corporation Limited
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

### Biomedical Data Analysis Intern

- Public title: Biomedical Data Analysis Intern
- Organization: Hong Kong Society for the Blind
- Dates: Jun 2025 – Aug 2025
- Public descriptor: BIOMEDICAL DATA
- Public text:
  - Developed a Python desktop GUI to automate single-file and batch fNIRS data processing, including configurable preprocessing and HbO/HbR/HbT extraction.
  - Performed signal processing and statistical analysis on fNIRS data using band-pass filtering, t-tests and Pearson correlation, with brain-connectivity visualisation.

### AI Biomechanics Student Assistant

- Public title: AI Biomechanics Student Assistant
- Organization: The Hong Kong Polytechnic University
- Dates: Sep 2024 – Aug 2025
- Public descriptor: ML RESEARCH
- Public text:
  - Developed a computer-vision and time-series deep-learning pipeline using BlazePose and six deep learning architectures to estimate biomechanical outputs from 23 participants and 146 smartphone videos; CNN–LSTM model achieved R² = 0.86 ± 0.08 and supported a first-author WCSST 2025 paper.
  - Developed and evaluated CNN-based image classification models to distinguish knee osteoarthritis from non-osteoarthritis in X-ray images, including image cleaning and preprocessing.

### AI Medical Image Annotator

- Public title: AI Medical Image Annotator
- Organization: The Hong Kong Polytechnic University
- Dates: Jul 2024 – Aug 2024
- Public descriptor: DATASET QUALITY
- Public text:
  - Identified target objects in 2D medical images and applied class annotations.
  - Organised datasets and checked for missing labels, incorrect labels, and annotation consistency.
  - Prepared higher-quality training data for downstream image-recognition work.

### Biomechanics Data Science / R&D Intern

- Public title: Biomechanics Data Science / R&D Intern
- Organization: CLAIRE Clinical AI Research Limited
- Dates: May 2024 – Jul 2024
- Public descriptor: BIOMECHANICS
- Public text:
  - Processed and analysed EMG data for biomechanical assessment, including signal preparation and interpretation of muscle-activity patterns.
  - Used OpenSim with C3D and force-plate data to investigate biomechanical model/data inconsistencies and derive interpretable joint-loading and gait-analysis outputs.
  - Developed Python- and MATLAB-based workflows for biomechanical data processing and quantitative analysis across experimental datasets.

### Clinical Data Collection Assistant

- Public title: Clinical Data Collection Assistant
- Organization: The Hong Kong Polytechnic University
- Dates: Mar 2023 – Mar 2025
- Public descriptor: CLINICAL RESEARCH
- Public text:
  - Collected and recorded scoliosis data for research, contributing to a vital database.

## Projects

The public Projects section has five filters: ALL; MACHINE LEARNING; COMPUTER VISION; LLM APPLICATIONS; AI SYSTEMS.

### 01 — Smartphone-based vGRF Estimation & KOA Screening

- Public category: MACHINE LEARNING
- Header summary: Smartphone gait video → vGRF estimation → KOA screening
- Public overview: A lightweight biomechanical screening system that estimates vertical ground reaction force from smartphone gait video, then uses derived gait features to support KOA screening.
- Public results: 451 participants — Paired smartphone video and force-plate dataset; R² ≈ 0.96 ± 0.01 — vGRF estimation; AUC ≈ 0.70 — KOA screening
- Public process: Capture Gait; Extract Motion; Estimate vGRF; Screen KOA
- Public contribution: Built and evaluated the workflow from smartphone video and force-plate alignment through pose estimation, vGRF modelling, feature extraction and KOA classification.
- Public methods and tools: BlazePose; deep-learning model comparison; Random Forest; smartphone video + force-plate data

### 02 — MediSim — LLM Medical Diagnosis Simulation System

- Public category: LLM APPLICATIONS
- Header summary: A guided virtual-patient experience for practising clinical reasoning
- Public overview: A virtual-patient system that lets users practise consultation, test selection, diagnosis and review in one guided workflow.
- Public result/scope: LLM workflow; Virtual-patient diagnosis simulation
- Public contribution: Designed the case structure and connected patient personas, text and voice consultation, dynamic tests, diagnosis validation and review records across local and API-based LLMs.
- Public methods and tools: LLM Applications; Ollama; text / voice interaction; structured clinical cases
- Public workflow labels: Virtual-patient generation; Consultation dialogue with text / voice support; Diagnosis and review loop

### 03 — Video-based Real-time Fall Detection

- Public category: COMPUTER VISION
- Header summary: Real-time video monitoring · 98.81% test accuracy
- Public overview: A real-time fall-detection system that continuously monitors video, identifies fall events and triggers an immediate alert.
- Public results: 98.81% — Fall-detection test accuracy; Real-time — Fall-state alert output
- Public process: Video Input; Pose Estimation; Temporal Motion; Fall Classification; Real-time Alert
- Public contribution: Built the end-to-end real-time detection workflow, engineered pose-based temporal features, compared multiple sequence-model architectures and integrated the final classifier into a live alerting pipeline.
- Public methods and tools: MediaPipe Pose; temporal feature extraction; 1D CNN / RNN / BiLSTM / CNN–Transformer
- Source status: [WAITING FOR ORIGINAL SOURCE] before making any additional claim about a final, best, deployed, Random Forest, LSTM, or CNN–Transformer model.

### 04 — EmoPet — EEG Emotion Recognition & Interactive AI Companion

- Public category: AI SYSTEMS
- Header summary: Turning EEG signals into an interactive desktop companion
- Public overview: An interactive desktop companion that reads EEG signals, recognises emotional states and responds through a lightweight AI character.
- Public result: 78.1% — EEG emotion-recognition accuracy; public workflow text also shows ROC-AUC 0.8314
- Public contribution: Connected signal filtering, STFT and wavelet preprocessing, CNN-GRU / CNN-LSTM models, negative-emotion detection, desktop-pet responses and optional local Ollama conversation.
- Public methods and tools: EEG signal processing; STFT / wavelet denoising; CNN-GRU / CNN-LSTM; Ollama
- Public workflow labels: EEG monitoring and emotion recognition; 78.1% accuracy · ROC-AUC 0.8314; Local Ollama conversation support

### 05 — ParkinCare — Gamified Parkinson’s Screening System

- Public category: AI SYSTEMS
- Header summary: Gamified screening · AI + software + custom hardware
- Public overview: A gamified Parkinson’s screening system that lets users complete multiple motor and cognitive assessments through one interactive experience.
- Public results: 95.83% — Spiral-drawing classification accuracy; Awarded — Best Engineered Product Award
- Public user experience: Login; Play & Assess; Multi-modal Measurement; AI & Sensor Analysis; Screening Result
- Public contribution: Integrated the Unity-based game flow with AI image classification, RFID user identification and custom Arduino/HX711 sensing hardware. Implemented drawing, grip-strength, reaction-time and memory challenges within the same workflow.
- Public methods and tools: AI: ResNet-based spiral classification; Software: Unity; Hardware: Arduino · HX711 · RFID; Tasks: Drawing · Grip Strength · Reaction Time · Memory

### 06 — Colon Gland Segmentation — Histopathology Image Analysis

- Public category: COMPUTER VISION
- Header summary: Comparing segmentation models for medical-image analysis
- Public overview: An image-segmentation project that automates colon-gland boundary extraction from histopathology images to make tissue structures easier to analyse.
- Public result: >0.90 — AUC · Dice · pixel accuracy
- Public contribution: Built the evaluation workflow from input images and ground-truth masks through predicted masks, model comparison and segmentation metrics.
- Public methods and tools: U-Net; Attention U-Net; Swin U-Net; V-Net
- Public workflow labels: Histopathology image segmentation; Input image / ground-truth / predicted-mask comparison; U-Net · Attention U-Net · Swin U-Net · V-Net

### 07 — Adaptive Edge–Cloud AI Scheduling for AIoT

- Public category: AI SYSTEMS
- Header summary: Deploying AI effectively under real-world computing constraints
- Public overview: A resource-aware AIoT framework designed to make AI models practical on devices with limited computing resources.
- Public scope: AIoT; Edge–cloud scheduling logic
- Public process: Receive AI workload; Evaluate deployment conditions; Select compute location; Execute efficiently
- Public contribution: Designed an adaptive scheduling concept for deploying AI workloads across edge and cloud resources, focusing on how runtime constraints guide where each incoming task should run.
- Public methods and tools: AI Systems; incoming AI workload; scheduler decision; edge execution / cloud offloading
- Public workflow labels: Incoming AI task; Edge / cloud scheduling decision; Practical AIoT deployment concept

## Research

- WCSST 2025 is shown in the Academic Journey as FIRST-AUTHOR RESEARCH and is linked to a public PDF at `/research/wcsst-2025-vgrf-koa.pdf`.
- The public website separately lists the vGRF / KOA project as Project 01 and WCSST 2025 as an undergraduate recognition. The site does not state that they are the same dataset or experiment.
- The public website visibly names BlazePose in the AI Biomechanics Student Assistant entry and in Project 01. It does not publicly mention OpenPose.
- The public website visibly names EEG in EmoPet and EMG in the CLAIRE entry. It does not publicly mention ECG.

## Awards

- Dean’s List — 2023–24 · 2024–25
- WCSST 2025 — First-author Research
- Third Prize · English Group — Brain Science Research
- Best Engineered Product Award — ParkinCare

## Skills

The Hero explicitly shows Machine Learning, Applied AI and Data Automation. Project detail panels publicly show the following methods and tools:

- Finance: Power BI (developing); Bloomberg; financial statement analysis; credit rating research; counterparty risk monitoring; ALM gap analysis; scenario analysis
- BlazePose; MediaPipe Pose; Random Forest
- LLM Applications; Ollama; text / voice interaction; structured clinical cases
- EEG signal processing; STFT / wavelet denoising; CNN-GRU / CNN-LSTM
- ResNet-based spiral classification; Unity; Arduino; HX711; RFID
- U-Net; Attention U-Net; Swin U-Net; V-Net
- AI workloads; scheduler decisions; edge execution / cloud offloading
- Python; MATLAB; OpenSim; C3D; EMG; fNIRS; HbO; HbR; HbT

## Languages

- Hero metadata publicly shows English / Cantonese / Mandarin.
- The user has explicitly approved Cantonese as Fluent for the chatbot knowledge base; this is a knowledge-base fact, not a new website claim.

## Reading & Learning

- Section heading: Reading & Learning
- Supporting line: Ideas and skills I’m currently exploring beyond the classroom.
- Section description: A small reading list for self-directed learning, alongside the work shown above.
- Principles of Economics — Macroeconomics; author: N. Gregory Mankiw; note: I’m reading this to build a clearer understanding of inflation, growth, policy, and how the broader economy works.
- Principles of Economics — Microeconomics; author: N. Gregory Mankiw; note: I’m reading this to strengthen my foundation in incentives, market behavior, and the logic behind economic decisions.
- SQL in 10 Minutes; author: Ben Forta; note: I use this as a practical refresher for database basics and day-to-day querying skills.
- Public SQL topics: SQL; Databases; Data Skills

## Photography / Beyond Work

- Heading: Portrait photography & visual stories.
- Description: I create portrait photography content around people, atmosphere and city life. Travel photographs become a separate visual diary: small studies to keep from the road.
- Public creator label: Photography Content Creator
- Public audience figures: 3.5K+ followers · 74K+ likes & saves
- Public distinction: portrait photography content is the creator activity; travel photographs are presented as a separate visual diary.
- Public link label: View photography profile ↗
- Travel section: Travel Notes; Small visual studies from the road; 08 works
- Public artwork titles: Under Golden Eaves; Between Blue Ridges; A Window of Gold; A Field of Gold; Green Slopes, Quiet Pines; Winter Light, Bare Branches; Petals Along the Line; Where Water Meets Snow
- Public note: A few things I notice when I’m not looking at a dataset.
- Public interactive element: artwork lightbox / enlargement

## Contact

- Public contact actions: Email me; Call me; LinkedIn; JobsDB
- Public email copy action value: genevieveyeung@gmail.com
- Public phone copy action value: +852 6080 4041
- Public profile links: LinkedIn and JobsDB

## Public Links

- Portfolio: https://genevieveyeung.pages.dev/
- LinkedIn: https://www.linkedin.com/in/siu-kwun-yeung-114b4b2b7
- JobsDB: https://hk.jobsdb.com/profiles/siukwun-yeung-bstvmqtfcs
- WCSST PDF: https://genevieveyeung.pages.dev/research/wcsst-2025-vgrf-koa.pdf
- Photography profile: https://www.xiaohongshu.com/user/profile/5c28979b000000000501f290?xsec_token=YBJHKc3JttUBchJqVZsD8jlf8UoWTUV-lOVtUkcim0Q9E=&xsec_source=app_share&xhsshare=WeixinSession&appuid=5c28979b000000000501f290&apptime=1786347824&share_id=83aeb314271c4afda9808224638087ec

## Language-Version Differences

- EN, zh-CN and zh-HK all expose the same six work entries, dates, organizations, project set, education facts, metrics and public links.
- The website translates the PolyU degree as 生物医学工程理学士 / 生物醫學工程理學士 and the secondary major as 第二专业 / 第二專業; these preserve the English degree hierarchy.
- The website translates Cantonese as 粤语 / 廣東話 and the Hero continues to show English / Cantonese / Mandarin.
- The CLAIRE role title is not semantically identical across locales: EN displays “Biomechanics Data Science / R&D Intern”, while zh-CN displays “临床 AI 研究与开发实习生” and zh-HK displays “臨床 AI 研究與開發實習生”. This is recorded as a website inconsistency, not silently reconciled in the chatbot knowledge.
- The Chinese versions retain project names such as MediSim, EmoPet, ParkinCare, WCSST 2025 and SQL in 10 Minutes in English or hybrid form.

## Items Not Publicly Disclosed

- More detailed internship task information exists in private source material but is intentionally excluded from the public knowledge base.
- Private CVs, reports, internal documents, unpublished datasets and prior drafts are not used as public chatbot sources.
- Personal LLM experimentation details not shown in the current website are excluded.
- OpenPose, ECG and any other experience not shown in the current website are excluded.
- No claim about a final or best Fall Detection model is added pending the original source.

## Website Issues Found

- The CLAIRE role title differs between English and the two Chinese versions, as noted above.
- The Chinese UI still exposes some English accessibility text for the interactive paper cat and some artwork/brand labels; this audit does not change the website.
- The browser reported one console error during the audited page snapshots; the page rendered and no additional website change was made to investigate it.
