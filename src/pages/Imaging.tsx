import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Scan, Eye, Download, Calendar } from "lucide-react"
import { useState } from "react"

const imagingStudies = [
  {
    id: "1",
    patient: "John Doe",
    studyType: "Chest X-Ray",
    date: "2024-01-20",
    time: "10:30 AM",
    status: "completed",
    radiologist: "Dr. Smith",
    findings: "Clear lungs, normal heart size",
    priority: "routine",
    bodyPart: "Chest"
  },
  {
    id: "2",
    patient: "Jane Smith",
    studyType: "CT Abdomen/Pelvis",
    date: "2024-01-19",
    time: "2:15 PM", 
    status: "completed",
    radiologist: "Dr. Johnson",
    findings: "Small gallstone noted, otherwise normal",
    priority: "urgent",
    bodyPart: "Abdomen"
  },
  {
    id: "3",
    patient: "Bob Johnson",
    studyType: "MRI Brain",
    date: "2024-01-20",
    time: "4:00 PM",
    status: "in_progress",
    radiologist: "Pending",
    findings: "Study in progress",
    priority: "stat",
    bodyPart: "Head"
  },
  {
    id: "4",
    patient: "Alice Brown",
    studyType: "Ultrasound Cardiac",
    date: "2024-01-21",
    time: "9:00 AM",
    status: "scheduled",
    radiologist: "TBD",
    findings: "Scheduled",
    priority: "routine",
    bodyPart: "Heart"
  }
]

const scheduledStudies = [
  { patient: "Mike Wilson", study: "CT Chest", time: "Tomorrow 11:00 AM", priority: "urgent" },
  { patient: "Sarah Davis", study: "MRI Spine", time: "Jan 22, 3:00 PM", priority: "routine" },
  { patient: "Tom Brown", study: "Ultrasound Abdomen", time: "Jan 23, 10:00 AM", priority: "routine" }
]

export default function Imaging() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStudy, setSelectedStudy] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredStudies = imagingStudies.filter(study => {
    const matchesSearch = study.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         study.studyType.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === "all" || study.status === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Medical Imaging</h1>
            <p className="text-muted-foreground">Radiology studies and imaging management</p>
          </div>
          <Button className="gap-2">
            <Calendar className="h-4 w-4" />
            Schedule Study
          </Button>
        </div>

        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by patient or study type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-border rounded-md"
          >
            <option value="all">All Studies</option>
            <option value="completed">Completed</option>
            <option value="in_progress">In Progress</option>
            <option value="scheduled">Scheduled</option>
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {filteredStudies.map((study) => (
              <Card key={study.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{study.patient}</h3>
                      <p className="text-sm text-muted-foreground">{study.studyType}</p>
                      <p className="text-xs text-muted-foreground">{study.date} at {study.time}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={
                        study.priority === 'stat' ? 'destructive' :
                        study.priority === 'urgent' ? 'default' : 'secondary'
                      }>
                        {study.priority}
                      </Badge>
                      <Badge variant={
                        study.status === 'completed' ? 'default' :
                        study.status === 'in_progress' ? 'secondary' : 'outline'
                      }>
                        {study.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Body Part:</span>
                      <span>{study.bodyPart}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Radiologist:</span>
                      <span>{study.radiologist}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Findings: </span>
                      <span>{study.findings}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {study.status === 'completed' && (
                      <>
                        <Button variant="outline" size="sm" className="gap-1">
                          <Eye className="h-3 w-3" />
                          View Images
                        </Button>
                        <Button variant="outline" size="sm" className="gap-1">
                          <Download className="h-3 w-3" />
                          Download
                        </Button>
                      </>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedStudy(study.id)}
                    >
                      Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scan className="h-5 w-5" />
                  Imaging Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Studies Today</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Pending Reports</span>
                  <span className="font-semibold">5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Critical Findings</span>
                  <span className="font-semibold text-destructive">1</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Avg Report Time</span>
                  <span className="font-semibold">2.3h</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Scheduled Studies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {scheduledStudies.map((study, index) => (
                  <div key={index} className="p-3 border border-border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-sm">{study.patient}</h4>
                        <p className="text-xs text-muted-foreground">{study.study}</p>
                        <p className="text-xs text-primary">{study.time}</p>
                      </div>
                      <Badge variant={study.priority === 'urgent' ? 'destructive' : 'secondary'} className="text-xs">
                        {study.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Calendar className="h-4 w-4" />
                  Schedule New Study
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Scan className="h-4 w-4" />
                  Emergency Imaging
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Eye className="h-4 w-4" />
                  PACS Viewer
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {selectedStudy && (
          <Card>
            <CardHeader>
              <CardTitle>Study Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Study Information</h4>
                  <div className="text-sm space-y-1">
                    <p><span className="text-muted-foreground">Protocol:</span> Standard chest imaging</p>
                    <p><span className="text-muted-foreground">Contrast:</span> None</p>
                    <p><span className="text-muted-foreground">Technique:</span> PA and lateral views</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Clinical History</h4>
                  <p className="text-sm text-muted-foreground">
                    Patient presents with cough and shortness of breath. Rule out pneumonia or other pulmonary pathology.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}