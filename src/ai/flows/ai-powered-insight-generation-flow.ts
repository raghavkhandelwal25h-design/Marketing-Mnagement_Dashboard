'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating AI-powered insight cards.
 *
 * - generateAIPoweredInsights - A function that analyzes dashboard data and generates concise, actionable insight cards.
 * - AIPoweredInsightGenerationInput - The input type for the generateAIPoweredInsights function.
 * - AIPoweredInsightGenerationOutput - The return type for the generateAIPoweredInsights function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

/**
 * Input schema for the AI-powered insight generation flow.
 * It represents a comprehensive set of marketing dashboard data.
 */
const AIPoweredInsightGenerationInputSchema = z.object({
  firmOverview: z.object({
    globalMarketShare: z.string().describe('Global Market Share, e.g., "41%"'),
    countries: z.string().describe('Number of countries, e.g., "200+"'),
    globalBrandRecognition: z.string().describe('Global Brand Recognition, e.g., "95%+"'),
    oralCareMarketSize: z.string().describe('Oral Care Market Size, e.g., "$53.3B"'),
    competitivePositioning: z.record(z.string(), z.string()).describe('Competitive positioning data, e.g., {Colgate: "40%", CompetitorA: "20%"}'),
    brandEquityIndicator: z.string().describe('Brand equity indicator, e.g., "Strong Trust"'),
  }).describe('Snapshot of the firm and market context.'),
  existingStpAnalysis: z.object({
    segments: z.array(z.object({
      name: z.string(),
      size: z.number(),
      growth: z.number(),
      profitability: z.number(),
    })).describe('Details of existing market segments including size, growth, and profitability.'),
    positioningMap: z.object({
      xAxisLabel: z.string(),
      yAxisLabel: z.string(),
      segments: z.array(z.object({
        name: z.string(),
        x: z.number(),
        y: z.number(),
      })).describe('Data points for the 2x2 positioning matrix.'),
    }).describe('Data for positioning map visualization.'),
  }).describe('Data related to Segmentation, Targeting, and Positioning for core product.'),
  brandExtensionFit: z.object({
    radarChartData: z.record(z.string(), z.number()).describe('Radar chart data for Category Fit, Brand Association, Quality Perception, Consumer Need.'),
    strategyTable: z.object({
      extensionType: z.string(),
      positioning: z.string(),
      targetLaunch: z.string(),
      differentiation: z.string(),
    }).describe('Table summarizing brand extension strategy.'),
  }).describe('Assessment of brand extension fit.'),
  researchInsights: z.object({
    dataSources: z.record(z.string(), z.string()).describe('Data sources and their contribution, e.g., {AI_Interviews: "5 personas", Real_Survey: "11 respondents"}'),
    crossSegmentInsightMatrix: z.array(z.object({
      segment: z.string(),
      intentLevel: z.string(),
      priceSensitivity: z.string(),
      keyDriver: z.string(),
      majorConcern: z.string(),
    })).describe('Heatmap data showing insights across segments for intent, price sensitivity, drivers, and concerns.'),
  }).describe('Summary of research insights.'),
  thematicFindings: z.object({
    keyInsights: z.array(z.object({
      percentage: z.string(),
      finding: z.string(),
    })).describe('Key thematic insights, e.g., "73% cited Convenience as primary driver"'),
    frequencyBarChart: z.record(z.string(), z.number()).describe('Frequency of themes like Usage Context, Motivations, Barriers, Perception.'),
  }).describe('Summary of thematic research findings.'),
  brandExtensionStp: z.object({
    segmentPrioritization: z.array(z.object({
      type: z.enum(['Primary', 'Secondary', 'Excluded']),
      segment: z.string(),
    })).describe('Prioritization funnel for segments for brand extension.'),
    adoptionVsPriceScatter: z.array(z.object({
      segment: z.string(),
      adoptionLikelihood: z.number(),
      priceSensitivity: z.number(),
    })).describe('Scatter plot data for adoption likelihood vs price sensitivity.'),
  }).describe('STP analysis for the brand extension.'),
  pricingStrategy: z.object({
    tieredPricing: z.array(z.object({
      tier: z.string(),
      price: z.string(),
      target: z.string(),
      role: z.string(),
    })).describe('Tiered pricing comparison chart data.'),
    priceSensitivityVsSegment: z.array(z.object({
      segment: z.string(),
      sensitivityScore: z.number(),
    })).describe('Chart data for price sensitivity across segments.'),
  }).describe('Detailed pricing strategy data.'),
  goToMarketPlan: z.object({
    distributionTimeline: z.array(z.object({
      phase: z.string(),
      channels: z.string(),
    })).describe('Phased distribution timeline.'),
    promotionChannels: z.record(z.string(), z.number()).describe('Promotion channel allocation, e.g., {LinkedIn: 30, AirportMedia: 25}'),
  }).describe('Go-to-market plan details.'),
  executiveDecisionPanel: z.object({
    recommendedPrice: z.string(),
    primaryTarget: z.string(),
    coreMessage: z.string(),
    criticalSuccessFactors: z.array(z.string()),
  }).describe('Key decisions and critical success factors.'),
}).describe('Full dashboard data for marketing strategy analysis.');

export type AIPoweredInsightGenerationInput = z.infer<typeof AIPoweredInsightGenerationInputSchema>;

/**
 * Output schema for the AI-powered insight generation flow.
 * It represents a list of actionable insight cards.
 */
const AIPoweredInsightGenerationOutputSchema = z.array(z.object({
  title: z.string().describe('A concise title for the insight card.'),
  insight: z.string().describe('The key insight or finding.'),
  recommendation: z.string().optional().describe('An actionable recommendation based on the insight.'),
  category: z.string().describe('The category of the insight, e.g., "Market Opportunity", "Targeting", "Pricing".'),
})).describe('An array of AI-generated insight cards.');

export type AIPoweredInsightGenerationOutput = z.infer<typeof AIPoweredInsightGenerationOutputSchema>;

/**
 * Wrapper function to call the AI-powered insight generation Genkit flow.
 * @param input - The dashboard data for analysis.
 * @returns A promise that resolves to an array of insight cards.
 */
export async function generateAIPoweredInsights(input: AIPoweredInsightGenerationInput): Promise<AIPoweredInsightGenerationOutput> {
  return aiPoweredInsightGenerationFlow(input);
}

/**
 * Genkit prompt definition for generating AI-powered insights.
 * It instructs the LLM to analyze the provided marketing data and generate actionable insight cards.
 */
const generateInsightsPrompt = ai.definePrompt({
  name: 'generateInsightsPrompt',
  input: { schema: AIPoweredInsightGenerationInputSchema },
  output: { schema: AIPoweredInsightGenerationOutputSchema },
  prompt: `You are an expert marketing strategist tasked with generating actionable insights from a comprehensive marketing dashboard.

Analyze the provided data for a brand extension concept (Colgate Chewable Toothpaste Tablets) focusing on Market opportunity, STP analysis, Research insights, Targeting decision logic, Marketing mix strategy, Pricing tiers, and Critical success factors.

Your goal is to extract key findings, correlations, and strategic implications for senior management, presenting them as concise insight cards.

Each insight card should have a 'title', the 'insight' itself, an optional 'recommendation', and a 'category'.

Use an MBA-level strategic perspective. Focus on clarity, actionability, and impact.

Here is the dashboard data:

### Firm Overview
Global Market Share: {{{firmOverview.globalMarketShare}}}
Countries: {{{firmOverview.countries}}}
Global Brand Recognition: {{{firmOverview.globalBrandRecognition}}}
Oral Care Market Size: {{{firmOverview.oralCareMarketSize}}}
Competitive Positioning: {{{JSON.stringify firmOverview.competitivePositioning}}}
Brand Equity Indicator: {{{firmOverview.brandEquityIndicator}}}

### Existing STP Analysis (Core Product)
Segmentation:
{{#each existingStpAnalysis.segments}}
- Segment: {{{name}}}, Size: {{{size}}}, Growth: {{{growth}}}, Profitability: {{{profitability}}}
{{/each}}
Positioning Map (X-axis: {{{existingStpAnalysis.positioningMap.xAxisLabel}}}, Y-axis: {{{existingStpAnalysis.positioningMap.yAxisLabel}}}):
{{#each existingStpAnalysis.positioningMap.segments}}
- Segment: {{{name}}}, X: {{{x}}}, Y: {{{y}}}
{{/each}}

### Brand Extension Fit Assessment
Radar Chart Data: {{{JSON.stringify brandExtensionFit.radarChartData}}}
Strategy Table:
- Extension Type: {{{brandExtensionFit.strategyTable.extensionType}}}
- Positioning: {{{brandExtensionFit.strategyTable.positioning}}}
- Target Launch: {{{brandExtensionFit.strategyTable.targetLaunch}}}
- Differentiation: {{{brandExtensionFit.strategyTable.differentiation}}}

### Research Insights Dashboard
Data Sources: {{{JSON.stringify researchInsights.dataSources}}}
Cross-Segment Insight Matrix:
{{#each researchInsights.crossSegmentInsightMatrix}}
- Segment: {{{segment}}}, Intent Level: {{{intentLevel}}}, Price Sensitivity: {{{priceSensitivity}}}, Key Driver: {{{keyDriver}}}, Major Concern: {{{majorConcern}}}
{{/each}}

### Key Thematic Findings
Key Insights:
{{#each thematicFindings.keyInsights}}
- {{{percentage}}} {{{finding}}}
{{/each}}
Thematic Frequency: {{{JSON.stringify thematicFindings.frequencyBarChart}}}

### STP for Brand Extension
Segment Prioritization:
{{#each brandExtensionStp.segmentPrioritization}}
- Type: {{{type}}}, Segment: {{{segment}}}
{{/each}}
Adoption Likelihood vs Price Sensitivity:
{{#each brandExtensionStp.adoptionVsPriceScatter}}
- Segment: {{{segment}}}, Adoption Likelihood: {{{adoptionLikelihood}}}, Price Sensitivity: {{{priceSensitivity}}}
{{/each}}

### Pricing Strategy Dashboard
Tiered Pricing:
{{#each pricingStrategy.tieredPricing}}
- Tier: {{{tier}}}, Price: {{{price}}}, Target: {{{target}}}, Role: {{{role}}}
{{/each}}
Price Sensitivity vs Segment:
{{#each pricingStrategy.priceSensitivityVsSegment}}
- Segment: {{{segment}}}, Sensitivity Score: {{{sensitivityScore}}}
{{/each}}

### Go-To-Market Plan
Distribution Timeline:
{{#each goToMarketPlan.distributionTimeline}}
- Phase: {{{phase}}}, Channels: {{{channels}}}
{{/each}}
Promotion Channels: {{{JSON.stringify goToMarketPlan.promotionChannels}}}

### Executive Decision Panel
Recommended Price: {{{executiveDecisionPanel.recommendedPrice}}}
Primary Target: {{{executiveDecisionPanel.primaryTarget}}}
Core Message: {{{executiveDecisionPanel.coreMessage}}}
Critical Success Factors: {{{JSON.stringify executiveDecisionPanel.criticalSuccessFactors}}}

Generate at least 5 to 10 distinct insight cards.`,
});

/**
 * Genkit flow that orchestrates the generation of AI-powered insight cards.
 * It takes structured dashboard data as input and uses a prompt to generate insights.
 */
const aiPoweredInsightGenerationFlow = ai.defineFlow(
  {
    name: 'aiPoweredInsightGenerationFlow',
    inputSchema: AIPoweredInsightGenerationInputSchema,
    outputSchema: AIPoweredInsightGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await generateInsightsPrompt(input);
    return output!;
  }
);
