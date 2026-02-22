"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Segment {
  name: string;
  x: number;
  y: number;
}

interface PositioningMapProps {
  xAxisLabel: string;
  yAxisLabel: string;
  segments: Segment[];
}

export const PositioningMap: React.FC<PositioningMapProps> = ({ xAxisLabel, yAxisLabel, segments }) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg font-headline">Positioning Map</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full aspect-square border-2 border-muted bg-white rounded-md overflow-hidden">
          {/* Axis Labels */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
            High {yAxisLabel}
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
            Low {yAxisLabel}
          </div>
          <div className="absolute left-2 top-1/2 -rotate-90 origin-left -translate-y-1/2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
            Low {xAxisLabel}
          </div>
          <div className="absolute right-2 top-1/2 rotate-90 origin-right translate-y-1/2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
            High {xAxisLabel}
          </div>

          {/* Grid Lines */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-px bg-muted-foreground/20" />
            <div className="h-full w-px bg-muted-foreground/20 absolute" />
          </div>

          {/* Segments */}
          {segments.map((s, i) => (
            <div
              key={i}
              className="absolute group transition-transform hover:scale-110"
              style={{
                left: `${s.x}%`,
                bottom: `${s.y}%`,
                transform: 'translate(-50%, 50%)'
              }}
            >
              <div className="w-4 h-4 rounded-full bg-primary border-2 border-white shadow-sm" />
              <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/90 px-1.5 py-0.5 rounded border text-[10px] font-medium pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                {s.name}
              </div>
            </div>
          ))}

          {/* Quadrant Labels */}
          <div className="absolute top-4 left-4 text-[10px] text-muted-foreground/50 italic">Premium/Health</div>
          <div className="absolute top-4 right-4 text-[10px] text-muted-foreground/50 italic">Specialized/Expensive</div>
          <div className="absolute bottom-4 left-4 text-[10px] text-muted-foreground/50 italic">Value/Entry</div>
          <div className="absolute bottom-4 right-4 text-[10px] text-muted-foreground/50 italic">Mass/Discount</div>
        </div>
      </CardContent>
    </Card>
  );
};