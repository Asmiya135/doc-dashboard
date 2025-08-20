import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Settings as SettingsIcon, User, Bell, Shield, Palette, Database } from "lucide-react"
import { useState } from "react"

export default function Settings() {
  const [notifications, setNotifications] = useState({
    criticalAlerts: true,
    labResults: true,
    appointments: false,
    messages: true,
    systemUpdates: false
  })

  const [preferences, setPreferences] = useState({
    darkMode: false,
    compactView: false,
    autoSave: true,
    soundAlerts: true
  })

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">System preferences and configuration</p>
          </div>
          <Button className="gap-2">
            <SettingsIcon className="h-4 w-4" />
            Save Changes
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profile Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="Dr. John" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Smith" />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue="john.smith@hospital.com" />
                </div>
                
                <div>
                  <Label htmlFor="department">Department</Label>
                  <Input id="department" defaultValue="Internal Medicine" />
                </div>
                
                <div>
                  <Label htmlFor="license">Medical License</Label>
                  <div className="flex items-center gap-2">
                    <Input id="license" defaultValue="MD123456" />
                    <Badge variant="default">Verified</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="criticalAlerts">Critical Alerts</Label>
                    <p className="text-sm text-muted-foreground">Receive immediate notifications for critical patient events</p>
                  </div>
                  <Switch 
                    id="criticalAlerts"
                    checked={notifications.criticalAlerts}
                    onCheckedChange={(checked) => setNotifications(prev => ({...prev, criticalAlerts: checked}))}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="labResults">Lab Results</Label>
                    <p className="text-sm text-muted-foreground">Get notified when lab results are available</p>
                  </div>
                  <Switch 
                    id="labResults"
                    checked={notifications.labResults}
                    onCheckedChange={(checked) => setNotifications(prev => ({...prev, labResults: checked}))}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="appointments">Appointment Reminders</Label>
                    <p className="text-sm text-muted-foreground">Receive reminders for upcoming appointments</p>
                  </div>
                  <Switch 
                    id="appointments"
                    checked={notifications.appointments}
                    onCheckedChange={(checked) => setNotifications(prev => ({...prev, appointments: checked}))}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="messages">Messages</Label>
                    <p className="text-sm text-muted-foreground">Get notified of new secure messages</p>
                  </div>
                  <Switch 
                    id="messages"
                    checked={notifications.messages}
                    onCheckedChange={(checked) => setNotifications(prev => ({...prev, messages: checked}))}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="systemUpdates">System Updates</Label>
                    <p className="text-sm text-muted-foreground">Receive notifications about system maintenance and updates</p>
                  </div>
                  <Switch 
                    id="systemUpdates"
                    checked={notifications.systemUpdates}
                    onCheckedChange={(checked) => setNotifications(prev => ({...prev, systemUpdates: checked}))}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Display Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Display Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="darkMode">Dark Mode</Label>
                    <p className="text-sm text-muted-foreground">Use dark theme for better visibility in low light</p>
                  </div>
                  <Switch 
                    id="darkMode"
                    checked={preferences.darkMode}
                    onCheckedChange={(checked) => setPreferences(prev => ({...prev, darkMode: checked}))}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="compactView">Compact View</Label>
                    <p className="text-sm text-muted-foreground">Display more information in less space</p>
                  </div>
                  <Switch 
                    id="compactView"
                    checked={preferences.compactView}
                    onCheckedChange={(checked) => setPreferences(prev => ({...prev, compactView: checked}))}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="autoSave">Auto-save Documents</Label>
                    <p className="text-sm text-muted-foreground">Automatically save clinical notes and documents</p>
                  </div>
                  <Switch 
                    id="autoSave"
                    checked={preferences.autoSave}
                    onCheckedChange={(checked) => setPreferences(prev => ({...prev, autoSave: checked}))}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="soundAlerts">Sound Alerts</Label>
                    <p className="text-sm text-muted-foreground">Play audio notifications for critical alerts</p>
                  </div>
                  <Switch 
                    id="soundAlerts"
                    checked={preferences.soundAlerts}
                    onCheckedChange={(checked) => setPreferences(prev => ({...prev, soundAlerts: checked}))}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Security Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full">
                  Change Password
                </Button>
                <Button variant="outline" className="w-full">
                  Two-Factor Authentication
                </Button>
                <Button variant="outline" className="w-full">
                  Session Management
                </Button>
                <Separator />
                <div className="text-sm">
                  <p className="font-medium">Last Login</p>
                  <p className="text-muted-foreground">Today at 8:30 AM</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium">Active Sessions</p>
                  <p className="text-muted-foreground">2 devices</p>
                </div>
              </CardContent>
            </Card>

            {/* Data & Privacy */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Data & Privacy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full">
                  Export Data
                </Button>
                <Button variant="outline" className="w-full">
                  Privacy Settings
                </Button>
                <Button variant="outline" className="w-full">
                  Audit Log
                </Button>
                <Separator />
                <div className="text-sm">
                  <p className="font-medium">Storage Used</p>
                  <p className="text-muted-foreground">2.4 GB of 10 GB</p>
                </div>
              </CardContent>
            </Card>

            {/* System Information */}
            <Card>
              <CardHeader>
                <CardTitle>System Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Version:</span>
                  <span>2.1.4</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Update:</span>
                  <span>Jan 15, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span>Server Status:</span>
                  <Badge variant="default">Online</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Uptime:</span>
                  <span>99.9%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}