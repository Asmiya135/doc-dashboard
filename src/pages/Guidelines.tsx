import { DashboardLayout } from "@/components/medical/DashboardLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, BookOpen, Star, Clock, ExternalLink } from "lucide-react"
import { useState } from "react"

const guidelines = [
  {
    id: "1",
    title: "Hypertension Management Guidelines",
    organization: "American Heart Association",
    category: "Cardiology",
    lastUpdated: "2023-12-15",
    version: "2024.1",
    evidence: "Grade A",
    keywords: ["hypertension", "blood pressure", "cardiovascular"],
    summary: "Comprehensive guidelines for the prevention, detection, evaluation, and management of high blood pressure in adults.",
    isFavorite: true
  },
  {
    id: "2",
    title: "Diabetes Management Standards",
    organization: "American Diabetes Association",
    category: "Endocrinology",
    lastUpdated: "2024-01-10",
    version: "2024.2",
    evidence: "Grade A",
    keywords: ["diabetes", "glucose", "insulin"],
    summary: "Evidence-based recommendations for diabetes care including screening, diagnosis, and treatment protocols.",
    isFavorite: false
  },
  {
    id: "3",
    title: "Antibiotic Stewardship Guidelines",
    organization: "CDC",
    category: "Infectious Disease",
    lastUpdated: "2023-11-20",
    version: "2023.4",
    evidence: "Grade B",
    keywords: ["antibiotics", "resistance", "stewardship"],
    summary: "Best practices for appropriate antibiotic use to combat antimicrobial resistance.",
    isFavorite: true
  },
  {
    id: "4",
    title: "Depression Screening & Treatment",
    organization: "USPSTF",
    category: "Mental Health",
    lastUpdated: "2023-10-05",
    version: "2023.3",
    evidence: "Grade A",
    keywords: ["depression", "mental health", "screening"],
    summary: "Recommendations for screening and treating major depressive disorder in adults.",
    isFavorite: false
  }
]

const recentlyViewed = [
  { title: "COVID-19 Treatment Guidelines", time: "2 hours ago" },
  { title: "Pneumonia Management", time: "1 day ago" },
  { title: "Chest Pain Evaluation", time: "3 days ago" }
]

const categories = ["All", "Cardiology", "Endocrinology", "Infectious Disease", "Mental Health", "Pulmonology", "Gastroenterology"]

export default function Guidelines() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedGuideline, setSelectedGuideline] = useState<string | null>(null)
  const [favorites, setFavorites] = useState<string[]>(["1", "3"])

  const filteredGuidelines = guidelines.filter(guideline => {
    const matchesSearch = guideline.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         guideline.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === "All" || guideline.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    )
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Clinical Guidelines</h1>
            <p className="text-muted-foreground">Evidence-based clinical protocols and recommendations</p>
          </div>
          <Button className="gap-2">
            <BookOpen className="h-4 w-4" />
            Request Guideline
          </Button>
        </div>

        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search guidelines by title or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {filteredGuidelines.map((guideline) => (
              <Card key={guideline.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{guideline.title}</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleFavorite(guideline.id)}
                          className="p-1 h-auto"
                        >
                          <Star className={`h-4 w-4 ${favorites.includes(guideline.id) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`} />
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{guideline.organization}</p>
                      <p className="text-sm text-muted-foreground">{guideline.summary}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="secondary">{guideline.category}</Badge>
                    <Badge variant="outline">Evidence: {guideline.evidence}</Badge>
                    <Badge variant="outline">v{guideline.version}</Badge>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <span>Last updated: {guideline.lastUpdated}</span>
                    <div className="flex gap-1">
                      {guideline.keywords.slice(0, 3).map((keyword, index) => (
                        <span key={index} className="bg-accent/50 px-2 py-1 rounded">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedGuideline(guideline.id)}
                    >
                      View Full Guideline
                    </Button>
                    <Button variant="outline" size="sm" className="gap-1">
                      <ExternalLink className="h-3 w-3" />
                      Original Source
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  My Favorites
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {guidelines
                  .filter(g => favorites.includes(g.id))
                  .map((guideline) => (
                  <div key={guideline.id} className="p-3 border border-border rounded-lg">
                    <h4 className="font-medium text-sm">{guideline.title}</h4>
                    <p className="text-xs text-muted-foreground">{guideline.organization}</p>
                    <Badge variant="secondary" className="text-xs mt-1">
                      {guideline.category}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recently Viewed
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentlyViewed.map((item, index) => (
                  <div key={index} className="p-3 border border-border rounded-lg">
                    <h4 className="font-medium text-sm">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Guidelines</span>
                  <span className="font-semibold">127</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Favorites</span>
                  <span className="font-semibold">{favorites.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Updated This Month</span>
                  <span className="font-semibold">8</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {selectedGuideline && (
          <Card>
            <CardHeader>
              <CardTitle>Guideline Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-accent/20 rounded-lg">
                  <h4 className="font-medium mb-2">Key Recommendations</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Initial blood pressure target: &lt;130/80 mmHg for most adults</li>
                    <li>• Lifestyle modifications as first-line therapy</li>
                    <li>• ACE inhibitors or ARBs as preferred initial medications</li>
                    <li>• Regular monitoring and medication adjustments as needed</li>
                  </ul>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Implementation Notes</h4>
                    <p className="text-sm text-muted-foreground">
                      Consider patient-specific factors including age, comorbidities, and medication tolerance when applying these guidelines.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Quality Measures</h4>
                    <p className="text-sm text-muted-foreground">
                      Blood pressure control rates, medication adherence, and cardiovascular outcomes tracking.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}