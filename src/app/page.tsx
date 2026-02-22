"use client";

import React, { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar, 
  ScatterChart, Scatter, ZAxis, AreaChart, Area
} from "recharts";
import { 
  Globe, Flag, Award, DollarSign, TrendingUp, Target, 
  Zap, ShieldCheck, MapPin, Sparkles, FileText, LayoutDashboard,
  Plane, School, Briefcase, Heart, Wallet
} from "lucide-react";
import { MINT_BOARD_DATA, SUMMARY_INPUT } from "@/lib/constants";
import { PositioningMap } from "@/components/dashboard/PositioningMap";
import { SegmentFunnel } from "@/components/dashboard/SegmentFunnel";
import { GanttChart } from "@/components/dashboard/GanttChart";
import { generateAIPoweredInsights, AIPoweredInsightGenerationOutput } from "@/ai/flows/ai-powered-insight-generation-flow";
import { generateExecutiveSummary } from "@/ai/flows/executive-summary-generation-flow";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const COLORS = ["#1E3A8A", "#10B981", "#3B82F6", "#F59E0B", "#EF4444"];
const PIE_COLORS = ["#1E3A8A", "#60A5FA", "#93C5FD", "#BFDBFE", "#DBEAFE"];

export default function MintBoardDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [aiInsights, setAiInsights] = useState<AIPoweredInsightGenerationOutput>([]);
  const [executiveSummary, setExecutiveSummary] = useState<string>("");
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [loadingSummary, setLoadingSummary] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoadingInsights(true);
      setLoadingSummary(true);
      try {
        const [insights, summary] = await Promise.all([
          generateAIPoweredInsights(MINT_BOARD_DATA),
          generateExecutiveSummary(SUMMARY_INPUT)
        ]);
        setAiInsights(insights);
        setExecutiveSummary(summary);
      } catch (error) {
        console.error("Error fetching AI data", error);
      } finally {
        setLoadingInsights(false);
        setLoadingSummary(false);
      }
    }
    fetchData();
  }, []);

  const firmOverviewCharts = Object.entries(MINT_BOARD_DATA.firmOverview.competitivePositioning).map(([name, value]) => ({
    name, value: parseInt(value)
  }));

  const segmentationBarData = MINT_BOARD_DATA.existingStpAnalysis.segments;

  const radarData = Object.entries(MINT_BOARD_DATA.brandExtensionFit.radarChartData).map(([subject, A]) => ({
    subject, A, fullMark: 100
  }));

  const promoData = Object.entries(MINT_BOARD_DATA.goToMarketPlan.promotionChannels).map(([name, value]) => ({
    name, value
  }));

  const priceSensitivityData = MINT_BOARD_DATA.pricingStrategy.priceSensitivityVsSegment;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary tracking-tight">MintBoard</h1>
          <p className="text-muted-foreground font-body">Executive Marketing Dashboard | Colgate Brand Extension</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="px-3 py-1 font-semibold text-primary border-primary/20">MBA Strategy Draft v1.2</Badge>
          <div className="flex gap-2">
            <div className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
            <div className="h-2 w-2 rounded-full bg-primary" />
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab}>
        <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-md pb-4 border-b">
          <TabsList className="grid grid-cols-2 md:grid-cols-6 h-auto p-1 bg-muted/50 rounded-xl">
            <TabsTrigger value="overview" className="flex gap-2 py-2.5 rounded-lg"><LayoutDashboard className="w-4 h-4"/> Overview</TabsTrigger>
            <TabsTrigger value="stp" className="flex gap-2 py-2.5 rounded-lg"><MapPin className="w-4 h-4"/> Core STP</TabsTrigger>
            <TabsTrigger value="research" className="flex gap-2 py-2.5 rounded-lg"><Sparkles className="w-4 h-4"/> Insights</TabsTrigger>
            <TabsTrigger value="strategy" className="flex gap-2 py-2.5 rounded-lg"><TrendingUp className="w-4 h-4"/> Strategy</TabsTrigger>
            <TabsTrigger value="launch" className="flex gap-2 py-2.5 rounded-lg"><Zap className="w-4 h-4"/> Launch</TabsTrigger>
            <TabsTrigger value="summary" className="flex gap-2 py-2.5 rounded-lg"><FileText className="w-4 h-4"/> Summary</TabsTrigger>
          </TabsList>
        </div>

        {/* Tab 1: Overview */}
        <TabsContent value="overview" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard title="Global Market Share" value={MINT_BOARD_DATA.firmOverview.globalMarketShare} icon={<Globe className="text-primary w-5 h-5"/>} />
            <KPICard title="Market Countries" value={MINT_BOARD_DATA.firmOverview.countries} icon={<Flag className="text-primary w-5 h-5"/>} />
            <KPICard title="Brand Recognition" value={MINT_BOARD_DATA.firmOverview.globalBrandRecognition} icon={<Award className="text-primary w-5 h-5"/>} />
            <KPICard title="Market Size (Oral Care)" value={MINT_BOARD_DATA.firmOverview.oralCareMarketSize} icon={<DollarSign className="text-primary w-5 h-5"/>} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg font-headline">Competitive Positioning</CardTitle>
                <CardDescription>Colgate vs Global Oral Care Competitors</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={firmOverviewCharts}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {firmOverviewCharts.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">Executive Decisions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-white/10 p-4 rounded-lg">
                  <span className="text-xs font-bold uppercase tracking-wider opacity-70">Recommended Price</span>
                  <p className="text-2xl font-bold">{MINT_BOARD_DATA.executiveDecisionPanel.recommendedPrice}</p>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <span className="text-xs font-bold uppercase tracking-wider opacity-70">Primary Target</span>
                  <p className="text-xl font-bold">{MINT_BOARD_DATA.executiveDecisionPanel.primaryTarget}</p>
                </div>
                <div className="bg-white/10 p-4 rounded-lg">
                  <span className="text-xs font-bold uppercase tracking-wider opacity-70">Core Message</span>
                  <p className="text-lg italic font-medium">"{MINT_BOARD_DATA.executiveDecisionPanel.coreMessage}"</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 2: Existing STP */}
        <TabsContent value="stp" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-headline">Core Product Segmentation</CardTitle>
                <CardDescription>Size, Growth, and Profitability Comparison</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={segmentationBarData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false}/>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={150} fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="size" name="Market Size" fill="#1E3A8A" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="growth" name="Growth %" fill="#10B981" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="profitability" name="Profitability" fill="#60A5FA" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <PositioningMap 
              xAxisLabel={MINT_BOARD_DATA.existingStpAnalysis.positioningMap.xAxisLabel} 
              yAxisLabel={MINT_BOARD_DATA.existingStpAnalysis.positioningMap.yAxisLabel} 
              segments={MINT_BOARD_DATA.existingStpAnalysis.positioningMap.segments}
            />
          </div>
        </TabsContent>

        {/* Tab 3: Research Insights */}
        <TabsContent value="research" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {MINT_BOARD_DATA.thematicFindings.keyInsights.map((insight, idx) => (
              <Card key={idx} className="border-l-4 border-l-secondary shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-1">{insight.percentage}</div>
                  <p className="text-sm font-medium leading-tight text-muted-foreground">{insight.finding}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-lg font-headline">Cross-Segment Heatmap</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow>
                        <TableHead>Segment</TableHead>
                        <TableHead>Intent</TableHead>
                        <TableHead>Price Sensitivity</TableHead>
                        <TableHead>Key Driver</TableHead>
                        <TableHead>Major Concern</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {MINT_BOARD_DATA.researchInsights.crossSegmentInsightMatrix.map((row, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-bold flex items-center gap-2">
                            {getSegmentIcon(row.segment)}
                            {row.segment}
                          </TableCell>
                          <TableCell>
                            <Badge className={getIntentColor(row.intentLevel)}>{row.intentLevel}</Badge>
                          </TableCell>
                          <TableCell>{row.priceSensitivity}</TableCell>
                          <TableCell>{row.keyDriver}</TableCell>
                          <TableCell className="text-destructive font-medium">{row.majorConcern}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-headline">Thematic Frequency</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={Object.entries(MINT_BOARD_DATA.thematicFindings.frequencyBarChart).map(([name, value]) => ({name, value}))}>
                    <XAxis dataKey="name" fontSize={10}/>
                    <Tooltip />
                    <Bar dataKey="value" fill="#10B981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 4: Strategy (Brand Extension Fit & Pricing) */}
        <TabsContent value="strategy" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-headline">Brand Extension Fit</CardTitle>
                <CardDescription>Radar Analysis of Transferability</CardDescription>
              </CardHeader>
              <CardContent className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" fontSize={10}/>
                    <Radar name="Colgate Tablet Fit" dataKey="A" stroke="#1E3A8A" fill="#1E3A8A" fillOpacity={0.6} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <SegmentFunnel items={MINT_BOARD_DATA.brandExtensionStp.segmentPrioritization} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-lg font-headline">Adoption vs Price</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid />
                    <XAxis type="number" dataKey="priceSensitivity" name="Price Sensitivity" unit="%" />
                    <YAxis type="number" dataKey="adoptionLikelihood" name="Adoption Likelihood" unit="%" />
                    <ZAxis type="category" dataKey="segment" name="Segment" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name="Segments" data={MINT_BOARD_DATA.brandExtensionStp.adoptionVsPriceScatter} fill="#1E3A8A">
                      {MINT_BOARD_DATA.brandExtensionStp.adoptionVsPriceScatter.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-lg font-headline">Tiered Pricing Matrix</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead>Tier</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Target</TableHead>
                      <TableHead>Strategic Role</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {MINT_BOARD_DATA.pricingStrategy.tieredPricing.map((tier, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-bold">{tier.tier}</TableCell>
                        <TableCell className="text-primary font-bold">{tier.price}</TableCell>
                        <TableCell>{tier.target}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{tier.role}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 5: Launch (GTM Plan) */}
        <TabsContent value="launch" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GanttChart data={MINT_BOARD_DATA.goToMarketPlan.distributionTimeline} />

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-headline">Promotion Allocation</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={promoData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {promoData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-secondary/20 border-secondary">
            <CardHeader>
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <ShieldCheck className="text-primary w-5 h-5"/>
                Critical Success Factors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {MINT_BOARD_DATA.executiveDecisionPanel.criticalSuccessFactors.map((factor, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-secondary">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-primary font-bold">{i+1}</div>
                    <span className="text-sm font-semibold">{factor}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 6: Executive Summary & AI Insights */}
        <TabsContent value="summary" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="min-h-[800px] shadow-2xl border-primary/10">
                <CardHeader className="border-b bg-muted/30 pb-8">
                  <div className="flex justify-between items-start mb-4">
                    <CardTitle className="text-3xl font-headline text-primary">Executive Summary</CardTitle>
                    <Badge className="bg-primary">CONFIDENTIAL</Badge>
                  </div>
                  <CardDescription className="text-lg italic">
                    MBA-Level Strategic Synthesis for Senior Management
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-8 prose prose-slate max-w-none">
                  {loadingSummary ? (
                    <div className="space-y-4">
                      <Skeleton className="h-6 w-full" />
                      <Skeleton className="h-6 w-[90%]" />
                      <Skeleton className="h-6 w-[85%]" />
                      <Skeleton className="h-[300px] w-full" />
                    </div>
                  ) : (
                    <div className="whitespace-pre-wrap font-body leading-relaxed text-foreground/90">
                      {executiveSummary}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-headline font-bold text-primary flex items-center gap-2">
                <Zap className="w-5 h-5 fill-secondary text-secondary"/>
                AI-Powered Strategic Insights
              </h3>
              {loadingInsights ? (
                Array(4).fill(0).map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-4 space-y-2">
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="h-2 w-full" />
                      <Skeleton className="h-2 w-full" />
                    </CardContent>
                  </Card>
                ))
              ) : (
                aiInsights.map((insight, idx) => (
                  <Card key={idx} className="group hover:border-primary transition-colors cursor-default">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <Badge variant="secondary" className="mb-2 text-[10px] uppercase tracking-tighter">{insight.category}</Badge>
                        <Sparkles className="w-4 h-4 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <CardTitle className="text-sm font-headline group-hover:text-primary transition-colors">{insight.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-xs text-muted-foreground leading-relaxed">{insight.insight}</p>
                      {insight.recommendation && (
                        <div className="bg-secondary/10 p-2 rounded text-[10px] font-semibold text-primary/80 border-l-2 border-primary">
                          REC: {insight.recommendation}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <footer className="text-center text-muted-foreground text-xs pt-8 border-t">
        <p>&copy; 2024 Colgate Brand Extension Strategy Team. All Rights Reserved.</p>
        <p>Market projections based on internal 2023-2024 oral care segmentation reports.</p>
      </footer>
    </div>
  );
}

function KPICard({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) {
  return (
    <Card className="relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-20 transition-transform group-hover:scale-125 duration-500">
        {icon}
      </div>
      <CardHeader className="pb-2">
        <CardDescription className="text-xs font-bold uppercase tracking-wider">{title}</CardDescription>
        <CardTitle className="text-3xl font-headline font-bold text-primary">{value}</CardTitle>
      </CardHeader>
    </Card>
  );
}

function getSegmentIcon(segment: string) {
  if (segment.includes('Travel')) return <Plane className="w-4 h-4 text-primary" />;
  if (segment.includes('Student')) return <School className="w-4 h-4 text-primary" />;
  if (segment.includes('Professional')) return <Briefcase className="w-4 h-4 text-primary" />;
  if (segment.includes('Health')) return <Heart className="w-4 h-4 text-primary" />;
  if (segment.includes('Price')) return <Wallet className="w-4 h-4 text-primary" />;
  return null;
}

function getIntentColor(intent: string) {
  switch (intent.toLowerCase()) {
    case 'very high': return 'bg-primary text-primary-foreground';
    case 'high': return 'bg-secondary text-secondary-foreground';
    case 'medium': return 'bg-muted text-muted-foreground';
    case 'low': return 'bg-destructive/10 text-destructive border border-destructive/20';
    default: return 'bg-muted';
  }
}