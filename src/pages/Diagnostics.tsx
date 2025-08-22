import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Search, Brain, AlertCircle, CheckCircle, Clock } from "lucide-react"
import { useState } from "react"

const diagnosticTools = [
  {
    id: "1",
    name: "Symptom Checker",
    description: "AI-powered symptom analysis and differential diagnosis",
    accuracy: "94%",
    category: "General",
    status: "active"
  },
  {
    id: "2", 
    name: "Cardiac Risk Calculator",
    description: "Framingham risk score and cardiac event prediction",
    accuracy: "89%",
    category: "Cardiology",
    status: "active"
  },
  {
    id: "3",
    name: "Radiology AI Assistant",
    description: "X-ray and CT scan analysis with anomaly detection",
    accuracy: "96%",
    category: "Radiology",
    status: "active"
  },
  {
    id: "4",
    name: "Drug Interaction Checker",
    description: "Comprehensive medication interaction analysis",
    accuracy: "99%",
    category: "Pharmacology",
    status: "active"
  }
]

const recentDiagnoses = [
  {
    patient: "John Doe",
    symptoms: "Chest pain, shortness of breath",
    aiSuggestion: "Possible angina, recommend ECG",
    confidence: "High",
    timestamp: "2 hours ago"
  },
  {
    patient: "Jane Smith", 
    symptoms: "Fever, cough, fatigue",
    aiSuggestion: "Viral upper respiratory infection",
    confidence: "Medium",
    timestamp: "4 hours ago"
  }
]

export default function Diagnostics() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTool, setSelectedTool] = useState<string | null>(null)

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Diagnostic Tools</h1>
            <p className="text-muted-foreground">AI-powered clinical decision support and diagnostic assistance</p>
          </div>
          <Button className="gap-2">
            <Brain className="h-4 w-4" />
            New Analysis
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          <div className="lg:col-span-2 space-y-4 lg:space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Diagnostic Tools
                </CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search diagnostic tools..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {diagnosticTools
                  .filter(tool => tool.name.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((tool) => (
                  <div key={tool.id} className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold">{tool.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{tool.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="secondary">{tool.category}</Badge>
                          <Badge variant="outline">Accuracy: {tool.accuracy}</Badge>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedTool(tool.id)}
                      >
                        Use Tool
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {selectedTool === "1" && (
              <Card>
                <CardHeader>
                  <CardTitle>Symptom Checker</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Patient Symptoms</label>
                    <Textarea 
                      placeholder="Describe the patient's symptoms in detail..."
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Patient Age</label>
                    <Input type="number" placeholder="Age" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Gender</label>
                    <select className="w-full p-2 border border-border rounded-md mt-1">
                      <option>Select gender</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <Button className="w-full">Analyze Symptoms</Button>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-4 lg:space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Diagnoses Today</span>
                  <span className="font-semibold">23</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">AI Accuracy</span>
                  <span className="font-semibold">94.2%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Tools Available</span>
                  <span className="font-semibold">12</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent AI Diagnoses</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentDiagnoses.map((diagnosis, index) => (
                  <div key={index} className="p-3 border border-border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{diagnosis.patient}</h4>
                      <Badge variant={
                        diagnosis.confidence === 'High' ? 'default' : 'secondary'
                      } className="text-xs">
                        {diagnosis.confidence}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">
                      {diagnosis.symptoms}
                    </p>
                    <p className="text-xs font-medium text-primary mb-1">
                      {diagnosis.aiSuggestion}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {diagnosis.timestamp}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}