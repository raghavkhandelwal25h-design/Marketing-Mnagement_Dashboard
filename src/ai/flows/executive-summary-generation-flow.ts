'use server';
/**
 * @fileOverview A Genkit flow for generating an MBA-level one-page executive summary of a marketing strategy.
 *
 * - generateExecutiveSummary - A function that handles the generation of the executive summary.
 * - ExecutiveSummaryInput - The input type for the generateExecutiveSummary function.
 * - ExecutiveSummaryOutput - The return type for the generateExecutiveSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExecutiveSummaryInputSchema = z.object({
  productName: z
    .string()
    .describe("The name of the product, e.g., 'Colgate Chewable Toothpaste Tablets'."),
  firmOverview: z
    .object({
      kpis: z
        .object({
          globalMarketShare: z.string().describe("e.g., '41%'"),
          countries: z.string().describe("e.g., '200+'"),
          globalBrandRecognition: z.string().describe("e.g., '95%+'"),
          oralCareMarketSize: z.string().describe("e.g., '$53.3B'"),
        })
        .describe('Key Performance Indicators for the firm.'),
      competitivePositioning: z
        .string()
        .describe(
          'Description of competitive positioning, e.g., \'Colgate holds a dominant position against key competitors, indicating strong market presence.\''
        ),
      brandEquityIndicator: z
        .string()
        .describe(
          'Description of brand equity, e.g., \'High trust and leadership scores among consumers.\''
        ),
    })
    .describe('Overview of the firm and its market standing.'),

  existingStpAnalysis: z
    .object({
      segmentationDescription: z
        .string()
        .describe(
          "Summary of existing segmentation, e.g., 'Segments include Health-Conscious Families, Urban Millennials, Premium Seekers, Price-Sensitive Mass, and Rural Markets, with varying sizes, growth, and profitability.'"
        ),
      positioningDescription: z
        .string()
        .describe(
          "Description of current positioning map, e.g., 'Current positioning shows a balance between price sensitivity and health consciousness, with segments like Premium Seekers in the high health/high price quadrant.'"
        ),
    })
    .describe(
      'Analysis of existing Segmentation, Targeting, and Positioning for the core product.'
    ),

  brandExtensionFit: z
    .object({
      radarChartSummary: z
        .string()
        .describe(
          "Summary of radar chart for brand extension fit, e.g., 'Strong fit in Category and Brand Association Transferability, moderate Quality Perception, and high Consumer Need Verification.'"
        ),
      extensionStrategy: z
        .object({
          type: z.string().describe("e.g., 'Line Extension'"),
          positioning: z.string().describe("e.g., 'Portable Oral Care'"),
          targetLaunch: z.string().describe("e.g., 'Urban Professionals & Travelers'"),
          differentiation: z.string().describe("e.g., 'Waterless Efficacy'"),
        })
        .describe('Strategic details for the brand extension.'),
    })
    .describe(
      'Assessment of the new chewable toothpaste tablets as a brand extension.'
    ),

  researchInsights: z
    .object({
      dataSources: z
        .string()
        .describe(
          "Description of research data sources, e.g., 'AI Interviews (5 personas) and Real Survey (11 respondents) informed insights.'"
        ),
      crossSegmentInsightSummary: z
        .string()
        .describe(
          "Summary of cross-segment insights, e.g., 'Heatmap shows high intent among Frequent Travelers, with price sensitivity varying. Key drivers include convenience, while skepticism about effectiveness is a major concern.'"
        ),
    })
    .describe('Summary of research findings supporting the strategy.'),

  thematicFindings: z
    .array(z.string())
    .describe(
      "List of key thematic insights, e.g., '73% cited Convenience as primary driver', 'Universal \"Backup Positioning\'', etc."
    ),
  thematicFrequencySummary: z
    .string()
    .describe(
      "Summary of thematic frequency chart, e.g., 'Usage Context and Motivations are high frequency themes, while Barriers and Perception show moderate frequency.'"
    ),

  stpBrandExtension: z
    .object({
      prioritizationFunnel: z
        .object({
          primaryTargets: z
            .array(z.string())
            .describe("e.g., 'Mobile Professionals', 'Corporate Users'"),
          secondaryTargets: z
            .array(z.string())
            .describe("e.g., 'Social Youth'"),
          excludedTargets: z
            .array(z.string())
            .describe("e.g., 'Value Seekers'"),
        })
        .describe('Segment prioritization for the brand extension.'),
      adoptionLikelihoodSummary: z
        .string()
        .describe(
          "Summary of adoption likelihood vs price sensitivity, e.g., 'Scatter plot indicates Mobile Professionals have high adoption likelihood with moderate price sensitivity.'"
        ),
    })
    .describe('STP analysis specifically for the new brand extension.'),

  pricingStrategy: z
    .object({
      tieredPricing: z
        .array(
          z.object({
            tier: z.string(),
            price: z.string(),
            target: z.string(),
            role: z.string(),
          })
        )
        .describe('Details of tiered pricing strategy.'),
      priceSensitivityChartSummary: z
        .string()
        .describe(
          "Summary of price sensitivity vs segment, e.g., 'Shows varying price sensitivities across segments, with price-sensitive mass being most impacted by higher tiers.'"
        ),
    })
    .describe('Details of the pricing strategy for the brand extension.'),

  goToMarketPlan: z
    .object({
      distributionTimeline: z
        .string()
        .describe(
          "Description of phased distribution timeline, e.g., 'Phase 1: Airports + E-commerce; Phase 2: Corporate Stores; Phase 3: Convenience Stores; Phase 4: General Trade.'"
        ),
      promotionChannels: z
        .string()
        .describe(
          "Description of promotion channels and their weight, e.g., 'LinkedIn (30%), Airport Media (30%), Influencers (20%), Sampling (20%).'"
        ),
    })
    .describe('Plan for launching and distributing the brand extension.'),

  executiveDecisionPanel: z
    .object({
      recommendedPrice: z.string().describe("e.g., '₹149–169'"),
      primaryTarget: z.string().describe("e.g., 'Mobile Professionals'"),
      coreMessage: z.string().describe("e.g., 'Fresh confidence, anywhere.'"),
      criticalSuccessFactors: z
        .array(z.string())
        .describe(
          "List of critical success factors, e.g., 'Product efficacy', 'Dentist validation', 'Airport distribution', 'Segment focus'."
        ),
    })
    .describe('Key decisions and success factors for the executive panel.'),
});
export type ExecutiveSummaryInput = z.infer<typeof ExecutiveSummaryInputSchema>;

const ExecutiveSummaryOutputSchema = z
  .string()
  .describe('The comprehensive one-page MBA-level executive summary.');
export type ExecutiveSummaryOutput = z.infer<
  typeof ExecutiveSummaryOutputSchema
>;

export async function generateExecutiveSummary(
  input: ExecutiveSummaryInput
): Promise<ExecutiveSummaryOutput> {
  return executiveSummaryGenerationFlow(input);
}

const executiveSummaryPrompt = ai.definePrompt({
  name: 'executiveSummaryPrompt',
  input: {schema: ExecutiveSummaryInputSchema},
  output: {schema: ExecutiveSummaryOutputSchema},
  prompt: `You are an MBA-level marketing strategist. Your task is to synthesize the following marketing strategy details for the "{{productName}}" brand extension into a comprehensive, one-page executive summary for senior management. The summary should be concise, high-level, and focus on strategic direction and key recommendations.

---

## Marketing Strategy Executive Summary for {{productName}}

### 1. Market Opportunity & Firm Overview

Our analysis of the oral care market, valued at {{{firmOverview.kpis.oralCareMarketSize}}}, indicates significant potential for a new brand extension. Colgate maintains a strong market position with a {{{firmOverview.kpis.globalMarketShare}}} global market share across {{{firmOverview.kpis.countries}}} countries, underpinned by {{{firmOverview.kpis.globalBrandRecognition}}} global brand recognition and {{{firmOverview.kpis.brandEquityIndicator}}}. {{{firmOverview.competitivePositioning}}}

### 2. Strategic Context: Existing STP Analysis

Our core product currently caters to a diverse market. {{{existingStpAnalysis.segmentationDescription}}}. Our current market positioning, as indicated by {{{existingStpAnalysis.positioningDescription}}}, demonstrates our ability to capture various customer needs.

### 3. Brand Extension Assessment: {{productName}}

The proposed {{productName}} represents a {{{brandExtensionFit.extensionStrategy.type}}} aligned with a {{{brandExtensionFit.extensionStrategy.positioning}}} strategy. It targets {{{brandExtensionFit.extensionStrategy.targetLaunch}}} and differentiates itself through {{{brandExtensionFit.extensionStrategy.differentiation}}}. An assessment of its fit reveals: {{{brandExtensionFit.radarChartSummary}}}.

### 4. Key Research Insights

Our strategy is informed by robust research, leveraging {{{researchInsights.dataSources}}}. Key cross-segment insights highlight: {{{researchInsights.crossSegmentInsightSummary}}}. Thematic findings underscore critical drivers and concerns, including:
{{#each thematicFindings}}
- {{{this}}}
{{/each}}
Overall thematic frequency analysis shows: {{{thematicFrequencySummary}}}.

### 5. Targeting & Positioning for {{productName}}

For {{productName}}, our segment prioritization funnel identifies:
Primary Targets: {{#each stpBrandExtension.prioritizationFunnel.primaryTargets}} "{{{this}}}" {{/each}}
Secondary Targets: {{#each stpBrandExtension.prioritizationFunnel.secondaryTargets}} "{{{this}}}" {{/each}}
Excluded Targets: {{#each stpBrandExtension.prioritizationFunnel.excludedTargets}} "{{{this}}}" {{/each}}
{{{stpBrandExtension.adoptionLikelihoodSummary}}}

### 6. Pricing Strategy

Our tiered pricing strategy for {{productName}} is designed to optimize adoption and value capture:
{{#each pricingStrategy.tieredPricing}}
- Tier: "{{{tier}}}", Price: "{{{price}}}", Target: "{{{target}}}", Role: "{{{role}}}"
{{/each}}
{{{pricingStrategy.priceSensitivityChartSummary}}}

### 7. Go-to-Market Plan

The launch of {{productName}} will follow a phased distribution timeline: {{{goToMarketPlan.distributionTimeline}}}. Our promotion strategy will leverage: {{{goToMarketPlan.promotionChannels}}}.

### 8. Executive Recommendations & Critical Success Factors

Based on this comprehensive strategy, we recommend a primary target of "{{{executiveDecisionPanel.primaryTarget}}}" with a core message of "{{{executiveDecisionPanel.coreMessage}}}". The recommended price point is {{{executiveDecisionPanel.recommendedPrice}}}.
Critical success factors for this launch include:
{{#each executiveDecisionPanel.criticalSuccessFactors}}
- {{{this}}}
{{/each}}

This summary should be precisely one page, clear, and actionable for senior leadership.`,
});

const executiveSummaryGenerationFlow = ai.defineFlow(
  {
    name: 'executiveSummaryGenerationFlow',
    inputSchema: ExecutiveSummaryInputSchema,
    outputSchema: ExecutiveSummaryOutputSchema,
  },
  async (input) => {
    const {output} = await executiveSummaryPrompt(input);
    return output!;
  }
);
