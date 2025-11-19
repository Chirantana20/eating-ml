import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AlertCircle, Heart, Phone, ExternalLink, RotateCcw } from "lucide-react";

interface ResultsProps {
  questionnaireData: any;
  ogttData: any;
  onRestart: () => void;
}

export const ResultsSection = ({ questionnaireData, ogttData, onRestart }: ResultsProps) => {
  const { scoffScore, bingeScore } = questionnaireData;

  // Risk assessment logic
  const getRiskLevel = () => {
    if (scoffScore >= 2) return "high";
    if (bingeScore >= 6) return "moderate-high";
    if (bingeScore >= 3 || scoffScore >= 1) return "moderate";
    return "low";
  };

  const riskLevel = getRiskLevel();

  const getRiskMessage = () => {
    switch (riskLevel) {
      case "high":
        return {
          title: "Screening Indicates Possible Concern",
          message: "Your responses suggest patterns that may benefit from professional evaluation. This is not a diagnosis, but we strongly encourage you to speak with a healthcare provider or mental health professional.",
          color: "destructive",
        };
      case "moderate-high":
        return {
          title: "Some Concerning Patterns Detected",
          message: "Your responses indicate some behaviors that may warrant attention. Consider reaching out to a healthcare professional for a proper assessment and support.",
          color: "secondary",
        };
      case "moderate":
        return {
          title: "Some Areas to Monitor",
          message: "Your responses show some patterns worth being mindful of. While not immediately concerning, it may be helpful to stay aware of your relationship with food and seek support if needed.",
          color: "accent",
        };
      default:
        return {
          title: "Low Risk Indicated",
          message: "Your responses don't indicate significant concerns at this time. Continue maintaining healthy eating patterns and reach out for support if things change.",
          color: "primary",
        };
    }
  };

  const result = getRiskMessage();

  const getOGTTAnalysis = () => {
    if (!ogttData) return null;

    const { fasting, twoHour } = ogttData;
    let status = "Normal";
    let message = "Your glucose tolerance appears to be within normal ranges.";

    if (fasting >= 126 || twoHour >= 200) {
      status = "Concerning";
      message = "Your glucose levels suggest possible diabetes. Please consult a healthcare provider immediately.";
    } else if (fasting >= 100 || twoHour >= 140) {
      status = "Prediabetic Range";
      message = "Your glucose levels are elevated. This may be associated with increased binge eating risk. Consider discussing with your doctor.";
    }

    return { status, message };
  };

  const ogttAnalysis = getOGTTAnalysis();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4 animate-in fade-in duration-500">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-healing mb-2">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              Your Screening Results
            </h1>
            <p className="text-lg text-muted-foreground">
              Remember: This is a screening tool, not a diagnosis
            </p>
          </div>

          {/* Main Result */}
          <Card className={`p-8 border-2 border-${result.color} shadow-soft animate-in slide-in-from-bottom-4 duration-500 delay-100`}>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-full bg-${result.color}/10 flex items-center justify-center flex-shrink-0`}>
                  <AlertCircle className={`w-6 h-6 text-${result.color}`} />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-semibold text-foreground mb-2">
                    {result.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {result.message}
                  </p>
                </div>
              </div>
              
              {scoffScore >= 2 && (
                <div className="mt-4 p-4 bg-destructive/5 rounded-lg border border-destructive/20">
                  <p className="text-sm text-foreground">
                    <strong>Important:</strong> A SCOFF score of 2 or higher suggests a possible eating disorder. Professional evaluation is strongly recommended.
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* OGTT Results */}
          {ogttAnalysis && (
            <Card className="p-8 bg-card border-border shadow-soft animate-in slide-in-from-bottom-4 duration-500 delay-200">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                OGTT Analysis
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="font-semibold text-foreground">{ogttAnalysis.status}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {ogttAnalysis.message}
                </p>
              </div>
            </Card>
          )}

          {/* Resources */}
          <Card className="p-8 bg-gradient-warm border-border shadow-soft animate-in slide-in-from-bottom-4 duration-500 delay-300">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Support & Resources
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-background/50 rounded-lg border border-border hover:shadow-md transition-all">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">
                    National Eating Disorders Association (NEDA)
                  </h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Call: 1-800-931-2237 | Text "NEDA" to 741741
                  </p>
                  <Button variant="outline" size="sm" className="text-xs" asChild>
                    <a href="https://www.nationaleatingdisorders.org" target="_blank" rel="noopener noreferrer">
                      Visit Website <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </Button>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-background/50 rounded-lg border border-border hover:shadow-md transition-all">
                <Heart className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground mb-1">
                    Find a Therapist
                  </h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Connect with licensed eating disorder specialists
                  </p>
                  <Button variant="outline" size="sm" className="text-xs" asChild>
                    <a href="https://www.psychologytoday.com/us/therapists/eating-disorders" target="_blank" rel="noopener noreferrer">
                      Search Therapists <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Next Steps */}
          <div className="text-center space-y-4 animate-in slide-in-from-bottom-4 duration-500 delay-500">
            <Button
              variant="outline"
              size="lg"
              onClick={onRestart}
              className="rounded-full"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Take Screening Again
            </Button>
            <p className="text-sm text-muted-foreground">
              Early intervention makes a difference. Don't hesitate to reach out for help.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
