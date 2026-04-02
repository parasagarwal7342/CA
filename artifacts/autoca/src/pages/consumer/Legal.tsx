import React, { useState } from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Legal() {
  const [query, setQuery] = useState('');
  
  return (
    <PortalLayout>
      <div className="max-w-4xl mx-auto space-y-8 py-8">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-serif text-foreground">Legal Advisory</h1>
          <p className="text-muted-foreground text-lg">Confidential expert guidance on sovereign matters</p>
        </div>

        <div className="bg-card border border-card-border p-8 rounded-xl shadow-sm">
          <h3 className="text-xl font-serif font-medium mb-6 text-card-foreground">Draft Query</h3>
          <div className="space-y-4">
            <div>
              <Input placeholder="Subject (e.g. GST Implications on cross-border SaaS)" className="bg-background/50 border-card-border/50 text-lg py-6" />
            </div>
            <div>
              <Textarea 
                placeholder="Detail your situation here..." 
                className="min-h-[200px] bg-background/50 border-card-border/50 resize-none text-base leading-relaxed"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="flex justify-end pt-4">
              <Button size="lg" className="px-8 font-serif tracking-wide bg-primary text-primary-foreground hover:bg-primary/90">
                Submit for Review
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-4 mt-12">
          <h3 className="text-xl font-serif font-medium text-card-foreground mb-6 border-b border-border pb-2">Recent Guidance</h3>
          <div className="p-6 rounded-xl border border-card-border bg-background">
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-semibold text-lg text-foreground font-serif">Input Tax Credit on Capital Goods</h4>
              <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">Resolved</span>
            </div>
            <p className="text-muted-foreground mb-4">Regarding the purchase of heavy machinery for the new manufacturing unit...</p>
            <div className="bg-muted/30 p-4 rounded-lg border border-border/50">
              <p className="text-sm text-foreground/80 font-serif leading-relaxed italic">
                "According to Section 16(1) of the CGST Act, you are eligible to claim ITC on capital goods, provided the depreciation is not claimed on the tax component under the Income Tax Act."
              </p>
              <p className="text-xs text-primary font-medium mt-3">— Expert Response, AutoCA Legal Team</p>
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}