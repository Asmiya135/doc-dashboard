import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Search, Calendar, TrendingUp, BarChart3 } from "lucide-react"
import { useState } from "react"

const reports = [
  {
    id: "1",
    title: "Monthly Patient Summary",
    type: "Clinical",
    date: "2024-01-20",
    status: "completed",
    size: "2.4 MB",
    description: "Comprehensive patient care summary for January 2024"
  },
  {
    id: "2",
    title: "Quality Metrics Report",
    type: "Quality",
    date: "2024-01-19",
    status: "completed",
    size: "1.8 MB",
    description: "Patient safety and quality indicators for Q4 2023"
  },
  {
    id: "3",
    title: "Financial Performance",
    type: "Financial",
    date: "2024-01-18",
    status: "processing",
    size: "3.2 MB",
    description: "Revenue and billing analytics for December 2023"
  },
  {
    id: "4",
    title: "Medication Adherence Study",
    type: "Research",
    date: "2024-01-17",
    status: "completed",
    size: "5.1 MB",
    description: "Analysis of patient medication compliance rates"
  }
]

const quickReports = [
  { name: "Today's Census", icon: BarChart3, description: "Current patient census and occupancy" },
  { name: "Daily Productivity", icon: TrendingUp, description: "Provider productivity metrics" },
  { name: "Lab Turnaround Times", icon: Calendar, description: "Laboratory efficiency analysis" },
  { name: "Patient Satisfaction", icon: FileText, description: "Recent patient feedback scores" }
]

export default function Reports() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("all")

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterType === "all" || report.type.toLowerCase() === filterType
    return matchesSearch && matchesFilter
  })

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Clinical Reports</h1>
            <p className="text-muted-foreground">Generate and manage clinical and administrative reports</p>
          </div>
          <Button className="gap-2">
            <FileText className="h-4 w-4" />
            Create Report
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {quickReports.map((report, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <report.icon className="h-5 w-5 text-primary" />
                  <h3 className="font-medium">{report.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{report.description}</p>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  Generate
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search reports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 border border-border rounded-md"
          >
            <option value="all">All Types</option>
            <option value="clinical">Clinical</option>
            <option value="quality">Quality</option>
            <option value="financial">Financial</option>
            <option value="research">Research</option>
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {filteredReports.map((report) => (
              <Card key={report.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{report.title}</h3>
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary">{report.type}</Badge>
                        <span className="text-xs text-muted-foreground">{report.size}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{report.date}</span>
                      </div>
                    </div>
                    <Badge variant={
                      report.status === 'completed' ? 'default' :
                      report.status === 'processing' ? 'secondary' : 'outline'
                    }>
                      {report.status}
                    </Badge>
                  </div>

                  <div className="flex gap-2">
                    {report.status === 'completed' && (
                      <>
                        <Button variant="outline" size="sm" className="gap-1">
                          <Download className="h-3 w-3" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </>
                    )}
                    <Button variant="outline" size="sm">
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Report Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Reports This Month</span>
                  <span className="font-semibold">24</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Scheduled Reports</span>
                  <span className="font-semibold">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Storage Used</span>
                  <span className="font-semibold">45.2 GB</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Scheduled Reports</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 border border-border rounded-lg">
                  <h4 className="font-medium text-sm">Weekly Census Report</h4>
                  <p className="text-xs text-muted-foreground">Every Monday at 9:00 AM</p>
                  <Badge variant="outline" className="text-xs mt-1">Active</Badge>
                </div>
                <div className="p-3 border border-border rounded-lg">
                  <h4 className="font-medium text-sm">Monthly Quality Metrics</h4>
                  <p className="text-xs text-muted-foreground">Last day of each month</p>
                  <Badge variant="outline" className="text-xs mt-1">Active</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Downloads</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm">
                  <p className="font-medium">Patient Demographics</p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium">Medication Report</p>
                  <p className="text-xs text-muted-foreground">1 day ago</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium">Quality Dashboard</p>
                  <p className="text-xs text-muted-foreground">3 days ago</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}