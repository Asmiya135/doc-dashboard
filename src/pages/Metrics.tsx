import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart3, TrendingUp, Target, Clock, AlertCircle, CheckCircle } from "lucide-react"

const qualityMetrics = [
  {
    name: "Patient Satisfaction Score",
    value: "4.7/5.0",
    trend: "+0.2",
    status: "excellent",
    target: "4.5",
    description: "Average patient satisfaction rating"
  },
  {
    name: "Readmission Rate",
    value: "8.3%",
    trend: "-1.2%", 
    status: "good",
    target: "<10%",
    description: "30-day hospital readmission rate"
  },
  {
    name: "Average Length of Stay",
    value: "3.2 days",
    trend: "-0.3",
    status: "good",
    target: "3.5 days",
    description: "Average patient length of stay"
  },
  {
    name: "Medication Errors",
    value: "0.12%",
    trend: "-0.05%",
    status: "excellent",
    target: "<0.2%",
    description: "Medication error rate per administered dose"
  }
]

const performanceMetrics = [
  {
    name: "Patient Volume",
    value: "127",
    period: "This Month",
    change: "+12%"
  },
  {
    name: "Avg Consultation Time",
    value: "18 min",
    period: "This Week",
    change: "-2 min"
  },
  {
    name: "Documentation Completion",
    value: "96%",
    period: "Today",
    change: "+3%"
  },
  {
    name: "Patient Wait Time",
    value: "12 min",
    period: "Today",
    change: "-5 min"
  }
]

const clinicalOutcomes = [
  {
    condition: "Diabetes Management",
    target: "HbA1c <7%",
    achieved: "89%",
    status: "good"
  },
  {
    condition: "Hypertension Control",
    target: "BP <140/90",
    achieved: "92%",
    status: "excellent"
  },
  {
    condition: "Cholesterol Management",
    target: "LDL <100",
    achieved: "78%",
    status: "needs_attention"
  }
]

export default function Metrics() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Quality Metrics</h1>
            <p className="text-muted-foreground">Performance indicators and quality measures</p>
          </div>
          <Button className="gap-2">
            <BarChart3 className="h-4 w-4" />
            Export Dashboard
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {performanceMetrics.map((metric, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-muted-foreground">{metric.name}</h3>
                  <TrendingUp className="h-4 w-4 text-primary" />
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold">{metric.value}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {metric.change}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{metric.period}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Quality Indicators
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {qualityMetrics.map((metric, index) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold">{metric.name}</h4>
                      <p className="text-sm text-muted-foreground">{metric.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {metric.status === 'excellent' && <CheckCircle className="h-4 w-4 text-green-500" />}
                      {metric.status === 'good' && <CheckCircle className="h-4 w-4 text-blue-500" />}
                      {metric.status === 'needs_attention' && <AlertCircle className="h-4 w-4 text-yellow-500" />}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-lg font-bold">{metric.value}</span>
                      <Badge variant={
                        metric.trend.startsWith('+') ? 'default' : 'secondary'
                      } className="text-xs">
                        {metric.trend}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Target</p>
                      <p className="text-sm font-medium">{metric.target}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Clinical Outcomes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {clinicalOutcomes.map((outcome, index) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{outcome.condition}</h4>
                    <Badge variant={
                      outcome.status === 'excellent' ? 'default' :
                      outcome.status === 'good' ? 'secondary' : 'destructive'
                    }>
                      {outcome.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Target:</span>
                      <span>{outcome.target}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Achieved:</span>
                      <span className="font-semibold">{outcome.achieved}</span>
                    </div>
                    
                    <div className="w-full bg-accent rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: outcome.achieved }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}

              <Card className="mt-4">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">Performance Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Goals Met:</span>
                      <span className="font-semibold">7/10</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Areas for Improvement:</span>
                      <span className="font-semibold">3</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Overall Score:</span>
                      <span className="font-semibold text-primary">85%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Trending Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-accent/20 rounded-lg">
                <h4 className="font-medium mb-2">Patient Safety Events</h4>
                <p className="text-2xl font-bold text-green-600">2</p>
                <p className="text-sm text-muted-foreground">-50% from last month</p>
              </div>
              <div className="p-4 bg-accent/20 rounded-lg">
                <h4 className="font-medium mb-2">Staff Satisfaction</h4>
                <p className="text-2xl font-bold text-blue-600">4.2/5</p>
                <p className="text-sm text-muted-foreground">+0.3 from last quarter</p>
              </div>
              <div className="p-4 bg-accent/20 rounded-lg">
                <h4 className="font-medium mb-2">Cost Per Patient</h4>
                <p className="text-2xl font-bold text-purple-600">$2,847</p>
                <p className="text-sm text-muted-foreground">-8% from target</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}