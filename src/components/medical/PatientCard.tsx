import { Heart, Thermometer, Droplets, CheckCircle, AlertTriangle, Clock } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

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

interface PatientCardProps {
  patient: Patient
  onViewDetails: (patientId: string) => void
}

export function PatientCard({ patient, onViewDetails }: PatientCardProps) {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'critical': return 'medical-critical'
      case 'high': return 'medical-warning'
      case 'moderate': return 'secondary'
      case 'low': return 'medical-success'
      default: return 'secondary'
    }
  }

  const getMedicationStatusColor = (status: string) => {
    switch (status) {
      case 'taken': return 'medical-success'
      case 'pending': return 'medical-warning'
      case 'overdue': return 'medical-critical'
      default: return 'secondary'
    }
  }

  const getMedicationIcon = (status: string) => {
    switch (status) {
      case 'taken': return CheckCircle
      case 'pending': return Clock
      case 'overdue': return AlertTriangle
      default: return Clock
    }
  }

  const getVitalStatus = (vital: string, value: number | string) => {
    // Simple vital sign status logic - in real app would be more sophisticated
    switch (vital) {
      case 'heartRate':
        const hr = value as number
        if (hr < 60 || hr > 100) return 'warning'
        return 'normal'
      case 'oxygenSat':
        const o2 = value as number
        if (o2 < 95) return 'critical'
        if (o2 < 98) return 'warning'
        return 'normal'
      case 'temperature':
        const temp = value as number
        if (temp > 100.4 || temp < 97) return 'warning'
        return 'normal'
      default:
        return 'normal'
    }
  }

  const MedicationIcon = getMedicationIcon(patient.medicationStatus)

  return (
    <Card className="shadow-card hover:shadow-medical transition-all duration-200 border-l-4 border-l-primary/20 hover:border-l-primary">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
            <Avatar className="h-10 w-10 sm:h-12 sm:w-12 ring-2 ring-primary/10 flex-shrink-0">
              <AvatarImage src={patient.avatar} alt={patient.name} />
              <AvatarFallback className="bg-primary-soft text-primary-foreground text-xs sm:text-sm">
                {patient.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-card-foreground truncate text-sm sm:text-base">
                {patient.name}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {patient.age} years, {patient.gender}
              </p>
              <p className="text-xs text-muted-foreground hidden sm:block">
                ID: {patient.id}
              </p>
            </div>
          </div>
          <Badge variant={getRiskColor(patient.riskLevel) as any} className="capitalize text-xs flex-shrink-0">
            {patient.riskLevel}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Vital Signs */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <div className="flex items-center space-x-1 sm:space-x-2">
            <Heart className={`h-3 w-3 sm:h-4 sm:w-4 ${getVitalStatus('heartRate', patient.vitals.heartRate) === 'warning' ? 'text-medical-warning' : 'text-medical-success'}`} />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">Heart Rate</p>
              <p className="text-xs sm:text-sm font-medium truncate">{patient.vitals.heartRate} bpm</p>
            </div>
          </div>

          <div className="flex items-center space-x-1 sm:space-x-2">
            <Droplets className={`h-3 w-3 sm:h-4 sm:w-4 ${getVitalStatus('oxygenSat', patient.vitals.oxygenSaturation) === 'normal' ? 'text-medical-success' : 'text-medical-warning'}`} />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">O2 Sat</p>
              <p className="text-xs sm:text-sm font-medium truncate">{patient.vitals.oxygenSaturation}%</p>
            </div>
          </div>

          <div className="flex items-center space-x-1 sm:space-x-2">
            <Thermometer className={`h-3 w-3 sm:h-4 sm:w-4 ${getVitalStatus('temperature', patient.vitals.temperature) === 'normal' ? 'text-medical-success' : 'text-medical-warning'}`} />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">Temperature</p>
              <p className="text-xs sm:text-sm font-medium truncate">{patient.vitals.temperature}°F</p>
            </div>
          </div>

          <div className="flex items-center space-x-1 sm:space-x-2">
            <MedicationIcon className={`h-3 w-3 sm:h-4 sm:w-4 text-${getMedicationStatusColor(patient.medicationStatus)}`} />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground">Medication</p>
              <p className="text-xs sm:text-sm font-medium capitalize truncate">{patient.medicationStatus}</p>
            </div>
          </div>
        </div>

        {/* Blood Pressure */}
        <div className="flex items-center justify-between py-2 border-t border-border">
          <span className="text-sm text-muted-foreground">Blood Pressure</span>
          <span className="text-sm font-medium">{patient.vitals.bloodPressure} mmHg</span>
        </div>

        {/* Conditions */}
        {patient.conditions.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Conditions</p>
            <div className="flex flex-wrap gap-1">
              {patient.conditions.slice(0, 2).map((condition, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {condition}
                </Badge>
              ))}
              {patient.conditions.length > 2 && (
                <Badge variant="outline" className="text-xs">
                  +{patient.conditions.length - 2} more
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Last Visit */}
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
          <span>Last visit</span>
          <span>{patient.lastVisit}</span>
        </div>

        {/* Action Button */}
        <Button 
          onClick={() => onViewDetails(patient.id)} 
          className="w-full mt-4"
          variant="default"
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  )
}