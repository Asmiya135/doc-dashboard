import { ReactNode } from "react"
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "./AppSidebar"
import { Bell, Search, Calendar, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

interface DashboardLayoutProps {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        
        <SidebarInset className="flex-1">
          {/* Header */}
          <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-14 sm:h-16 items-center justify-between px-3 sm:px-6">
              <div className="flex items-center space-x-2 sm:space-x-4">
                <SidebarTrigger className="h-8 w-8" />
                <Separator orientation="vertical" className="h-6 hidden sm:block" />
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                    <span className="text-sm font-bold text-white">Dr</span>
                  </div>
                  <h1 className="text-lg sm:text-xl font-semibold text-foreground hidden sm:block">Medical Dashboard</h1>
                  <h1 className="text-lg font-semibold text-foreground sm:hidden">MediCore</h1>
                </div>
              </div>

              <div className="flex items-center space-x-2 sm:space-x-4">
                {/* Search - Hidden on mobile */}
                <div className="relative hidden lg:block">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search patients, conditions..."
                    className="w-48 xl:w-64 pl-10 bg-muted/50 border-border"
                  />
                </div>

                {/* Mobile Search Button */}
                <Button variant="ghost" size="sm" className="lg:hidden">
                  <Search className="h-4 w-4" />
                  <span className="sr-only">Search</span>
                </Button>

                {/* Quick Actions */}
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <Button variant="ghost" size="sm" className="relative hidden sm:flex">
                    <Calendar className="h-4 w-4" />
                    <span className="sr-only">Appointments</span>
                  </Button>
                  
                  <Button variant="ghost" size="sm" className="relative">
                    <MessageSquare className="h-4 w-4" />
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center p-0 text-xs bg-primary">
                      2
                    </Badge>
                    <span className="sr-only">Messages</span>
                  </Button>

                  <Button variant="ghost" size="sm" className="relative">
                    <Bell className="h-4 w-4" />
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center p-0 text-xs bg-medical-critical">
                      3
                    </Badge>
                    <span className="sr-only">Notifications</span>
                  </Button>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}