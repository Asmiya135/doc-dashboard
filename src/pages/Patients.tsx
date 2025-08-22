import { useState } from "react"
import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { PatientCard } from "@/components/medical/PatientCard"
import { mockPatients } from "@/data/mockPatients"
import { PatientDetailsModal } from "@/components/medical/PatientDetailsModal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, UserPlus, Filter } from "lucide-react"

export default function Patients() {
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPatients = mockPatients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const selectedPatient = selectedPatientId 
    ? mockPatients.find(p => p.id === selectedPatientId)
    : null

  return (
    <DashboardLayout>
      <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Patient Records</h1>
            <p className="text-muted-foreground">Manage and monitor all patients</p>
          </div>
          <Button className="gap-2 w-full sm:w-auto">
            <UserPlus className="h-4 w-4" />
            <span className="sm:inline">Add Patient</span>
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search patients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {filteredPatients.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onViewDetails={setSelectedPatientId}
            />
          ))}
        </div>

        <PatientDetailsModal
          patient={selectedPatient}
          open={!!selectedPatientId}
          onClose={() => setSelectedPatientId(null)}
        />
      </div>
    </DashboardLayout>
  )
}