import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Shield, Activity } from "lucide-react";
import { QuestionnaireSection } from "@/components/QuestionnaireSection";
import { OGTTSection } from "@/components/OGTTSection";
import { ResultsSection } from "@/components/ResultsSection";

type Section = "landing" | "questionnaire" | "ogtt" | "results";

const Index = () => {
  const [currentSection, setCurrentSection] = useState<Section>("landing");
  const [questionnaireData, setQuestionnaireData] = useState<any>(null);
  const [ogttData, setOGTTData] = useState<any>(null);

  const handleQuestionnaireComplete = (data: any) => {
    setQuestionnaireData(data);
    setCurrentSection("ogtt");
  };

  const handleOGTTComplete = (data: any) => {
    setOGTTData(data);
    setCurrentSection("results");
  };

  const handleSkipOGTT = () => {
    setCurrentSection("results");
  };

  if (currentSection === "questionnaire") {
    return <QuestionnaireSection onComplete={handleQuestionnaireComplete} />;
  }

  if (currentSection === "ogtt") {
    return (
      <OGTTSection
        onComplete={handleOGTTComplete}
        onSkip={handleSkipOGTT}
      />
    );
  }

  if (currentSection === "results") {
    return (
      <ResultsSection
        questionnaireData={questionnaireData}
        ogttData={ogttData}
        onRestart={() => {
          setCurrentSection("landing");
          setQuestionnaireData(null);
          setOGTTData(null);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Hero Section */}
          <div className="text-center space-y-6 animate-in fade-in duration-700">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-healing mb-4">
              <Heart className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              You're Not Alone
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Taking this step shows courage. This confidential screening can help you understand your relationship with food and guide you toward support if needed.
            </p>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4 duration-700 delay-150">
            <Card className="p-6 bg-card border-border shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Private & Secure</h3>
                <p className="text-sm text-muted-foreground">Your responses are completely confidential and never shared.</p>
              </div>
            </Card>

            <Card className="p-6 bg-card border-border shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-semibold text-foreground">Evidence-Based</h3>
                <p className="text-sm text-muted-foreground">Uses validated screening questionnaires trusted by professionals.</p>
              </div>
            </Card>

            <Card className="p-6 bg-card border-border shadow-soft hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground">Compassionate Care</h3>
                <p className="text-sm text-muted-foreground">Designed with empathy to create a safe, judgment-free space.</p>
              </div>
            </Card>
          </div>

          {/* What to Expect */}
          <Card className="p-8 md:p-10 bg-gradient-warm border-border shadow-soft animate-in slide-in-from-bottom-4 duration-700 delay-300">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-6">What to Expect</h2>
            <div className="space-y-4 text-muted-foreground">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">1</div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">Questionnaire (5-10 minutes)</h4>
                  <p className="text-sm">Answer thoughtfully about your eating habits and feelings. There are no right or wrong answers.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">2</div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">OGTT Analysis (Optional)</h4>
                  <p className="text-sm">If you've had an Oral Glucose Tolerance Test, you can add those results for additional insights.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">3</div>
                <div>
                  <h4 className="font-medium text-foreground mb-1">Personalized Results</h4>
                  <p className="text-sm">Receive insights and resources tailored to your responses, with guidance on next steps.</p>
                </div>
              </div>
            </div>
          </Card>

          {/* CTA */}
          <div className="text-center space-y-4 animate-in slide-in-from-bottom-4 duration-700 delay-500">
            <Button
              size="lg"
              onClick={() => setCurrentSection("questionnaire")}
              className="text-lg px-8 py-6 rounded-full shadow-soft hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              Begin Screening
            </Button>
            <p className="text-sm text-muted-foreground">
              This screening is not a diagnosis. Please consult a healthcare professional for proper evaluation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
