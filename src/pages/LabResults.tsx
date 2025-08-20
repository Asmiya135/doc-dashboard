import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, TestTube, TrendingUp, AlertTriangle } from "lucide-react"
import { useState } from "react"

const labResults = [
  {
    id: "1",
    patient: "John Doe",
    testType: "Complete Blood Count",
    date: "2024-01-20",
    status: "completed",
    results: {
      "Hemoglobin": { value: "12.5", unit: "g/dL", range: "13.5-17.5", status: "low" },
      "White Blood Cells": { value: "7.2", unit: "K/uL", range: "4.5-11.0", status: "normal" },
      "Platelets": { value: "250", unit: "K/uL", range: "150-450", status: "normal" }
    }
  },
  {
    id: "2",
    patient: "Jane Smith",
    testType: "Lipid Panel",
    date: "2024-01-19",
    status: "completed",
    results: {
      "Total Cholesterol": { value: "220", unit: "mg/dL", range: "<200", status: "high" },
      "HDL": { value: "45", unit: "mg/dL", range: ">40", status: "normal" },
      "LDL": { value: "140", unit: "mg/dL", range: "<100", status: "high" }
    }
  },
  {
    id: "3",
    patient: "Bob Johnson",
    testType: "Basic Metabolic Panel",
    date: "2024-01-20",
    status: "pending",
    results: {}
  }
]

const pendingTests = [
  { patient: "Alice Brown", test: "Thyroid Function", scheduled: "Tomorrow 9:00 AM" },
  { patient: "Mike Wilson", test: "Liver Function", scheduled: "Jan 22, 2:00 PM" },
  { patient: "Sarah Davis", test: "Cardiac Enzymes", scheduled: "Jan 23, 10:30 AM" }
]

export default function LabResults() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedResult, setSelectedResult] = useState<string | null>(null)

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Lab Results</h1>
            <p className="text-muted-foreground">Laboratory test results and analysis</p>
          </div>
          <Button className="gap-2">
            <TestTube className="h-4 w-4" />
            Order New Test
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TestTube className="h-5 w-5" />
                  Recent Lab Results
                </CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by patient or test type..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {labResults
                  .filter(result => 
                    result.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    result.testType.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((result) => (
                  <div key={result.id} className="p-4 border border-border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{result.patient}</h3>
                        <p className="text-sm text-muted-foreground">{result.testType}</p>
                        <p className="text-xs text-muted-foreground">{result.date}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={
                          result.status === 'completed' ? 'default' : 
                          result.status === 'pending' ? 'secondary' : 'destructive'
                        }>
                          {result.status}
                        </Badge>
                        {result.status === 'completed' && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedResult(result.id)}
                          >
                            View Details
                          </Button>
                        )}
                      </div>
                    </div>

                    {result.status === 'completed' && (
                      <div className="space-y-2">
                        {Object.entries(result.results).map(([test, data]) => (
                          <div key={test} className="flex items-center justify-between text-sm">
                            <span>{test}</span>
                            <div className="flex items-center gap-2">
                              <span>{data.value} {data.unit}</span>
                              <Badge 
                                variant={
                                  data.status === 'normal' ? 'default' :
                                  data.status === 'high' || data.status === 'low' ? 'destructive' : 'secondary'
                                }
                                className="text-xs"
                              >
                                {data.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {selectedResult && (
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-accent/20 rounded-lg">
                      <h4 className="font-medium mb-2">Clinical Interpretation</h4>
                      <p className="text-sm text-muted-foreground">
                        Based on the lab results, the patient shows signs of mild anemia (low hemoglobin). 
                        Consider iron studies and nutritional assessment. Other values are within normal limits.
                      </p>
                    </div>
                    <div className="p-4 border border-border rounded-lg">
                      <h4 className="font-medium mb-2">Recommendations</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Repeat CBC in 4-6 weeks</li>
                        <li>• Consider iron supplementation</li>
                        <li>• Dietary counseling for iron-rich foods</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Lab Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Tests Today</span>
                  <span className="font-semibold">15</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Pending Results</span>
                  <span className="font-semibold">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Critical Values</span>
                  <span className="font-semibold text-destructive">2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Avg Turnaround</span>
                  <span className="font-semibold">4.2h</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Pending Tests</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {pendingTests.map((test, index) => (
                  <div key={index} className="p-3 border border-border rounded-lg">
                    <h4 className="font-medium text-sm">{test.patient}</h4>
                    <p className="text-xs text-muted-foreground">{test.test}</p>
                    <p className="text-xs text-primary">{test.scheduled}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  Critical Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="p-2 bg-destructive/10 border border-destructive/20 rounded">
                    <p className="text-xs font-medium">High Troponin - Mike Wilson</p>
                    <p className="text-xs text-muted-foreground">Requires immediate attention</p>
                  </div>
                  <div className="p-2 bg-destructive/10 border border-destructive/20 rounded">
                    <p className="text-xs font-medium">Low Potassium - Sarah Davis</p>
                    <p className="text-xs text-muted-foreground">Critical value: 2.8 mEq/L</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}