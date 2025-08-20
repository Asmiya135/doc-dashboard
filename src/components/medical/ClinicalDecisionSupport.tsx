import { useState } from "react"
import { Brain, AlertTriangle, BookOpen, TrendingUp, ChevronRight, Pill, Heart, Activity } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"

interface DiagnosticSuggestion {
  condition: string
  confidence: number
  evidence: string[]
  recommendations: string[]
}

interface DrugInteraction {
  severity: 'minor' | 'moderate' | 'severe'
  drugs: string[]
  description: string
  recommendation: string
}

interface ClinicalAlert {
  type: 'drug_interaction' | 'guideline' | 'lab_critical' | 'vital_abnormal'
  priority: 'low' | 'medium' | 'high' | 'critical'
  title: string
  description: string
  action?: string
}

interface ClinicalDecisionSupportProps {
  patientId: string
  diagnosticSuggestions: DiagnosticSuggestion[]
  drugInteractions: DrugInteraction[]
  alerts: ClinicalAlert[]
  onViewGuidelines: (condition: string) => void
  onResolveAlert: (index: number) => void
}

export function ClinicalDecisionSupport({
  patientId,
  diagnosticSuggestions,
  drugInteractions,
  alerts,
  onViewGuidelines,
  onResolveAlert
}: ClinicalDecisionSupportProps) {
  const [expandedSuggestion, setExpandedSuggestion] = useState<number | null>(null)

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'medical-success'
    if (confidence >= 60) return 'medical-warning'
    return 'secondary'
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe': return 'medical-critical'
      case 'moderate': return 'medical-warning'
      case 'minor': return 'secondary'
      default: return 'secondary'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'medical-critical'
      case 'high': return 'medical-warning'
      case 'medium': return 'secondary'
      case 'low': return 'muted'
      default: return 'secondary'
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'drug_interaction': return Pill
      case 'guideline': return BookOpen
      case 'lab_critical': return Activity
      case 'vital_abnormal': return Heart
      default: return AlertTriangle
    }
  }

  return (
    <div className="space-y-6">
      {/* AI Diagnostic Suggestions */}
      <Card className="shadow-card">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center space-x-2 text-primary">
            <Brain className="h-5 w-5" />
            <span>AI Diagnostic Suggestions</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {diagnosticSuggestions.map((suggestion, index) => (
            <div key={index} className="border border-border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <Heart className="h-5 w-5 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-card-foreground truncate">
                      {suggestion.condition}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant={getConfidenceColor(suggestion.confidence) as any}>
                        {suggestion.confidence >= 80 ? 'High' : suggestion.confidence >= 60 ? 'Moderate' : 'Low'} confidence
                      </Badge>
                      <Progress value={suggestion.confidence} className="w-20 h-2" />
                      <span className="text-xs text-muted-foreground">{suggestion.confidence}%</span>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpandedSuggestion(expandedSuggestion === index ? null : index)}
                >
                  <ChevronRight className={`h-4 w-4 transition-transform ${expandedSuggestion === index ? 'rotate-90' : ''}`} />
                </Button>
              </div>

              {expandedSuggestion === index && (
                <div className="space-y-3 pt-3 border-t border-border">
                  <div>
                    <h5 className="text-sm font-medium text-card-foreground mb-2">Supporting Evidence:</h5>
                    <ul className="space-y-1">
                      {suggestion.evidence.map((evidence, evidenceIndex) => (
                        <li key={evidenceIndex} className="text-sm text-muted-foreground flex items-start space-x-2">
                          <span className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span>{evidence}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-sm font-medium text-card-foreground mb-2">Recommendations:</h5>
                    <ul className="space-y-1">
                      {suggestion.recommendations.map((rec, recIndex) => (
                        <li key={recIndex} className="text-sm text-muted-foreground flex items-start space-x-2">
                          <TrendingUp className="h-3 w-3 text-primary mt-1 flex-shrink-0" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => onViewGuidelines(suggestion.condition)}
                    className="mt-2"
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    View Guidelines
                  </Button>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Drug Interactions */}
      {drugInteractions.length > 0 && (
        <Card className="shadow-card">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-2 text-medical-warning">
              <AlertTriangle className="h-5 w-5" />
              <span>Drug Interactions</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {drugInteractions.map((interaction, index) => (
              <div key={index} className="border border-medical-warning/20 rounded-lg p-4 bg-medical-warning/5">
                <div className="flex items-start space-x-3">
                  <Pill className="h-5 w-5 text-medical-warning flex-shrink-0 mt-0.5" />
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center space-x-2">
                      <Badge variant={getSeverityColor(interaction.severity) as any} className="capitalize">
                        {interaction.severity}
                      </Badge>
                      <span className="text-sm font-medium text-card-foreground">
                        {interaction.drugs.join(' + ')}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {interaction.description}
                    </p>
                    <p className="text-sm font-medium text-card-foreground">
                      Recommendation: {interaction.recommendation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Clinical Alerts */}
      {alerts.length > 0 && (
        <Card className="shadow-card">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-2 text-medical-critical">
              <AlertTriangle className="h-5 w-5" />
              <span>Notifications</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((alert, index) => {
              const AlertIcon = getAlertIcon(alert.type)
              return (
                <div key={index} className="flex items-start space-x-3 p-3 border border-border rounded-lg">
                  <AlertIcon className={`h-5 w-5 text-${getPriorityColor(alert.priority)} flex-shrink-0 mt-0.5`} />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center space-x-2">
                      <Badge variant={getPriorityColor(alert.priority) as any} className="capitalize">
                        {alert.priority}
                      </Badge>
                      <h4 className="text-sm font-semibold text-card-foreground">
                        {alert.title}
                      </h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {alert.description}
                    </p>
                    {alert.action && (
                      <p className="text-sm font-medium text-primary">
                        Action: {alert.action}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onResolveAlert(index)}
                  >
                    Resolve
                  </Button>
                </div>
              )
            })}
          </CardContent>
        </Card>
      )}
    </div>
  )
}