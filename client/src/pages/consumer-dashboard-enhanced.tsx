import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link, useLocation } from "wouter";
import {
  Calculator,
  FileSearch,
  Home,
  ArrowRight,
  DollarSign,
  TrendingUp,
  Users,
  Lightbulb,
  MapPin,
  Star,
  Building,
  Wrench,
  Target,
  Sparkles,
  MessageSquare,
  Calendar,
  CheckCircle,
  PieChart
} from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import { useFreemium } from "@/hooks/use-freemium";
import EmailSignupModal from "@/components/email-signup-modal";
import ToolCard from "@/components/tool-card";
import FeedbackButton from "@/components/feedback-button";
import { apiRequest } from "@/lib/queryClient";
import { marketTrends, tools } from "@/mock-data";
import ConsumerHero from "@/sections/consumer-hero-section";
import RenovationToolkit from "@/sections/renovation-toolkit";
import MarketTrends from "@/components/market-trends";

export default function ConsumerDashboardEnhanced() {
  const [location, setLocation] = useLocation();
  const {
    trackToolUsage,
    showSignupModal,
    handleEmailSubmitted,
    closeSignupModal,
    hasProvidedEmail,
    remainingUses
  } = useFreemium();

  // Fetch material prices for market trends
  const { data: materialPrices } = useQuery({
    queryKey: ["/api/material-prices"],
    queryFn: async () => {
      try {
        const resp = await apiRequest('GET', '/api/material-prices');
        if (!resp.ok) throw Error('Failed to get real estate listings');
        const result = await resp.json();
        return result
      } catch (error) {
        console.log("🚀 ~ queryFn: ~ error:", error)
      }
    }
  });

  // Get user's location and progress from session storage
  const [userLocation, setUserLocation] = useState("");
  const [userProgress, setUserProgress] = useState<{ completed: number, total: number } | null>(null);

  useEffect(() => {
    // Check for stored location data
    const storedLocation = sessionStorage.getItem('userLocation');
    if (storedLocation) {
      setUserLocation(storedLocation);
    }

    // Check for progress data (from previous wizard completion)
    const wizardProgress = sessionStorage.getItem('wizardProgress');
    if (wizardProgress) {
      try {
        const progress = JSON.parse(wizardProgress);
        setUserProgress(progress);
      } catch (error) {
        console.error('Error parsing progress data:', error);
      }
    }
  }, []);

  const handleToolClick = (toolPath: string) => {
    trackToolUsage("");
    setLocation(toolPath);
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      {/* Hero Section */}
      <ConsumerHero />

      <div className="container mx-auto px-4 py-8 bg-white dark:bg-slate-900 min-h-screen">
        {/* Main Tools Grid */}
        <RenovationToolkit handleToolClick={handleToolClick} />

        {/* Market Insights Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">

          {/* Market Trends */}
          <MarketTrends />

          {/* Progress Tracker */}
          <Card className="shadow-lg border-0 bg-white dark:bg-slate-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                <Target className="w-5 h-5 text-green-600 dark:text-green-400" />
                Your Progress
              </CardTitle>
              <CardDescription className="dark:text-slate-300">
                Track your renovation planning journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              {userProgress ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Planning Steps Completed
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {userProgress.completed}/{userProgress.total}
                    </span>
                  </div>
                  <Progress
                    value={(userProgress.completed / userProgress.total) * 100}
                    className="h-3"
                  />
                  <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                    <CheckCircle className="w-4 h-4" />
                    <span>Great progress! Keep going.</span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6">
                  <PieChart className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto mb-3" />
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    Start using our tools to track your renovation planning progress
                  </p>
                  <Button
                    onClick={() => handleToolClick('/budget-planner')}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Begin Planning
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Pro Tips Section */}
        <Card className="shadow-lg border-0 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-800">
              <Lightbulb className="w-5 h-5" />
              Pro Tips for Homeowners
            </CardTitle>
            <CardDescription className="text-amber-700">
              Expert advice to help you save time and money
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                {[
                  "Always budget 15-20% extra for unexpected costs",
                  "Best time to renovate: Fall/Winter for better contractor rates",
                  "Get 3+ quotes and check references before hiring"
                ].map((tip, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-amber-800">{tip}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                {[
                  "Research permits early - they can take 2-8 weeks",
                  "Order materials 10% extra to account for waste",
                  "Document everything with photos for insurance"
                ].map((tip, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-amber-800">{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Email Signup Modal */}
        {showSignupModal && (
          <EmailSignupModal
            isOpen={showSignupModal}
            onClose={closeSignupModal}
            onEmailSubmitted={handleEmailSubmitted}
            remainingUses={remainingUses}
          />
        )}
      </div>

      {/* Feedback Button */}
      <FeedbackButton toolName="Consumer Dashboard" />
    </div>
  );
}