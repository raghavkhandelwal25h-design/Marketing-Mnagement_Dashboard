"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Briefcase, Users, XCircle } from "lucide-react";

interface FunnelItem {
  type: 'Primary' | 'Secondary' | 'Excluded';
  segment: string;
}

export const SegmentFunnel: React.FC<{ items: FunnelItem[] }> = ({ items }) => {
  const primary = items.filter(i => i.type === 'Primary');
  const secondary = items.filter(i => i.type === 'Secondary');
  const excluded = items.filter(i => i.type === 'Excluded');

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg font-headline">Segment Prioritization Funnel</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Primary */}
        <div className="relative bg-primary/10 rounded-lg p-4 border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-primary hover:bg-primary/90 text-[10px] uppercase">Primary</Badge>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {primary.map((p, i) => (
              <div key={i} className="flex items-center gap-2 bg-white p-2 rounded border border-primary/20 shadow-sm">
                {p.segment.includes('Professional') ? <Briefcase className="w-4 h-4 text-primary" /> : <User className="w-4 h-4 text-primary" />}
                <span className="text-xs font-semibold">{p.segment}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary */}
        <div className="relative bg-secondary/10 rounded-lg p-4 border border-secondary/20 w-[90%] mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-[10px] uppercase">Secondary</Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            {secondary.map((s, i) => (
              <div key={i} className="flex items-center gap-2 bg-white p-2 rounded border border-secondary/20 shadow-sm">
                <Users className="w-4 h-4 text-secondary-foreground" />
                <span className="text-xs font-medium">{s.segment}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Excluded */}
        <div className="relative bg-muted rounded-lg p-4 border border-border w-[80%] mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="text-[10px] uppercase">Excluded</Badge>
          </div>
          <div className="flex flex-wrap gap-2 opacity-60">
            {excluded.map((e, i) => (
              <div key={i} className="flex items-center gap-2 bg-muted p-2 rounded border border-border">
                <XCircle className="w-4 h-4" />
                <span className="text-xs">{e.segment}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};