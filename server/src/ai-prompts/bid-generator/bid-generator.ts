import { BidInput } from "@server/types/types-for-prompts"


export const bidGeneratorPrompt = ({
  clientName,
  projectTitle,
  location,
  projectScope,
  estimatedCost,
  timelineEstimate,
  paymentStructure,
  legalLanguagePreference
}: BidInput) => {
  return `Generate a structured bid proposal using the following details:

Client Name: ${clientName}
Project Title: ${projectTitle}
Location: ${location}
Project Scope: ${projectScope}
Estimated Cost: $${estimatedCost}
Timeline: ${timelineEstimate}
Preferred Payment Structure: ${paymentStructure}
Legal Language Style: ${legalLanguagePreference} (formal or casual)

Return the response in **JSON format** with these sections matching the frontend:

{
  "projectTitle": "string",
  "client": "string",
  "topInsight": "string",                  // Short summary of the proposal
  "scopeSummary": "string",                // Refined version of the project scope
  "totalBid": number,                      // Total cost as number
  "summaryMarkdown": "string",             // Optional detailed summary
  "lineItems": [                           // Detailed cost breakdown
    {
      "description": "string",
      "category": "string",
      "amount": number
    }
  ],
  "paymentSchedule": [                     // Installment milestones
    {
      "milestone": "string",
      "dueDate": "string",
      "amount": "string",                  // e.g. "$8,000"
      "percentage": number                 // e.g. 50
    }
  ],
  "contractClauses": [                     // Must include at least 3 legal points
    "string", "string", "string"
  ],
  "warnings": [                            // Optional risk notices or alerts
    "string", "string"
  ],
  "legalDisclaimer": "string",             // Footer-style legal disclaimer
  "signatureBlock": "string"               // Signature section with blank lines
}
`

}