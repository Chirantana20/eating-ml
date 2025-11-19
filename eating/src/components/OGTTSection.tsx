import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Info } from "lucide-react";

interface OGTTProps {
  onComplete: (data: any) => void;
  onSkip: () => void;
}

export const OGTTSection = ({ onComplete, onSkip }: OGTTProps) => {
  const [formData, setFormData] = useState({
    fasting: "",
    oneHour: "",
    twoHour: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      fasting: parseFloat(formData.fasting),
      oneHour: parseFloat(formData.oneHour),
      twoHour: parseFloat(formData.twoHour),
    });
  };

  const isFormValid = formData.fasting && formData.oneHour && formData.twoHour;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        <div className="text-center space-y-4 animate-in fade-in duration-500">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            OGTT Results (Optional)
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            If you've recently had an Oral Glucose Tolerance Test, you can add those results for additional insights into binge eating risk factors.
          </p>
        </div>

        <Card className="p-8 md:p-10 bg-card border-border shadow-soft animate-in slide-in-from-bottom-4 duration-500 delay-100">
          <div className="space-y-6">
            <div className="flex gap-3 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <Info className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">About OGTT</p>
                <p>Enter your glucose levels in mg/dL from your Oral Glucose Tolerance Test. If you don't have these results, you can skip this section.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fasting" className="text-base">
                  Fasting Glucose (mg/dL)
                </Label>
                <Input
                  id="fasting"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 95"
                  value={formData.fasting}
                  onChange={(e) =>
                    setFormData({ ...formData, fasting: e.target.value })
                  }
                  className="text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="oneHour" className="text-base">
                  1-Hour Glucose (mg/dL)
                </Label>
                <Input
                  id="oneHour"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 165"
                  value={formData.oneHour}
                  onChange={(e) =>
                    setFormData({ ...formData, oneHour: e.target.value })
                  }
                  className="text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="twoHour" className="text-base">
                  2-Hour Glucose (mg/dL)
                </Label>
                <Input
                  id="twoHour"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 140"
                  value={formData.twoHour}
                  onChange={(e) =>
                    setFormData({ ...formData, twoHour: e.target.value })
                  }
                  className="text-base"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={onSkip}
                  className="flex-1 rounded-full"
                >
                  Skip This Step
                </Button>
                <Button
                  type="submit"
                  size="lg"
                  disabled={!isFormValid}
                  className="flex-1 rounded-full shadow-soft hover:shadow-lg transition-all duration-300"
                >
                  Continue to Results
                </Button>
              </div>
            </form>
          </div>
        </Card>

        <p className="text-center text-sm text-muted-foreground">
          All information is kept completely confidential
        </p>
      </div>
    </div>
  );
};
