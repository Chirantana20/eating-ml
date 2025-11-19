import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Question {
  id: string;
  question: string;
  section: string;
  options: { value: string; label: string }[];
}

const questions: Question[] = [
  // Demographics
  {
    id: "age",
    section: "Demographics",
    question: "What is your age range?",
    options: [
      { value: "18-24", label: "18-24" },
      { value: "25-34", label: "25-34" },
      { value: "35+", label: "35 or above" },
    ],
  },
  {
    id: "gender",
    section: "Demographics",
    question: "What is your gender?",
    options: [
      { value: "male", label: "Male" },
      { value: "female", label: "Female" },
      { value: "other", label: "Other" },
      { value: "prefer_not", label: "Prefer not to say" },
    ],
  },
  // Cognitive Control
  {
    id: "cc1",
    section: "Cognitive Control",
    question: "If you have put on weight, do you eat less than you usually do?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "cc2",
    section: "Cognitive Control",
    question: "Do you try to eat less at mealtimes than you would like to eat?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "cc3",
    section: "Cognitive Control",
    question: "How often do you refuse food or drink offered because you are concerned about your weight?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "cc4",
    section: "Cognitive Control",
    question: "Do you watch exactly what you eat?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "cc5",
    section: "Cognitive Control",
    question: "Do you deliberately eat foods that are slimming?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "cc6",
    section: "Cognitive Control",
    question: "When you have eaten too much, do you eat less than usual the following days?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "cc7",
    section: "Cognitive Control",
    question: "Do you deliberately eat less in order not to become heavier?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "cc8",
    section: "Cognitive Control",
    question: "How often do you try not to eat between meals because you are watching your weight?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "cc9",
    section: "Cognitive Control",
    question: "How often in the evening do you try not to eat because you are watching your weight?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "cc10",
    section: "Cognitive Control",
    question: "Do you take into account your weight with what you eat?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  // Affective Value Representation
  {
    id: "avr1",
    section: "Affective Value Representation",
    question: "Do you have the desire to eat when you are irritated?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr2",
    section: "Affective Value Representation",
    question: "Do you have a desire to eat when you have nothing to do?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr3",
    section: "Affective Value Representation",
    question: "Do you have a desire to eat when you are depressed or discouraged?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr4",
    section: "Affective Value Representation",
    question: "Do you have a desire to eat when you are feeling lonely?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr5",
    section: "Affective Value Representation",
    question: "Do you have a desire to eat when somebody lets you down?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr6",
    section: "Affective Value Representation",
    question: "Do you have a desire to eat when you are cross (feeling angry, irritated, or annoyed)?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr7",
    section: "Affective Value Representation",
    question: "Do you have a desire to eat when you are approaching something unpleasant to happen?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr8",
    section: "Affective Value Representation",
    question: "Do you get the desire to eat when you are anxious, worried, or tense?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr9",
    section: "Affective Value Representation",
    question: "Do you have a desire to eat when things are going against you or when things have gone wrong?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr10",
    section: "Affective Value Representation",
    question: "Do you have a desire to eat when you are frightened?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr11",
    section: "Affective Value Representation",
    question: "Do you have a desire to eat when you are disappointed?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr12",
    section: "Affective Value Representation",
    question: "Do you have a desire to eat when you are emotionally upset?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "avr13",
    section: "Affective Value Representation",
    question: "Do you have a desire to eat when you are bored or restless?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  // Salience/Taste Processing
  {
    id: "stp1",
    section: "Salience/Taste Processing",
    question: "If food tastes good to you, do you eat more than usual?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "stp2",
    section: "Salience/Taste Processing",
    question: "If food smells and looks good, do you eat more than usual?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "stp3",
    section: "Salience/Taste Processing",
    question: "If you see or smell something delicious, do you have a desire to eat it?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "stp4",
    section: "Salience/Taste Processing",
    question: "If you have something delicious to eat, do you eat it straight away?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "stp5",
    section: "Salience/Taste Processing",
    question: "If you walk past the baker, do you have the desire to buy something delicious?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "stp6",
    section: "Salience/Taste Processing",
    question: "If you walk past a snack bar or a café, do you have the desire to buy something delicious?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "stp7",
    section: "Salience/Taste Processing",
    question: "If you see others eating, do you also have the desire to eat?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "stp8",
    section: "Salience/Taste Processing",
    question: "Can you resist eating delicious foods?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "stp9",
    section: "Salience/Taste Processing",
    question: "Do you eat more than usual when you see others eating?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "stp10",
    section: "Salience/Taste Processing",
    question: "When preparing a meal, are you inclined to eat something?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  // Body Image Processing
  {
    id: "bip1",
    section: "Body Image Processing",
    question: "On how many of the past 28 days have you had a definite desire to have a totally flat stomach?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "bip2",
    section: "Body Image Processing",
    question: "On how many of the past 28 days have you felt fat?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "bip3",
    section: "Body Image Processing",
    question: "On how many of the past 28 days has your weight influenced how you think about (judge) yourself as a person?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "bip4",
    section: "Body Image Processing",
    question: "On how many of the past 28 days has your shape influenced how you think about (judge) yourself as a person?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "bip5",
    section: "Body Image Processing",
    question: "On how many of the past 28 days have you been dissatisfied with your weight?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "bip6",
    section: "Body Image Processing",
    question: "On how many of the past 28 days have you been dissatisfied with your shape?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "bip7",
    section: "Body Image Processing",
    question: "On how many of the past 28 days have you felt uncomfortable seeing your body?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "bip8",
    section: "Body Image Processing",
    question: "On how many of the past 28 days have you felt uncomfortable about others seeing your shape or figure?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  // Reward Processing/Habit Formation
  {
    id: "rphf1",
    section: "Reward Processing/Habit Formation",
    question: "On how many of the past 28 days have you been deliberately trying to limit the amount of food you eat to influence your shape or weight?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "rphf2",
    section: "Reward Processing/Habit Formation",
    question: "On how many of the past 28 days have you gone for long periods of time (8 waking hours or more) without eating anything at all?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "rphf3",
    section: "Reward Processing/Habit Formation",
    question: "On how many of the past 28 days have you tried to exclude from your diet any foods that you like?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "rphf4",
    section: "Reward Processing/Habit Formation",
    question: "On how many of the past 28 days have you tried to follow definite rules regarding your eating (for example: a calorie limit)?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "rphf5",
    section: "Reward Processing/Habit Formation",
    question: "On how many of the past 28 days have you had a definite fear of losing control over eating?",
    options: [
      { value: "no_days", label: "No days" },
      { value: "1-12", label: "1-12 days" },
      { value: "13-27", label: "13-27 days" },
      { value: "every_day", label: "Every day" },
    ],
  },
  {
    id: "rphf6",
    section: "Reward Processing/Habit Formation",
    question: "Do you eat specific foods habitually, even when you don't crave them?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "rphf7",
    section: "Reward Processing/Habit Formation",
    question: "Do specific locations (like the kitchen) prompt you to eat habitually?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "rphf8",
    section: "Reward Processing/Habit Formation",
    question: "Do you feel an automatic urge to eat when experiencing strong emotions?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
  {
    id: "rphf9",
    section: "Reward Processing/Habit Formation",
    question: "How often do you realize you're eating out of habit only afterward?",
    options: [
      { value: "never", label: "Never" },
      { value: "seldom", label: "Seldom" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
    ],
  },
];

interface QuestionnaireProps {
  onComplete: (data: any) => void;
}

export const QuestionnaireSection = ({ onComplete }: QuestionnaireProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const question = questions[currentQuestion];
  const currentAnswer = answers[question.id];

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      onComplete({ answers });
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleAnswerChange = (value: string) => {
    setAnswers({ ...answers, [question.id]: value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="mb-8 space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{question.section}</span>
            <span>Question {currentQuestion + 1} of {questions.length}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="p-8 md:p-10 bg-card border-border shadow-soft animate-in fade-in duration-500">
          <div className="space-y-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground leading-relaxed">
              {question.question}
            </h2>

            <RadioGroup value={currentAnswer} onValueChange={handleAnswerChange}>
              <div className="space-y-3">
                {question.options.map((option) => (
                  <div
                    key={option.value}
                    className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted/50 transition-all duration-200 cursor-pointer"
                    onClick={() => handleAnswerChange(option.value)}
                  >
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label
                      htmlFor={option.value}
                      className="flex-1 cursor-pointer text-base"
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            size="lg"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="rounded-full"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Previous
          </Button>
          <Button
            size="lg"
            onClick={handleNext}
            disabled={!currentAnswer}
            className="rounded-full shadow-soft hover:shadow-lg transition-all duration-300"
          >
            {currentQuestion === questions.length - 1 ? "Complete" : "Next"}
            {currentQuestion !== questions.length - 1 && (
              <ChevronRight className="w-5 h-5 ml-1" />
            )}
          </Button>
        </div>

        {/* Reminder */}
        <p className="text-center text-sm text-muted-foreground mt-6">
          Remember: Answer honestly. Your responses help us provide better guidance.
        </p>
      </div>
    </div>
  );
};
