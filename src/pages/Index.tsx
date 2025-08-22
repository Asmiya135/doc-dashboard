import { useState } from "react"
import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { PatientCard } from "@/components/medical/PatientCard"
import { ClinicalDecisionSupport } from "@/components/medical/ClinicalDecisionSupport"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  mockPatients, 
  mockDiagnosticSuggestions, 
  mockDrugInteractions, 
  mockClinicalAlerts 
} from "@/data/mockPatients"
import { 
  Activity, 
  Users, 
  Calendar, 
  TrendingUp, 
  AlertTriangle,
  Heart,
  Thermometer,
  Filter
} from "lucide-react"

const Index = () => {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null)
  const [alerts, setAlerts] = useState(mockClinicalAlerts)

  const handleViewPatientDetails = (patientId: string) => {
    setSelectedPatient(patientId)
  }

  const handleResolveAlert = (alertIndex: number) => {
    setAlerts(alerts.filter((_, index) => index !== alertIndex))
  }

  const handleViewGuidelines = (condition: string) => {
    console.log(`Viewing guidelines for: ${condition}`)
  }

  // Statistics for dashboard overview
  const totalPatients = mockPatients.length
  const criticalPatients = mockPatients.filter(p => p.riskLevel === 'critical').length
  const todayAppointments = 8 // Mock data
  const pendingTasks = 12 // Mock data

  return (
    <DashboardLayout>
      <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Medical Dashboard</h1>
            <p className="text-muted-foreground">Monitor patients and clinical decision support</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="default" size="sm" className="flex-1 sm:flex-none">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule
            </Button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Patients
              </CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{totalPatients}</div>
              <p className="text-xs text-medical-success">
                +2 new today
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Critical Patients
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-medical-critical" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-medical-critical">{criticalPatients}</div>
              <p className="text-xs text-muted-foreground">
                Require immediate attention
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Today's Appointments
              </CardTitle>
              <Calendar className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{todayAppointments}</div>
              <p className="text-xs text-muted-foreground">
                3 completed, 5 remaining
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Tasks
              </CardTitle>
              <Activity className="h-4 w-4 text-medical-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{pendingTasks}</div>
              <p className="text-xs text-medical-warning">
                4 urgent, 8 routine
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="patients" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-400">
            <TabsTrigger value="patients" className="text-xs sm:text-sm">Patient Overview</TabsTrigger>
            <TabsTrigger value="clinical" className="text-xs sm:text-sm">Clinical Support</TabsTrigger>
            <TabsTrigger value="analytics" className="text-xs sm:text-sm">Analytics</TabsTrigger>
          </TabsList>

          {/* Patient Overview Tab */}
          <TabsContent value="patients" className="space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h2 className="text-lg sm:text-xl font-semibold text-foreground">Active Patients</h2>
              <div className="flex items-center space-x-2">
                <Badge variant="outline" className="text-xs">{mockPatients.length} total</Badge>
                <Badge variant="destructive" className="text-xs">{criticalPatients} critical</Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
              {mockPatients.map((patient) => (
                <PatientCard
                  key={patient.id}
                  patient={patient}
                  onViewDetails={handleViewPatientDetails}
                />
              ))}
            </div>
          </TabsContent>

          {/* Clinical Decision Support Tab */}
          <TabsContent value="clinical" className="space-y-6">
            <h2 className="text-xl font-semibold text-foreground">Clinical Decision Support</h2>
            <ClinicalDecisionSupport
              patientId={selectedPatient || "123456"}
              diagnosticSuggestions={mockDiagnosticSuggestions}
              drugInteractions={mockDrugInteractions}
              alerts={alerts}
              onViewGuidelines={handleViewGuidelines}
              onResolveAlert={handleResolveAlert}
            />
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-xl font-semibold text-foreground">Analytics & Reports</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span>Patient Outcomes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Readmission Rate</span>
                      <span className="text-sm font-medium text-medical-success">8.2%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Average Length of Stay</span>
                      <span className="text-sm font-medium">4.1 days</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Patient Satisfaction</span>
                      <span className="text-sm font-medium text-medical-success">94.6%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Heart className="h-5 w-5 text-medical-critical" />
                    <span>Vital Signs Trends</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Hypertensive Patients</span>
                      <span className="text-sm font-medium text-medical-warning">23</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Diabetic Patients</span>
                      <span className="text-sm font-medium">18</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Stable Vitals</span>
                      <span className="text-sm font-medium text-medical-success">67%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Index;
