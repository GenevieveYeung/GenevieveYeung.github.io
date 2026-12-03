export const contactDetails = {
  email: "genevieveyeung@gmail.com",
  phone: "+852 6080 4041",
} as const;

export const links = {
  email: `mailto:${contactDetails.email}`,
  phone: `tel:${contactDetails.phone.replace(/\s+/g, "")}`,
  linkedin: "https://www.linkedin.com/in/siu-kwun-yeung-114b4b2b7",
  github: "https://github.com/HelloWorld2333666",
  jobsdb: "https://hk.jobsdb.com/profiles/siukwun-yeung-bstvmqtfcs",
  xiaohongshu: "https://www.xiaohongshu.com/user/profile/5c28979b000000000501f290?xsec_token=YBJHKc3JttUBchJqVZsD8jlf8UoWTUV-lOVtUkcim0Q9E=&xsec_source=app_share&xhsshare=WeixinSession&appuid=5c28979b000000000501f290&apptime=1786347824&share_id=83aeb314271c4afda9808224638087ec",
};

export const profile = {
  name: "Genevieve Yeung",
  location: "Hong Kong",
  origin: "Canada",
  yearsInHongKong: "4 years in Hong Kong",
  languages: ["English", "Cantonese", "Mandarin"],
};

export const professionalExperience = [
  { period: "May 2026 — Aug 2026", role: "Risk Management Summer Intern", org: "The Hong Kong Mortgage Corporation Limited", featured: true, bullets: ["Re-engineered legacy Excel/VBA-based portfolio reporting in Python, integrating Project, Deal, Draw Record and Front-end Record data to automate exposure analysis, risk/return calculations, monthly movement tracking and standardised reporting.", "Supported portfolio credit-risk monitoring across exposure, internal ratings, credit-risk status and Stage 1 Expected Credit Loss (ECL), with monthly tracking of rating and risk-status movements.", "Supported annual counterparty credit reviews by comparing internal and external ratings, reviewing key rating drivers, and updating financial and limit-basis information from annual reports and supporting documents.", "Supported asset–liability management (ALM) analysis by comparing asset and liability weighted-average lives under base and adverse scenarios and assessing implications for reinvestment, liquidity and interest-rate risk."] },
];

export const hkmcWorkstreams = [
  { label: "A", title: "Portfolio / Excel reporting", detail: "standardized reports · monthly change tracking · Excel outputs", icon: "sheet" },
  { label: "B", title: "PDF cash-flow + loan positions", detail: "PDF extraction · matching · payment fields · exception filtering", icon: "pdf" },
  { label: "C", title: "Word report automation", detail: "content migration · section matching · compare / tracked-change output", icon: "word" },
  { label: "D", title: "Presentation automation", detail: "Codex-assisted edits · screenshot interpretation · slide QA", icon: "slides" },
  { label: "E", title: "Validation + reconciliation", detail: "duplicate detection · consistency checks · manual-result reconciliation", icon: "check" },
  { label: "F", title: "Risk research + analysis", detail: "counterparty · reinsurance · credit · ALM · GCC sovereign risk", icon: "chart" },
];

export const researchDataExperience = [
  { period: "Jun 2025 — Aug 2025", role: "Biomedical Data Analysis Intern", org: "Hong Kong Society for the Blind", tag: "fNIRS · scientific software", bullets: ["Developed a Python desktop GUI to automate single-file and batch fNIRS data processing, including configurable preprocessing and HbO/HbR/HbT extraction.", "Performed signal processing and statistical analysis on fNIRS data using band-pass filtering, t-tests and Pearson correlation, with brain-connectivity visualisation."] },
  { period: "Sep 2024 — Aug 2025", role: "AI Biomechanics Student Assistant", org: "The Hong Kong Polytechnic University", tag: "smartphone gait AI · imaging", bullets: ["Developed a computer-vision and time-series deep-learning pipeline using BlazePose and six deep learning architectures to estimate biomechanical outputs from 23 participants and 146 smartphone videos; CNN–LSTM model achieved R² = 0.86 ± 0.08 and supported a first-author WCSST 2025 paper.", "Developed and evaluated CNN-based image classification models to distinguish knee osteoarthritis from non-osteoarthritis in X-ray images, including image cleaning and preprocessing."] },
  { period: "May 2024 — Jul 2024", role: "Biomechanics Data Science / R&D Intern", org: "CLAIRE Clinical AI Research Limited", tag: "scientific computing", bullets: ["Processed and analysed EMG data for biomechanical assessment, including signal preparation and interpretation of muscle-activity patterns.", "Used OpenSim with C3D and force-plate data to investigate biomechanical model/data inconsistencies and derive interpretable joint-loading and gait-analysis outputs.", "Developed Python- and MATLAB-based workflows for biomechanical data processing and quantitative analysis across experimental datasets."] },
];

export const otherExperience = [
  { period: "Jul 2024 — Aug 2024", role: "AI Medical Image Annotator", org: "The Hong Kong Polytechnic University", tag: "dataset quality", bullets: ["Identified target objects in 2D medical images and applied class annotations", "Organised datasets and checked for missing labels, incorrect labels, and annotation consistency", "Prepared higher-quality training data for downstream image-recognition work"] },
  { period: "Mar 2023 — Mar 2025", role: "Clinical Data Collection Assistant", org: "The Hong Kong Polytechnic University", tag: "clinical research", bullets: ["Collected and recorded scoliosis data for research, contributing to a vital database."] },
];

export const education = [
  { period: "Sep 2026 — Expected 2027", institution: "HKUST", degree: "MSc Artificial Intelligence", note: "Current / upcoming postgraduate education" },
  { period: "Aug 2022 — Jul 2026", institution: "The Hong Kong Polytechnic University", degree: "BSc Biomedical Engineering", note: "Secondary Major: Artificial Intelligence & Data Analytics · GPA 3.67 / 4.30" },
];

export const recognition = [
  { label: "First-author research", value: "WCSST 2025", detail: "Harnessing Smartphone Videos for Ground Reaction Force Estimation in Walking: A Deep Learning Approach · 23 participants · 146 smartphone videos · six architectures" },
  { label: "Brain science research", value: "Third Prize · English Group", detail: "5th Guangdong–Hong Kong–Macao Greater Bay Area Brain Science Forum / related academic salon, for fNIRS swallowing research" },
  { label: "Academic recognition", value: "Dean’s List", detail: "2023–2024 · 2024–2025" },
  { label: "Project recognition", value: "Best Engineered Product Award", detail: "ParkinCare" },
];

export const capabilities = [
  ["Data analysis", "pandas · NumPy · SciPy", "financial portfolio data", "scientific data · biosignals", "clinical data · multimodal datasets"],
  ["Data processing", "cleaning · preprocessing", "transformation · integration", "batch processing", "Python GUI workflows"],
  ["Data quality", "validation · reconciliation", "duplicate detection", "exception checking", "annotation QA · consistency checks"],
  ["Scientific analysis", "Pearson correlation", "PCA · signal filtering", "STFT · functional connectivity", "biomechanics pipelines"],
  ["Data automation", "OpenPyXL · Excel", "Word · PDF", "reporting workflows", "formatted output generation"],
  ["Machine learning", "PyTorch · scikit-learn", "CNN · RNN · LSTM · GRU", "Transformers", "model evaluation"],
];

export const beyondWork = { title: "Photography Content Creator", org: "Xiaohongshu", period: "May 2022 — Present", bullets: ["Independent photography and photo editing", "Content planning and account operation", "Approximately 3,550+ followers and 74,000+ likes / saves without paid promotion", "Iterative content improvement based on audience response"] };
