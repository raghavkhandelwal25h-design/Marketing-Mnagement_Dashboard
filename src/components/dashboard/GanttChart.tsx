"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TimelineItem {
  phase: string;
  channels: string;
}

export const GanttChart: React.FC<{ data: TimelineItem[] }> = ({ data }) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg font-headline text-primary">Distribution Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((item, index) => (
            <div key={index} className="space-y-1">
              <div className="flex justify-between text-xs font-medium px-1">
                <span>{item.phase}</span>
                <span className="text-muted-foreground">{item.channels}</span>
              </div>
              <div className="h-4 w-full bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-1000"
                  style={{ 
                    width: `${25 + (index * 25)}%`,
                    marginLeft: `${index * 25}%`
                  }}
                />
              </div>
            </div>
          ))}
          <div className="flex justify-between pt-2 border-t border-border text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            <span>Month 1</span>
            <span>Month 2</span>
            <span>Month 3</span>
            <span>Month 4+</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};