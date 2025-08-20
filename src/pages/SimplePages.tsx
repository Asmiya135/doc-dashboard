import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface SimplePageProps {
  title: string
  description: string
  icon?: React.ReactNode
}

function SimplePage({ title, description, icon }: SimplePageProps) {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3">
          {icon}
          <div>
            <h1 className="text-3xl font-bold text-foreground">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Coming Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              This feature is currently under development. Advanced {title.toLowerCase()} functionality 
              will be available in future updates.
            </p>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

// Export individual page components
export const Diagnostics = () => <SimplePage title="Diagnostics" description="Clinical diagnostic tools and assessments" />
export const LabResults = () => <SimplePage title="Lab Results" description="Laboratory test results and analysis" />
export const Imaging = () => <SimplePage title="Medical Imaging" description="Radiology and imaging management" />
export const Guidelines = () => <SimplePage title="Clinical Guidelines" description="Evidence-based clinical protocols" />
export const Reports = () => <SimplePage title="Reports" description="Generate and view clinical reports" />
export const Metrics = () => <SimplePage title="Quality Metrics" description="Performance and quality indicators" />
export const Messages = () => <SimplePage title="Messages" description="Secure messaging and communication" />
export const Alerts = () => <SimplePage title="Alerts" description="Clinical alerts and notifications" />
export const Settings = () => <SimplePage title="Settings" description="System preferences and configuration" />