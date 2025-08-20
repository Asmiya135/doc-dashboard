import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Thermometer, Droplets, Calendar, Pill, FileText, Edit } from "lucide-react"

interface VitalSigns {
  heartRate: number
  bloodPressure: string
  temperature: number
  oxygenSaturation: number
}

interface Patient {
  id: string
  name: string
  age: number
  gender: string
  vitals: VitalSigns
  medicationStatus: 'taken' | 'pending' | 'overdue'
  lastVisit: string
  conditions: string[]
  riskLevel: 'low' | 'moderate' | 'high' | 'critical'
  avatar?: string
}

interface PatientDetailsModalProps {
  patient: Patient | null
  open: boolean
  onClose: () => void
}

export function PatientDetailsModal({ patient, open, onClose }: PatientDetailsModalProps) {
  if (!patient) return null

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'critical': return 'medical-critical'
      case 'high': return 'medical-warning'
      case 'moderate': return 'secondary'
      case 'low': return 'medical-success'
      default: return 'secondary'
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-4">
            <Avatar className="h-16 w-16 ring-2 ring-primary/20">
              <AvatarImage src={patient.avatar} alt={patient.name} />
              <AvatarFallback className="bg-primary-soft text-primary-foreground text-lg">
                {patient.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-bold">{patient.name}</h2>
              <p className="text-muted-foreground">ID: {patient.id} • {patient.age} years old, {patient.gender}</p>
              <Badge variant={getRiskColor(patient.riskLevel) as any} className="capitalize mt-1">
                {patient.riskLevel} Risk
              </Badge>
            </div>
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="vitals">Vitals</TabsTrigger>
            <TabsTrigger value="medications">Medications</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-medical-primary" />
                    Current Vitals
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Heart Rate</p>
                      <p className="text-2xl font-bold">{patient.vitals.heartRate} <span className="text-sm font-normal">bpm</span></p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Temperature</p>
                      <p className="text-2xl font-bold">{patient.vitals.temperature} <span className="text-sm font-normal">°F</span></p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Blood Pressure</p>
                      <p className="text-2xl font-bold">{patient.vitals.bloodPressure} <span className="text-sm font-normal">mmHg</span></p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">O2 Saturation</p>
                      <p className="text-2xl font-bold">{patient.vitals.oxygenSaturation} <span className="text-sm font-normal">%</span></p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-medical-primary" />
                    Medical Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {patient.conditions.map((condition, index) => (
                      <Badge key={index} variant="outline" className="mr-2 mb-2">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex gap-4">
              <Button className="gap-2">
                <Edit className="h-4 w-4" />
                Edit Patient
              </Button>
              <Button variant="outline" className="gap-2">
                <Calendar className="h-4 w-4" />
                Schedule Appointment
              </Button>
              <Button variant="outline" className="gap-2">
                <Pill className="h-4 w-4" />
                Prescribe Medication
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="vitals">
            <Card>
              <CardHeader>
                <CardTitle>Vital Signs History</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Detailed vital signs tracking and trends would be displayed here.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="medications">
            <Card>
              <CardHeader>
                <CardTitle>Current Medications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <h4 className="font-semibold">Lisinopril 10mg</h4>
                      <p className="text-sm text-muted-foreground">Once daily • Status: {patient.medicationStatus}</p>
                    </div>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Medical History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-2 border-primary pl-4">
                    <h4 className="font-semibold">Last Visit</h4>
                    <p className="text-sm text-muted-foreground">{patient.lastVisit}</p>
                    <p className="text-sm mt-1">Routine checkup - all vitals normal</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}