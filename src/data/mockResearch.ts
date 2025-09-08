import { ResearchResult } from "@/types/research";

export const mockResearchResults: ResearchResult[] = [
  {
    id: "1",
    title: "AI Reduces Medical Diagnosis Time by 67% in Major Study",
    source: "Nature Medicine",
    credibility: "High",
    date: "2024-08-15",
    summary: "Revolutionary AI system shows unprecedented accuracy in early disease detection, combining machine learning with medical imaging to achieve 98.5% diagnostic accuracy while reducing analysis time from hours to minutes. The study involved 50,000 patients across 12 major hospitals.",
    url: "https://nature.com/articles/ai-healthcare-2024",
    author: "Dr. Sarah Chen, MD PhD",
    readTime: 8,
    category: "Healthcare",
    isBookmarked: false
  },
  {
    id: "2", 
    title: "Robot-Assisted Surgery Achieves 98% Success Rate",
    source: "Medical Robotics Journal",
    credibility: "High",
    date: "2024-07-22",
    summary: "Latest surgical robots demonstrate superior precision and patient outcomes in cardiac procedures. The Da Vinci XI system with AI integration shows remarkable improvement in minimally invasive surgeries, reducing recovery time by 40% and complications by 65%.",
    url: "https://medrobotics.com/surgery-success-2024",
    author: "Prof. Michael Rodriguez",
    readTime: 12,
    category: "Medical Technology",
    isBookmarked: true
  },
  {
    id: "3",
    title: "Machine Learning Predicts Alzheimer's 10 Years Early",
    source: "Science Translational Medicine",
    credibility: "High", 
    date: "2024-08-01",
    summary: "Breakthrough algorithm analyzes brain scans and biomarkers to predict Alzheimer's disease with 94% accuracy up to 10 years before symptoms appear. This early detection could revolutionize treatment strategies and patient care protocols worldwide.",
    url: "https://stm.sciencemag.org/alzheimers-prediction-2024",
    author: "Dr. Lisa Wang, PhD",
    readTime: 15,
    category: "Neuroscience",
    isBookmarked: false
  },
  {
    id: "4",
    title: "Telemedicine Platform Reduces Healthcare Costs by 45%",
    source: "Health Economics Review",
    credibility: "Medium",
    date: "2024-07-30",
    summary: "Comprehensive analysis of telemedicine implementation across rural communities shows significant cost reduction and improved patient access. The platform handles 85% of routine consultations remotely while maintaining high satisfaction rates.",
    url: "https://healtheconomics.com/telemedicine-costs-2024",
    author: "Dr. James Thompson",
    readTime: 10,
    category: "Digital Health",
    isBookmarked: false
  },
  {
    id: "5",
    title: "AI Drug Discovery Accelerates Cancer Treatment Development",
    source: "Nature Biotechnology",
    credibility: "High",
    date: "2024-08-10",
    summary: "Artificial intelligence reduces drug discovery timeline from 10 years to 18 months for novel cancer therapeutics. The platform identified 12 promising compounds currently in Phase II trials, showing remarkable efficacy against resistant tumor types.",
    url: "https://nature.com/biotech/ai-drug-discovery-2024",
    author: "Dr. Amanda Foster, PhD",
    readTime: 14,
    category: "Pharmaceuticals",
    isBookmarked: true
  },
  {
    id: "6",
    title: "Wearable Devices Monitor Mental Health in Real-Time",
    source: "Digital Health Today",
    credibility: "Medium",
    date: "2024-07-25",
    summary: "Next-generation wearables track physiological markers to predict anxiety and depression episodes. Early intervention protocols based on this data show 70% improvement in patient outcomes and reduced hospitalization rates.",
    url: "https://digitalhealthtoday.com/wearables-mental-health-2024",
    author: "Dr. Robert Kim",
    readTime: 9,
    category: "Mental Health Tech",
    isBookmarked: false
  },
  {
    id: "7",
    title: "Gene Therapy Shows Promise for Inherited Blindness",
    source: "The Lancet",
    credibility: "High",
    date: "2024-08-05",
    summary: "Clinical trial results demonstrate successful vision restoration in 85% of patients with Leber congenital amaurosis using CRISPR-based gene therapy. The treatment addresses genetic mutations at the source, offering permanent vision improvement.",
    url: "https://thelancet.com/gene-therapy-blindness-2024",
    author: "Prof. Catherine Miller, MD",
    readTime: 11,
    category: "Gene Therapy",
    isBookmarked: false
  },
  {
    id: "8",
    title: "Virtual Reality Therapy Reduces PTSD Symptoms by 60%",
    source: "Journal of Medical Internet Research",
    credibility: "Medium",
    date: "2024-07-18",
    summary: "Immersive VR environments combined with cognitive behavioral therapy show superior results compared to traditional treatment methods. Veterans and trauma survivors report significant symptom reduction after 8-week treatment protocols.",
    url: "https://jmir.org/vr-ptsd-therapy-2024",
    author: "Dr. Maria Gonzalez, PhD",
    readTime: 13,
    category: "Mental Health",
    isBookmarked: false
  },
  {
    id: "9",
    title: "3D-Printed Organs Successfully Transplanted in Human Trials",
    source: "Regenerative Medicine",
    credibility: "High",
    date: "2024-08-12",
    summary: "First successful transplant of 3D-printed liver tissue marks breakthrough in regenerative medicine. The bioprinted organ shows full integration with patient's existing liver function, opening new possibilities for organ shortage solutions.",
    url: "https://regenmed.com/3d-organs-transplant-2024",
    author: "Dr. Steven Park, MD PhD",
    readTime: 16,
    category: "Regenerative Medicine",
    isBookmarked: true
  },
  {
    id: "10",
    title: "Smartphone App Detects COVID-19 from Voice Analysis",
    source: "IEEE Engineering in Medicine",
    credibility: "Medium",
    date: "2024-07-20",
    summary: "Machine learning algorithm analyzes voice patterns to detect COVID-19 infection with 89% accuracy. The non-invasive screening method could revolutionize public health monitoring and early outbreak detection in communities.",
    url: "https://ieee.org/voice-covid-detection-2024",
    author: "Dr. Alex Chen, PhD",
    readTime: 7,
    category: "Public Health Tech",
    isBookmarked: false
  }
];

export const searchSuggestions = [
  "AI in Healthcare 2024",
  "Machine Learning Medical Diagnosis",
  "Telemedicine Cost Analysis",
  "Robot Surgery Success Rates",
  "Gene Therapy Clinical Trials",
  "Mental Health VR Treatment",
  "3D Printed Organs Research",
  "Wearable Health Monitoring",
  "Drug Discovery AI Acceleration",
  "Digital Health Innovation"
];