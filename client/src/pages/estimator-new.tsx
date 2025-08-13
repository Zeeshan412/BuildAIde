import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import DetailedEstimatorForm from "@/components/detailed-estimator-form";
import EmailDraftModal from "@/components/email-draft-modal";

import DetailedCostBreakdown from "@/components/detailed-cost-breakdown";
import EnhancedEstimateForm from "@/components/enhanced-estimate-form";
import InteractiveCostBreakdownChart from "@/components/interactive-cost-breakdown-chart";
import {
  InteractiveCostBreakdownAssistant,
  AIPoweredRiskAssessment,
  PastProjectsComparison as AIPastProjectsComparison,
  ProfessionalBidPreview as AIProfessionalBidPreview,
  ClientFeedback as AIClientFeedback
} from "@/components/ai-sections";
import ConversationalEstimator from "@/components/estimator/conversational-estimator";
import ContinueConversation from "@/components/estimator/continue-conversation";
import EstimatorAssistant from "@/components/estimator/estimator-assistant-ai";
import BidPreview from "@/components/estimator/bid-preview";
import ShareFuctionality from "@/components/estimator/share-functionality";
import ClientFeedback from "@/components/estimator/client-feedback";
import EstimatorTabs from "@/sections/estimators/estimator-mode-tabs";

export default function Estimator() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [finalEstimate, setFinalEstimate] = useState<any>(null);

  // Debug logging for finalEstimate state
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [lastCreatedEstimate, setLastCreatedEstimate] = useState<any>(null);
  const [estimatorMode, setEstimatorMode] = useState('project_estimator')

  const createEstimateMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/estimates", data);
      return await response.json();
    },
    onSuccess: (savedEstimate: any) => {
      // Debug log to see what we're getting from the backend
      console.log("Received estimate data:", savedEstimate);
      console.log("Material Cost:", savedEstimate.materialCost);
      console.log("Labor Cost:", savedEstimate.laborCost);
      console.log("Permit Cost:", savedEstimate.permitCost);
      console.log("Total Cost:", savedEstimate.estimatedCost);

      // Update the display with the calculated costs from the backend
      setFinalEstimate(savedEstimate);
      setLastCreatedEstimate(savedEstimate);
      queryClient.invalidateQueries({ queryKey: ["/api/estimates"] });
      toast({
        title: "Success!",
        description: "Your estimate has been generated successfully.",
      });
    },
    onError: (error: any) => {
      console.log("🚀 ~ Estimator ~ error:", error.message)
      toast({
        title: "Error",
        description: error.message || "Failed to generate estimate. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: any) => {
    console.log("Form submitted with data:", data); // Debug log

    // Create complete estimate data to ensure all sections display
    const estimateData = {
      ...data,
      materialCost: 5000,
      laborCost: 2160,
      permitCost: 500,
      estimatedCost: 30000,
      projectType: data.projectType || "Interior waterproofing and block wall repairs",
      area: data.area || 200,
      materialQuality: data.materialQuality || "Standard",
      id: Date.now().toString() // Add unique ID
    };

    setFinalEstimate(estimateData);
    setLastCreatedEstimate(estimateData);

    // Force re-render by updating state immediately
    setTimeout(() => {
      console.log("Final estimate after timeout:", estimateData);
    }, 100);

    createEstimateMutation.mutate(data);

    // Scroll to top smoothly when estimate is generated
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 200);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="">

        {/* Header */}
        <div className="">
          <h1 className="text-base md:text-lg lg:text-2xl font-semibold text-darkGray">Professional Project Estimator</h1>
          <p className="md:text-base text-dimGray mt-[5px]">
            Generate detailed project estimates with AI-powered cost analysis, comprehensive breakdowns, and intelligent recommendations.
          </p>
        </div>

        <EstimatorTabs setEstimatorMode={setEstimatorMode} estimatorMode={estimatorMode} />

        {!finalEstimate ? (
          <div className="space-y-6">

            {

              estimatorMode === "project_estimator" ? (
                < EnhancedEstimateForm />
              ) : (
                <DetailedEstimatorForm
                  onSubmit={onSubmit}
                  isLoading={createEstimateMutation.isPending}
                />
              )
            }



          </div>
        ) : (
          <div className="space-y-6">
            {/* 1. Detailed Cost Breakdown */}
            <DetailedCostBreakdown
              projectType="Interior waterproofing and block wall repairs"
              materialCost={5000}
              laborCost={2160}
              permitCost={500}
              totalCost={30000}
              area={200}
              materialQuality="Standard"
            />

            {/* 2. Continue the Conversation */}
            <ContinueConversation />

            {/* 3. Conversational Estimator Assistant with AI Chat Interface */}
            <ConversationalEstimator />

            {/* 4. Interactive Cost Breakdown */}
            <InteractiveCostBreakdownChart />

            {/* 5. Interactive Cost Breakdown Assistant */}
            <InteractiveCostBreakdownAssistant />

            {/* 6. AI-Powered Risk Assessment */}
            <AIPoweredRiskAssessment />

            {/* 7. Past Projects Comparison */}
            <AIPastProjectsComparison />

            {/* 8. Conversational Estimator Assistant with AI Chat Interface */}
            <EstimatorAssistant />

            {/* 9. Professional Bid Preview with Detailed Sections */}
            <BidPreview />

            {/* 9. Export & Share Functionality */}
            <ShareFuctionality />

            {/* 10. Client Feedback Form */}
            <ClientFeedback />
          </div>
        )}

        {/* Email Draft Modal */}
        <EmailDraftModal
          isOpen={emailModalOpen}
          onClose={() => setEmailModalOpen(false)}
          type="estimate"
          data={lastCreatedEstimate}
        />
      </div>
    </div>
  );
}