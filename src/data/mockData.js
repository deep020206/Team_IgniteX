// Mock data for AYUSH-ICD11 FHIR Integration Platform

export const MOCK_USER = {
  id: 'USER_001',
  name: 'Dr. Amit Shah',
  email: 'amit.shah@example.com',
  specialization: 'Ayurvedic Physician',
  abhaId: '12-3456-7890-1234',
  avatar: null,
  organization: 'AIIA Mumbai',
  license: 'AYU-MH-12345',
  phone: '+91 98765 43210'
};

export const MOCK_NAMASTE_CODES = [
  {
    id: "NAM_AYU_0001",
    code: "NAM_AYU_0001",
    display: "Vata Dosha Imbalance",
    system: "NAMASTE-Ayurveda",
    category: "Ayurveda",
    description: "Predominance of air and space elements causing dryness, coldness, and irregular functions",
    mappings: [
      { system: "ICD-11-TM2", code: "TM26.01.23", display: "Wind pattern disorder", confidence: 95 },
      { system: "ICD-11-Bio", code: "MB23.0", display: "Functional digestive disorders", confidence: 78 }
    ],
    relatedSymptoms: ["Dry skin", "Constipation", "Anxiety", "Insomnia"],
    prevalence: "High"
  },
  {
    id: "NAM_AYU_0002",
    code: "NAM_AYU_0002",
    display: "Pitta Dosha Imbalance",
    system: "NAMASTE-Ayurveda",
    category: "Ayurveda",
    description: "Excess fire element leading to inflammation and hypermetabolic conditions",
    mappings: [
      { system: "ICD-11-TM2", code: "TM26.02.15", display: "Heat pattern disorder", confidence: 92 },
      { system: "ICD-11-Bio", code: "DA60.0", display: "Gastritis", confidence: 85 }
    ],
    relatedSymptoms: ["Heartburn", "Inflammation", "Irritability", "Fever"],
    prevalence: "Medium"
  },
  {
    id: "NAM_AYU_0003",
    code: "NAM_AYU_0003",
    display: "Kapha Dosha Imbalance",
    system: "NAMASTE-Ayurveda",
    category: "Ayurveda",
    description: "Excess water and earth elements causing heaviness and accumulation",
    mappings: [
      { system: "ICD-11-TM2", code: "TM26.03.10", display: "Phlegm pattern disorder", confidence: 94 },
      { system: "ICD-11-Bio", code: "5B81", display: "Obesity", confidence: 80 }
    ],
    relatedSymptoms: ["Weight gain", "Lethargy", "Congestion", "Edema"],
    prevalence: "High"
  },
  {
    id: "NAM_SID_0001",
    code: "NAM_SID_0001",
    display: "Vatham Imbalance",
    system: "NAMASTE-Siddha",
    category: "Siddha",
    description: "Disturbance in air humor affecting nervous and musculoskeletal systems",
    mappings: [
      { system: "ICD-11-TM2", code: "TM26.01.24", display: "Wind-cold pattern", confidence: 90 },
      { system: "ICD-11-Bio", code: "ME84.0", display: "Chronic pain syndrome", confidence: 72 }
    ],
    relatedSymptoms: ["Joint pain", "Tremors", "Numbness", "Weakness"],
    prevalence: "High"
  },
  {
    id: "NAM_SID_0002",
    code: "NAM_SID_0002",
    display: "Pitham Imbalance",
    system: "NAMASTE-Siddha",
    category: "Siddha",
    description: "Fire humor excess causing inflammatory conditions",
    mappings: [
      { system: "ICD-11-TM2", code: "TM26.02.16", display: "Heat-fire pattern", confidence: 89 },
      { system: "ICD-11-Bio", code: "DA03.0", display: "Peptic ulcer", confidence: 76 }
    ],
    relatedSymptoms: ["Acid reflux", "Skin rashes", "Anger", "Hypertension"],
    prevalence: "Medium"
  },
  {
    id: "NAM_SID_0003",
    code: "NAM_SID_0003",
    display: "Kabam Imbalance",
    system: "NAMASTE-Siddha",
    category: "Siddha",
    description: "Water humor accumulation causing cold and heavy conditions",
    mappings: [
      { system: "ICD-11-TM2", code: "TM26.03.11", display: "Cold-phlegm pattern", confidence: 87 },
      { system: "ICD-11-Bio", code: "BA00", display: "Asthma", confidence: 71 }
    ],
    relatedSymptoms: ["Respiratory congestion", "Cold limbs", "Drowsiness", "Mucus"],
    prevalence: "Medium"
  },
  {
    id: "NAM_UNA_0001",
    code: "NAM_UNA_0001",
    display: "Barid Mizaj",
    system: "NAMASTE-Unani",
    category: "Unani",
    description: "Cold temperament causing sluggish metabolism and fluid retention",
    mappings: [
      { system: "ICD-11-TM2", code: "TM26.03.12", display: "Cold-damp pattern", confidence: 88 },
      { system: "ICD-11-Bio", code: "5A11.0", display: "Hypothyroidism", confidence: 65 }
    ],
    relatedSymptoms: ["Lethargy", "Weight gain", "Cold extremities", "Depression"],
    prevalence: "Medium"
  },
  {
    id: "NAM_UNA_0002",
    code: "NAM_UNA_0002",
    display: "Haar Mizaj",
    system: "NAMASTE-Unani",
    category: "Unani",
    description: "Hot temperament leading to excessive heat and rapid metabolism",
    mappings: [
      { system: "ICD-11-TM2", code: "TM26.02.17", display: "Dry-heat pattern", confidence: 91 },
      { system: "ICD-11-Bio", code: "5A00.1", display: "Hyperthyroidism", confidence: 82 }
    ],
    relatedSymptoms: ["Excessive thirst", "Rapid pulse", "Restlessness", "Heat intolerance"],
    prevalence: "Low"
  },
  {
    id: "NAM_UNA_0003",
    code: "NAM_UNA_0003",
    display: "Ratab Mizaj",
    system: "NAMASTE-Unani",
    category: "Unani",
    description: "Moist temperament causing fluid accumulation and sluggishness",
    mappings: [
      { system: "ICD-11-TM2", code: "TM26.03.13", display: "Damp-cold pattern", confidence: 86 },
      { system: "ICD-11-Bio", code: "NF05.2", display: "Fluid retention", confidence: 79 }
    ],
    relatedSymptoms: ["Edema", "Heaviness", "Slow digestion", "Excess mucus"],
    prevalence: "Medium"
  },
  {
    id: "NAM_AYU_0004",
    code: "NAM_AYU_0004",
    display: "Srotas Avarodha",
    system: "NAMASTE-Ayurveda",
    category: "Ayurveda",
    description: "Channel obstruction leading to impaired circulation and metabolism",
    mappings: [
      { system: "ICD-11-TM2", code: "TM26.04.01", display: "Qi stagnation pattern", confidence: 93 },
      { system: "ICD-11-Bio", code: "BA20", display: "Circulatory disorders", confidence: 74 }
    ],
    relatedSymptoms: ["Poor circulation", "Digestive issues", "Mental fog", "Fatigue"],
    prevalence: "High"
  }
];

export const MOCK_ICD11_CODES = [
  {
    id: "TM26.01.23",
    code: "TM26.01.23",
    display: "Wind pattern disorder",
    system: "ICD-11-TM2",
    description: "Traditional medicine pattern characterized by wind pathogen",
    chapter: "Traditional Medicine Module 2",
    parent: "TM26.01",
    reverseMappings: ["NAM_AYU_0001", "NAM_SID_0001"]
  },
  {
    id: "MB23.0",
    code: "MB23.0",
    display: "Functional digestive disorders",
    system: "ICD-11-Biomedicine",
    description: "Digestive system disorders without structural changes",
    chapter: "Diseases of the digestive system",
    parent: "MB23",
    reverseMappings: ["NAM_AYU_0001"]
  },
  {
    id: "TM26.02.15",
    code: "TM26.02.15",
    display: "Heat pattern disorder",
    system: "ICD-11-TM2",
    description: "Traditional medicine pattern characterized by heat pathogen",
    chapter: "Traditional Medicine Module 2",
    parent: "TM26.02",
    reverseMappings: ["NAM_AYU_0002"]
  },
  {
    id: "DA60.0",
    code: "DA60.0",
    display: "Gastritis",
    system: "ICD-11-Biomedicine",
    description: "Inflammation of the gastric mucosa",
    chapter: "Diseases of the digestive system",
    parent: "DA60",
    reverseMappings: ["NAM_AYU_0002"]
  },
  {
    id: "TM26.03.10",
    code: "TM26.03.10",
    display: "Phlegm pattern disorder",
    system: "ICD-11-TM2",
    description: "Traditional medicine pattern characterized by phlegm pathogen",
    chapter: "Traditional Medicine Module 2",
    parent: "TM26.03",
    reverseMappings: ["NAM_AYU_0003"]
  },
  {
    id: "5B81",
    code: "5B81",
    display: "Obesity",
    system: "ICD-11-Biomedicine",
    description: "Excessive body weight and fat accumulation",
    chapter: "Endocrine, nutritional or metabolic diseases",
    parent: "5B8",
    reverseMappings: ["NAM_AYU_0003"]
  }
];

export const MOCK_PATIENTS = [
  {
    id: "PAT_001",
    abhaId: "12-3456-7890-1234",
    name: "Rajesh Kumar",
    age: 45,
    gender: "Male",
    phone: "+91 98765 43210",
    email: "rajesh.kumar@email.com",
    location: "Mumbai, Maharashtra",
    bloodGroup: "B+",
    emergencyContact: "+91 98765 43211",
    registrationDate: "2024-06-15",
    lastVisit: "2025-09-26T10:30:00Z",
    medicalHistory: ["Diabetes", "Hypertension"],
    allergies: ["Peanuts"],
    diagnoses: [
      {
        date: "2025-09-20",
        namasteCode: "NAM_AYU_0001",
        icd11Codes: ["TM26.01.23", "MB23.0"],
        status: "Active",
        practitioner: "Dr. Priya Sharma"
      }
    ]
  },
  {
    id: "PAT_002",
    abhaId: "98-7654-3210-5678",
    name: "Sneha Patel",
    age: 32,
    gender: "Female",
    phone: "+91 87654 32109",
    email: "sneha.patel@email.com",
    location: "Ahmedabad, Gujarat",
    bloodGroup: "A+",
    emergencyContact: "+91 87654 32110",
    registrationDate: "2024-08-22",
    lastVisit: "2025-09-25T14:15:00Z",
    medicalHistory: ["Migraine"],
    allergies: ["Shellfish"],
    diagnoses: [
      {
        date: "2025-09-25",
        namasteCode: "NAM_AYU_0002",
        icd11Codes: ["TM26.02.15", "DA60.0"],
        status: "Active",
        practitioner: "Dr. Arun Verma"
      }
    ]
  },
  {
    id: "PAT_003",
    abhaId: "11-2233-4455-6677",
    name: "Anoop Menon",
    age: 38,
    gender: "Male",
    phone: "+91 76543 21098",
    email: "anoop.menon@email.com",
    location: "Kochi, Kerala",
    bloodGroup: "O+",
    emergencyContact: "+91 76543 21099",
    registrationDate: "2024-07-10",
    lastVisit: "2025-09-28T09:45:00Z",
    medicalHistory: ["Asthma"],
    allergies: ["Dust"],
    diagnoses: [
      {
        date: "2025-09-28",
        namasteCode: "NAM_SID_0001",
        icd11Codes: ["TM26.01.24", "ME84.0"],
        status: "Active",
        practitioner: "Dr. Lakshmi Nair"
      }
    ]
  },
  {
    id: "PAT_004",
    abhaId: "14-6688-9900-2233",
    name: "Priya Sharma",
    age: 29,
    gender: "Female",
    phone: "+91 65432 10987",
    email: "priya.sharma@email.com",
    location: "Delhi, India",
    bloodGroup: "AB+",
    emergencyContact: "+91 65432 10988",
    registrationDate: "2024-09-01",
    lastVisit: "2025-09-23T16:20:00Z",
    medicalHistory: ["Thyroid"],
    allergies: ["Latex"],
    diagnoses: []
  },
  {
    id: "PAT_005",
    abhaId: "15-7799-0011-3344",
    name: "Vikram Singh",
    age: 52,
    gender: "Male",
    phone: "+91 54321 09876",
    email: "vikram.singh@email.com",
    location: "Punjab, India",
    bloodGroup: "B-",
    emergencyContact: "+91 54321 09877",
    registrationDate: "2024-05-20",
    lastVisit: "2025-09-22T11:30:00Z",
    medicalHistory: ["Arthritis", "High Cholesterol"],
    allergies: ["Eggs"],
    diagnoses: []
  }
];

export const MOCK_MEDICINES = [
  {
    id: "MED_AYU_001",
    name: "Dashamula Kwath",
    category: "Classical Ayurvedic",
    system: "Ayurveda",
    type: "Herbal",
    form: "Decoction",
    description: "Traditional decoction for Vata disorders and musculoskeletal pain",
    indications: ["Vata Dosha Imbalance", "Joint pain", "Muscle weakness", "Lower back pain", "Sciatica"],
    contraindications: ["Pregnancy", "Severe hypertension"],
    dosage: "40-80ml twice daily",
    duration: "2-4 weeks",
    route: "Oral",
    effectivenessScore: 88,
    safetyProfile: "high",
    availability: "Available",
    clinicalStudies: "Moderate",
    ingredients: ["Bilva", "Agnimantha", "Shyonaka", "Patala"],
    evidenceLevel: "High",
    confidence: 92
  },
  {
    id: "MED_AYU_002", 
    name: "Saraswatarishta",
    category: "Arishta (Fermented)",
    system: "Ayurveda",
    type: "Herbal",
    form: "Arishta",
    description: "Brain tonic for cognitive enhancement and mental clarity",
    indications: ["Mental fog", "Memory issues", "Anxiety", "Depression", "Cognitive decline"],
    contraindications: ["Alcoholism", "Liver disease"],
    dosage: "15-30ml twice daily",
    duration: "1-3 months",
    route: "Oral",
    effectivenessScore: 85,
    safetyProfile: "high",
    availability: "Available",
    clinicalStudies: "Limited",
    ingredients: ["Brahmi", "Mandukaparni", "Shankhpushpi"],
    evidenceLevel: "Medium",
    confidence: 88
  },
  {
    id: "MED_AYU_003",
    name: "Triphala Churna",
    category: "Rasayana (Rejuvenative)",
    system: "Ayurveda", 
    type: "Herbal",
    form: "Powder",
    description: "Digestive cleanser and rejuvenative compound",
    indications: ["Digestive issues", "Constipation", "Poor circulation", "Fatigue", "Immune support"],
    contraindications: ["Pregnancy", "Severe diarrhea"],
    dosage: "3-6g at bedtime",
    duration: "Ongoing",
    route: "Oral",
    effectivenessScore: 92,
    safetyProfile: "high",
    availability: "Available",
    clinicalStudies: "Extensive",
    ingredients: ["Amalaki", "Bibhitaki", "Haritaki"],
    evidenceLevel: "High",
    confidence: 95
  },
  {
    id: "MED_SID_001",
    name: "Chandra Prabha Vati",
    category: "Classical Siddha",
    system: "Siddha",
    type: "Compound",
    form: "Tablet",
    description: "Multi-mineral formulation for urogenital and metabolic disorders",
    indications: ["Diabetic complications", "Urinary disorders", "Weakness", "Fatigue"],
    contraindications: ["Kidney stones", "Severe renal disease"],
    dosage: "2 tablets twice daily",
    duration: "2-6 months",
    route: "Oral",
    effectivenessScore: 82,
    safetyProfile: "medium",
    availability: "Prescription",
    clinicalStudies: "Moderate",
    ingredients: ["Shilajit", "Guggulu", "Various minerals"],
    evidenceLevel: "Medium",
    confidence: 85
  },
  {
    id: "MED_SID_002",
    name: "Amukkara Chooranam",
    category: "Siddha Herbal",
    system: "Siddha",
    type: "Herbal",
    form: "Powder",
    description: "Rejuvenative tonic for strength and vitality",
    indications: ["Vatham Imbalance", "Weakness", "Fatigue", "Stress", "Low immunity"],
    contraindications: ["High blood pressure", "Pregnancy"],
    dosage: "2-3 grams with honey twice daily",
    duration: "4-6 weeks",
    route: "Oral",
    effectivenessScore: 88,
    safetyProfile: "high",
    availability: "Available",
    clinicalStudies: "Medium",
    ingredients: ["Ashwagandha root"],
    evidenceLevel: "Medium",
    confidence: 88
  },
  {
    id: "MED_UNA_001",
    name: "Majoon Ushba",
    category: "Unani Compound",
    system: "Unani",
    type: "Herbal",
    form: "Paste",
    description: "Digestive tonic for stomach disorders and cold temperament",
    indications: ["Barid Mizaj", "Poor digestion", "Cold temperament", "Weakness"],
    contraindications: ["Diabetes", "High blood sugar"],
    dosage: "5-10 grams with milk at bedtime",
    duration: "3-6 weeks",
    route: "Oral",
    effectivenessScore: 79,
    safetyProfile: "high",
    availability: "Available",
    clinicalStudies: "Limited",
    ingredients: ["Withania somnifera", "Honey", "Ghee"],
    evidenceLevel: "Medium",
    confidence: 85
  },
  {
    id: "MED_UNA_002",
    name: "Sharbat Bazoori Motadil",
    category: "Unani Syrup",
    system: "Unani",
    type: "Herbal",
    form: "Syrup",
    description: "Cooling diuretic for kidney and bladder disorders",
    indications: ["Urinary tract infections", "Kidney stones", "Heat disorders", "Excessive thirst"],
    contraindications: ["Severe kidney disease", "Dehydration"],
    dosage: "25-50ml twice daily",
    duration: "2-4 weeks",
    route: "Oral",
    effectivenessScore: 87,
    safetyProfile: "high",
    availability: "Available", 
    clinicalStudies: "Moderate",
    ingredients: ["Kasni seeds", "Tukhme Kahu", "Sugar"],
    evidenceLevel: "Medium",
    confidence: 90
  },
  {
    id: "MED_AYU_004",
    name: "Arogyavardhini Vati",
    category: "Hepatic Medicine",
    system: "Ayurveda",
    type: "Compound",
    form: "Tablet",
    description: "Liver detoxification and metabolic enhancement",
    indications: ["Liver disorders", "Poor metabolism", "Skin diseases", "Obesity"],
    contraindications: ["Pregnancy", "Severe liver disease"],
    dosage: "2-4 tablets twice daily",
    duration: "3-6 months",
    route: "Oral",
    effectivenessScore: 90,
    safetyProfile: "medium",
    availability: "Prescription",
    clinicalStudies: "Extensive",
    ingredients: ["Kutki", "Chitrakmool", "Mercury preparations"],
    evidenceLevel: "High",
    confidence: 92
  },
  {
    id: "MED_AYU_005",
    name: "Ashwagandha Churna",
    category: "Rasayana (Adaptogen)",
    system: "Ayurveda",
    type: "Herbal",
    form: "Powder",
    description: "Stress adaptogen and rejuvenative tonic",
    indications: ["Stress", "Anxiety", "Fatigue", "Insomnia", "Weakness"],
    contraindications: ["Autoimmune conditions", "Pregnancy"],
    dosage: "3-6g twice daily",
    duration: "2-6 months",
    route: "Oral",
    effectivenessScore: 93,
    safetyProfile: "high",
    availability: "Available",
    clinicalStudies: "Extensive",
    ingredients: ["Ashwagandha root powder"],
    evidenceLevel: "High",
    confidence: 95
  },
  {
    id: "MED_SID_003",
    name: "Mezhugu Pills",
    category: "Siddha Mineral",
    system: "Siddha",
    type: "Mineral",
    form: "Pills",
    description: "Purified mineral preparation for chronic diseases",
    indications: ["Chronic fatigue", "Immune deficiency", "Respiratory disorders", "Digestive weakness"],
    contraindications: ["Pregnancy", "Kidney disease", "Heavy metal sensitivity"],
    dosage: "1 pill daily",
    duration: "1-3 months",
    route: "Oral",
    effectivenessScore: 86,
    safetyProfile: "low",
    availability: "Prescription",
    clinicalStudies: "Limited"
  }
];

export const MOCK_ANALYTICS = {
  totalCodes: 4567,
  totalMappings: 3892,
  activePatients: 1243,
  totalDiagnoses: 2456,
  diagnosisGrowth: 12.5,
  patientsGrowth: 8.3,
  mappingsGrowth: 15.7,
  systemUptime: "99.8%",
  diagnosisFrequency: [
    { name: "Vata Imbalance", ayurveda: 320, siddha: 180, unani: 95 },
    { name: "Pitta Imbalance", ayurveda: 280, siddha: 150, unani: 110 },
    { name: "Kapha Imbalance", ayurveda: 250, siddha: 140, unani: 85 },
    { name: "Digestive Disorders", ayurveda: 420, siddha: 200, unani: 160 },
    { name: "Respiratory Issues", ayurveda: 190, siddha: 170, unani: 145 },
    { name: "Musculoskeletal", ayurveda: 230, siddha: 190, unani: 120 }
  ],
  codeSystemUsage: [
    { name: "NAMASTE", value: 65, color: "#a855f7" },
    { name: "ICD-11 TM2", value: 25, color: "#00d9ff" },
    { name: "ICD-11 Bio", value: 10, color: "#10b981" }
  ],
  mappingSuccessRate: [
    { month: "Apr", rate: 87 },
    { month: "May", rate: 89 },
    { month: "Jun", rate: 91 },
    { month: "Jul", rate: 93 },
    { month: "Aug", rate: 94 },
    { month: "Sep", rate: 95 }
  ],
  geographicDistribution: [
    { state: "Maharashtra", patients: 285 },
    { state: "Gujarat", patients: 242 },
    { state: "Karnataka", patients: 198 },
    { state: "Tamil Nadu", patients: 176 },
    { state: "Kerala", patients: 164 },
    { state: "Rajasthan", patients: 145 }
  ],
  chartData: {
    diagnoses: [45, 52, 48, 61, 58, 67, 72],
    patients: [28, 32, 29, 38, 35, 42, 46],
    translations: [15, 18, 16, 22, 20, 25, 28]
  },
  topDiagnoses: [
    { name: "Vata Imbalance", count: 320, system: "NAMASTE", change: "+12%" },
    { name: "Pitta Disorders", count: 285, system: "NAMASTE", change: "+8%" },
    { name: "Digestive Issues", count: 245, system: "NAMASTE", change: "+15%" },
    { name: "Respiratory Problems", count: 210, system: "NAMASTE", change: "+5%" },
    { name: "Musculoskeletal", count: 195, system: "NAMASTE", change: "+10%" }
  ]
};

export const MOCK_FHIR_BUNDLES = [
  {
    id: "BUNDLE_001",
    uploadDate: "2025-09-28T10:30:00Z",
    patientCount: 5,
    status: "Valid",
    resourceType: "Bundle",
    type: "transaction",
    entry: [
      {
        resource: {
          resourceType: "Condition",
          id: "condition-001",
          code: {
            coding: [
              {
                system: "http://namaste.gov.in/codes",
                code: "NAM_AYU_0001",
                display: "Vata Dosha Imbalance"
              },
              {
                system: "http://id.who.int/icd11/mms",
                code: "TM26.01.23",
                display: "Wind pattern disorder"
              }
            ]
          },
          subject: {
            reference: "Patient/PAT_001"
          }
        }
      }
    ]
  },
  {
    id: "BUNDLE_002",
    uploadDate: "2025-09-27T14:15:00Z",
    patientCount: 3,
    status: "Valid",
    resourceType: "Bundle",
    type: "transaction",
    entry: []
  }
];

export const MOCK_RECENT_ACTIVITY = [
  {
    id: 1,
    type: "diagnosis",
    action: "New diagnosis recorded",
    patient: "Rajesh Kumar",
    code: "NAM_AYU_0001",
    practitioner: "Dr. Priya Sharma",
    timestamp: "2 hours ago",
    icon: "FileText"
  },
  {
    id: 2,
    type: "translation",
    action: "Code translation completed",
    from: "NAM_AYU_0002",
    to: "TM26.02.15",
    confidence: "92%",
    timestamp: "4 hours ago",
    icon: "ArrowLeftRight"
  },
  {
    id: 3,
    type: "bundle",
    action: "FHIR bundle uploaded",
    bundleId: "BUNDLE_001",
    status: "Valid",
    timestamp: "6 hours ago",
    icon: "Package"
  },
  {
    id: 4,
    type: "patient",
    action: "New patient registered",
    patient: "Anoop Menon",
    abhaId: "11-2233-4455-6677",
    timestamp: "8 hours ago",
    icon: "UserPlus"
  },
  {
    id: 5,
    type: "medicine",
    action: "Medicine suggestion generated",
    medicine: "Dashamula Kwath",
    confidence: "92%",
    timestamp: "10 hours ago",
    icon: "Pill"
  },
  {
    id: 6,
    type: "sync",
    action: "ICD-11 database synchronized",
    records: "529 codes",
    timestamp: "12 hours ago",
    icon: "RefreshCw"
  },
  {
    id: 7,
    type: "diagnosis",
    action: "Diagnosis updated",
    patient: "Sneha Patel",
    code: "NAM_AYU_0002",
    timestamp: "1 day ago",
    icon: "Edit"
  },
  {
    id: 8,
    type: "analytics",
    action: "Weekly report generated",
    report: "Diagnosis trends",
    timestamp: "2 days ago",
    icon: "BarChart3"
  }
];

export const MOCK_TRANSLATIONS = [
  {
    id: 1,
    date: "2025-09-28",
    sourceSystem: "NAMASTE",
    sourceCode: "NAM_AYU_0001",
    targetSystem: "ICD-11-TM2",
    targetCode: "TM26.01.23",
    confidence: 95
  },
  {
    id: 2,
    date: "2025-09-28",
    sourceSystem: "NAMASTE",
    sourceCode: "NAM_AYU_0002",
    targetSystem: "ICD-11-TM2",
    targetCode: "TM26.02.15",
    confidence: 92
  },
  {
    id: 3,
    date: "2025-09-27",
    sourceSystem: "ICD-11-TM2",
    sourceCode: "TM26.01.23",
    targetSystem: "NAMASTE",
    targetCode: "NAM_AYU_0001",
    confidence: 95
  }
];
