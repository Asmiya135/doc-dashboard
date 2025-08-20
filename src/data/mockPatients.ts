// Mock data for development and demonstration
export const mockPatients = [
  {
    id: "123456",
    name: "Emma Johnson",
    age: 68,
    gender: "Female",
    vitals: {
      heartRate: 88,
      bloodPressure: "142/90",
      temperature: 100.8,
      oxygenSaturation: 98
    },
    medicationStatus: "taken" as const,
    lastVisit: "04/12/2023",
    conditions: ["Hypertension", "Type 2 Diabetes"],
    riskLevel: "moderate" as const,
    avatar: "/lovable-uploads/patient-avatar-1.jpg"
  },
  {
    id: "789012",
    name: "Marcus Thompson",
    age: 45,
    gender: "Male", 
    vitals: {
      heartRate: 110,
      bloodPressure: "140/85",
      temperature: 98.6,
      oxygenSaturation: 96
    },
    medicationStatus: "overdue" as const,
    lastVisit: "04/10/2023",
    conditions: ["Asthma", "High Cholesterol"],
    riskLevel: "high" as const,
    avatar: "/lovable-uploads/patient-avatar-2.jpg"
  },
  {
    id: "345678",
    name: "Sarah Williams",
    age: 32,
    gender: "Female",
    vitals: {
      heartRate: 65,
      bloodPressure: "118/78",
      temperature: 98.2,
      oxygenSaturation: 99
    },
    medicationStatus: "taken" as const,
    lastVisit: "04/11/2023",
    conditions: ["Migraine"],
    riskLevel: "low" as const,
    avatar: "/lovable-uploads/patient-avatar-3.jpg"
  },
  {
    id: "901234",
    name: "Robert Chen",
    age: 72,
    gender: "Male",
    vitals: {
      heartRate: 95,
      bloodPressure: "180/110",
      temperature: 99.1,
      oxygenSaturation: 94
    },
    medicationStatus: "pending" as const,
    lastVisit: "04/09/2023",
    conditions: ["Coronary Artery Disease", "Diabetes", "Hypertension"],
    riskLevel: "critical" as const,
    avatar: "/lovable-uploads/patient-avatar-4.jpg"
  },
  {
    id: "567890",
    name: "Jennifer Davis",
    age: 29,
    gender: "Female",
    vitals: {
      heartRate: 78,
      bloodPressure: "120/80",
      temperature: 98.6,
      oxygenSaturation: 99
    },
    medicationStatus: "taken" as const,
    lastVisit: "04/12/2023",
    conditions: ["Anxiety"],
    riskLevel: "low" as const,
    avatar: "/lovable-uploads/patient-avatar-5.jpg"
  },
  {
    id: "234567",
    name: "Michael Rodriguez",
    age: 58,
    gender: "Male",
    vitals: {
      heartRate: 87,
      bloodPressure: "150/95",
      temperature: 98.9,
      oxygenSaturation: 97
    },
    medicationStatus: "pending" as const,
    lastVisit: "04/08/2023",
    conditions: ["Prediabetes", "Obesity"],
    riskLevel: "moderate" as const,
    avatar: "/lovable-uploads/patient-avatar-6.jpg"
  }
]

export const mockDiagnosticSuggestions = [
  {
    condition: "Pneumonia",
    confidence: 85,
    evidence: [
      "Left lower lobe consolidation seen on chest X-ray",
      "Elevated white blood cell count (12,500/μL)",
      "Patient reports productive cough with fever"
    ],
    recommendations: [
      "Order blood cultures before antibiotic therapy",
      "Consider chest CT if no improvement in 48-72 hours",
      "Monitor oxygen saturation closely"
    ]
  },
  {
    condition: "Congestive Heart Failure",
    confidence: 72,
    evidence: [
      "Bilateral lower extremity edema",
      "Elevated BNP levels (450 pg/mL)",
      "Shortness of breath on exertion"
    ],
    recommendations: [
      "Consider ordering echocardiogram",
      "Monitor daily weights",
      "Evaluate current diuretic regimen"
    ]
  }
]

export const mockDrugInteractions = [
  {
    severity: "moderate" as const,
    drugs: ["Metformin", "Furosemide"],
    description: "Potential interaction between metformin and furosemide may increase risk of lactic acidosis",
    recommendation: "Monitor kidney function and lactate levels closely"
  }
]

export const mockClinicalAlerts = [
  {
    type: "drug_interaction" as const,
    priority: "high" as const,
    title: "Drug interaction alert",
    description: "Potential interaction between metformin and furosemide",
    action: "Review medication dosages and monitor kidney function"
  },
  {
    type: "guideline" as const,
    priority: "medium" as const,
    title: "Guideline recommendation",
    description: "Consider initiating antibiotic therapy for pneumonia",
    action: "Follow pneumonia treatment guidelines"
  },
  {
    type: "lab_critical" as const,
    priority: "critical" as const,
    title: "Critical lab value",
    description: "Glucose level critically high at 350 mg/dL",
    action: "Immediate intervention required"
  }
]