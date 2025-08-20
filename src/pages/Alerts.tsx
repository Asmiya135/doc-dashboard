import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Bell, CheckCircle, Clock, Filter, X } from "lucide-react"
import { useState } from "react"

const alerts = [
  {
    id: "1",
    type: "critical",
    title: "Critical Lab Value",
    message: "Patient John Doe - Potassium level critically low at 2.1 mEq/L",
    patient: "John Doe",
    room: "204A",
    timestamp: "2 min ago",
    status: "active",
    category: "laboratory"
  },
  {
    id: "2",
    type: "urgent",
    title: "Drug Interaction Alert",
    message: "Potential interaction between Warfarin and newly prescribed Ciprofloxacin",
    patient: "Jane Smith",
    room: "156B",
    timestamp: "5 min ago",
    status: "active",
    category: "medication"
  },
  {
    id: "3",
    type: "warning",
    title: "Vital Signs Abnormal",
    message: "Blood pressure elevated: 180/110 mmHg - requires attention",
    patient: "Bob Johnson",
    room: "302C",
    timestamp: "15 min ago",
    status: "acknowledged",
    category: "vitals"
  },
  {
    id: "4",
    type: "info",
    title: "Discharge Planning",
    message: "Patient ready for discharge - awaiting physician approval",
    patient: "Alice Brown",
    room: "210A",
    timestamp: "30 min ago",
    status: "resolved",
    category: "administrative"
  },
  {
    id: "5",
    type: "critical",
    title: "Fall Risk Alert",
    message: "High fall risk patient attempting to ambulate without assistance",
    patient: "Mike Wilson",
    room: "115C",
    timestamp: "1 hour ago",
    status: "active",
    category: "safety"
  }
]

const alertCategories = ["All", "Laboratory", "Medication", "Vitals", "Safety", "Administrative"]
const alertStatuses = ["All", "Active", "Acknowledged", "Resolved"]

export default function Alerts() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedStatus, setSelectedStatus] = useState("All")

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.message.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || alert.category.toLowerCase() === selectedCategory.toLowerCase()
    const matchesStatus = selectedStatus === "All" || alert.status.toLowerCase() === selectedStatus.toLowerCase()
    return matchesSearch && matchesCategory && matchesStatus
  })

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      case 'urgent':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      default:
        return <Bell className="h-4 w-4 text-blue-500" />
    }
  }

  const getAlertBadgeVariant = (type: string) => {
    switch (type) {
      case 'critical':
        return 'destructive'
      case 'urgent':
        return 'default'
      case 'warning':
        return 'secondary'
      default:
        return 'outline'
    }
  }

  const acknowledgeAlert = (alertId: string) => {
    // Handle alert acknowledgment
    console.log('Acknowledging alert:', alertId)
  }

  const resolveAlert = (alertId: string) => {
    // Handle alert resolution
    console.log('Resolving alert:', alertId)
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Clinical Alerts</h1>
            <p className="text-muted-foreground">Real-time clinical alerts and notifications</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Customize Alerts
            </Button>
            <Button className="gap-2">
              <Bell className="h-4 w-4" />
              Alert Settings
            </Button>
          </div>
        </div>

        {/* Alert Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-destructive" />
                <span className="text-sm font-medium">Critical Alerts</span>
              </div>
              <p className="text-2xl font-bold text-destructive">2</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Bell className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-medium">Active Alerts</span>
              </div>
              <p className="text-2xl font-bold">8</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium">Resolved Today</span>
              </div>
              <p className="text-2xl font-bold">15</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-medium">Avg Response Time</span>
              </div>
              <p className="text-2xl font-bold">8 min</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 items-center">
          <Input
            placeholder="Search alerts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-xs"
          />
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-border rounded-md"
          >
            {alertCategories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          <select 
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 border border-border rounded-md"
          >
            {alertStatuses.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {filteredAlerts.map((alert) => (
            <Card key={alert.id} className={`${
              alert.type === 'critical' ? 'border-destructive/50 shadow-md' :
              alert.type === 'urgent' ? 'border-orange-500/50' : ''
            }`}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{alert.title}</h3>
                        <Badge variant={getAlertBadgeVariant(alert.type)}>
                          {alert.type}
                        </Badge>
                        <Badge variant="outline">
                          {alert.category}
                        </Badge>
                        <Badge variant={
                          alert.status === 'active' ? 'destructive' :
                          alert.status === 'acknowledged' ? 'secondary' : 'default'
                        }>
                          {alert.status}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Patient: <span className="font-medium">{alert.patient}</span></span>
                        <span>Room: <span className="font-medium">{alert.room}</span></span>
                        <span>Time: <span className="font-medium">{alert.timestamp}</span></span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {alert.status === 'active' && (
                      <>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => acknowledgeAlert(alert.id)}
                        >
                          Acknowledge
                        </Button>
                        <Button 
                          variant="default" 
                          size="sm"
                          onClick={() => resolveAlert(alert.id)}
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Resolve
                        </Button>
                      </>
                    )}
                    {alert.status === 'acknowledged' && (
                      <Button 
                        variant="default" 
                        size="sm"
                        onClick={() => resolveAlert(alert.id)}
                      >
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Resolve
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAlerts.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No alerts found</h3>
              <p className="text-muted-foreground">No alerts match your current filters.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}