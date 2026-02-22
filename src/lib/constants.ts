import { AIPoweredInsightGenerationInput } from "@/ai/flows/ai-powered-insight-generation-flow";
import { ExecutiveSummaryInput } from "@/ai/flows/executive-summary-generation-flow";

export const MINT_BOARD_DATA: AIPoweredInsightGenerationInput = {
  firmOverview: {
    globalMarketShare: "41%",
    countries: "200+",
    globalBrandRecognition: "95%+",
    oralCareMarketSize: "$53.3B",
    competitivePositioning: {
      "Colgate": "41%",
      "P&G (Crest)": "22%",
      "Unilever": "12%",
      "GSK": "10%",
      "Others": "15%"
    },
    brandEquityIndicator: "Strong Trust"
  },
  existingStpAnalysis: {
    segments: [
      { name: "Health-Conscious Families", size: 35, growth: 4, profitability: 8 },
      { name: "Urban Millennials", size: 25, growth: 12, profitability: 15 },
      { name: "Premium Seekers", size: 15, growth: 8, profitability: 25 },
      { name: "Price-Sensitive Mass", size: 20, growth: 2, profitability: 5 },
      { name: "Rural Markets", size: 5, growth: 1, profitability: 3 }
    ],
    positioningMap: {
      xAxisLabel: "Price Sensitivity",
      yAxisLabel: "Health Consciousness",
      segments: [
        { name: "Premium Seekers", x: 20, y: 90 },
        { name: "Health-Conscious Families", x: 40, y: 70 },
        { name: "Urban Millennials", x: 60, y: 80 },
        { name: "Price-Sensitive Mass", x: 80, y: 40 },
        { name: "Rural Markets", x: 95, y: 30 }
      ]
    }
  },
  brandExtensionFit: {
    radarChartData: {
      "Category Fit": 85,
      "Brand Association": 92,
      "Quality Perception": 78,
      "Consumer Need": 95,
      "Portability": 98
    },
    strategyTable: {
      extensionType: "Line Extension",
      positioning: "Portable Oral Care",
      targetLaunch: "Urban Professionals & Travelers",
      differentiation: "Waterless Efficacy"
    }
  },
  researchInsights: {
    dataSources: {
      "AI Interviews": "5 Personas",
      "Real Survey": "11 Respondents"
    },
    crossSegmentInsightMatrix: [
      { segment: "Frequent Traveler", intentLevel: "High", priceSensitivity: "Low", keyDriver: "Convenience", majorConcern: "Price" },
      { segment: "College Student", intentLevel: "Medium", priceSensitivity: "High", keyDriver: "Novelty", majorConcern: "Efficacy" },
      { segment: "Corporate Professional", intentLevel: "Very High", priceSensitivity: "Medium", keyDriver: "Confidence", majorConcern: "Flavor" },
      { segment: "Health-Conscious", intentLevel: "Medium", priceSensitivity: "Medium", keyDriver: "Natural Ingredients", majorConcern: "Fluoride Content" },
      { segment: "Price-Sensitive", intentLevel: "Low", priceSensitivity: "High", keyDriver: "Cost per Use", majorConcern: "Trialability" }
    ]
  },
  thematicFindings: {
    keyInsights: [
      { percentage: "73%", finding: "Convenience as primary driver" },
      { percentage: "65%", finding: "Universal 'Backup Positioning'" },
      { percentage: "48%", finding: "Effectiveness skepticism highest concern" },
      { percentage: "90%", finding: "Brand trust reduces perceived risk" }
    ],
    frequencyBarChart: {
      "Usage Context": 45,
      "Motivations": 38,
      "Barriers": 22,
      "Perception": 31
    }
  },
  brandExtensionStp: {
    segmentPrioritization: [
      { type: "Primary", segment: "Mobile Professionals" },
      { type: "Primary", segment: "Corporate Users" },
      { type: "Secondary", segment: "Social Youth" },
      { type: "Excluded", segment: "Value Seekers" }
    ],
    adoptionVsPriceScatter: [
      { segment: "Mobile Profs", adoptionLikelihood: 85, priceSensitivity: 40 },
      { segment: "Corp Users", adoptionLikelihood: 75, priceSensitivity: 50 },
      { segment: "Social Youth", adoptionLikelihood: 60, priceSensitivity: 70 },
      { segment: "Value Seekers", adoptionLikelihood: 20, priceSensitivity: 95 }
    ]
  },
  pricingStrategy: {
    tieredPricing: [
      { tier: "Introductory", price: "₹129", target: "Trial", role: "Adoption" },
      { tier: "Standard", price: "₹149–169", target: "Primary", role: "Margin" },
      { tier: "Premium", price: "₹189–199", target: "Premium Seekers", role: "Value Capture" }
    ],
    priceSensitivityVsSegment: [
      { segment: "Travelers", sensitivityScore: 30 },
      { segment: "Students", sensitivityScore: 85 },
      { segment: "Professionals", sensitivityScore: 45 }
    ]
  },
  goToMarketPlan: {
    distributionTimeline: [
      { phase: "Phase 1", channels: "Airports + E-commerce" },
      { phase: "Phase 2", channels: "Corporate Stores" },
      { phase: "Phase 3", channels: "Convenience Stores" },
      { phase: "Phase 4", channels: "General Trade" }
    ],
    promotionChannels: {
      "LinkedIn": 30,
      "Airport Media": 25,
      "Influencers": 25,
      "Sampling": 20
    }
  },
  executiveDecisionPanel: {
    recommendedPrice: "₹149–169",
    primaryTarget: "Mobile Professionals",
    coreMessage: "Fresh confidence, anywhere.",
    criticalSuccessFactors: [
      "Product efficacy",
      "Dentist validation",
      "Airport distribution",
      "Segment focus"
    ]
  }
};

export const SUMMARY_INPUT: ExecutiveSummaryInput = {
  productName: "Colgate Chewable Toothpaste Tablets",
  firmOverview: {
    kpis: {
      globalMarketShare: MINT_BOARD_DATA.firmOverview.globalMarketShare,
      countries: MINT_BOARD_DATA.firmOverview.countries,
      globalBrandRecognition: MINT_BOARD_DATA.firmOverview.globalBrandRecognition,
      oralCareMarketSize: MINT_BOARD_DATA.firmOverview.oralCareMarketSize,
    },
    competitivePositioning: "Colgate maintains its lead with 41% market share, with Crest trailing at 22%.",
    brandEquityIndicator: "Unrivaled brand trust and 95%+ global recognition.",
  },
  existingStpAnalysis: {
    segmentationDescription: "Deep penetration across Health-Conscious Families and Premium Seekers.",
    positioningDescription: "Strong hold on the high health/medium price quadrant.",
  },
  brandExtensionFit: {
    radarChartSummary: "High fit for Category Extension and Consumer Need.",
    extensionStrategy: {
      type: MINT_BOARD_DATA.brandExtensionFit.strategyTable.extensionType,
      positioning: MINT_BOARD_DATA.brandExtensionFit.strategyTable.positioning,
      targetLaunch: MINT_BOARD_DATA.brandExtensionFit.strategyTable.targetLaunch,
      differentiation: MINT_BOARD_DATA.brandExtensionFit.strategyTable.differentiation,
    }
  },
  researchInsights: {
    dataSources: "Synthesis of AI-driven persona interviews and real-world surveys.",
    crossSegmentInsightSummary: "Mobile professionals show high intent but demand efficacy assurance.",
  },
  thematicFindings: [
    "73% convenience driver",
    "Brand trust reduces risk",
    "Efficacy skepticism barrier"
  ],
  thematicFrequencySummary: "Motivations and Usage Context dominate the qualitative feedback.",
  stpBrandExtension: {
    prioritizationFunnel: {
      primaryTargets: ["Mobile Professionals", "Corporate Users"],
      secondaryTargets: ["Social Youth"],
      excludedTargets: ["Value Seekers"],
    },
    adoptionLikelihoodSummary: "Strongest adoption signal in high-mobility segments.",
  },
  pricingStrategy: {
    tieredPricing: MINT_BOARD_DATA.pricingStrategy.tieredPricing,
    priceSensitivityChartSummary: "Price inelasticity in primary target segments allows for premium positioning.",
  },
  goToMarketPlan: {
    distributionTimeline: "Phased rollout starting with Airports and D2C E-commerce.",
    promotionChannels: "High-intent channels including LinkedIn and Airport Media.",
  },
  executiveDecisionPanel: MINT_BOARD_DATA.executiveDecisionPanel,
};