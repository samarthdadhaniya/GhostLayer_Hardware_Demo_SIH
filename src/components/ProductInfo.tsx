import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Radio, Signal, Zap, Info } from "lucide-react";

export const ProductInfo = () => {
  return (
    <div className="w-full space-y-8 animate-fade-in-right">
      {/* Description */}
      <div className="space-y-3">
        <p className="text-lg text-muted-foreground leading-relaxed">
          Professional-grade two-way radio communication device designed combining VHF/UHF SDR, 
          Iridium satellite communication, and LTE Cat-M1 connectivity. The total unit should weight
          is 450 grams and be designed to be thin, compact, and easy for soldiers to carry 
          and operate in the field.
        </p>
      </div>

      <Separator className="bg-border" />

      {/* Features Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">Key Features</h2>
        
        <div className="space-y-3">
          <Card className="bg-card/50 border-border hover:bg-card/70 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Radio className="h-4 w-4 text-primary" />
                Long-Range Communication
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Advanced signal processing for clear communication up to 10km range
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border hover:bg-card/70 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Zap className="h-4 w-4 text-secondary" />
                Zero-Trust HSM Security
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
              Hardware encryption with strict access controls and tamper detection.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border hover:bg-card/70 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Signal className="h-4 w-4 text-accent" />
                Multi-Channel Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                16 programmable channels with privacy codes for secure communication
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="bg-border" />

      {/* Specifications Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">Specifications</h2>
        
        <Card className="bg-card/50 border-border">
          <CardContent className="pt-6">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-border/50">
                <span className="text-muted-foreground">Frequency Range</span>
                <span className="font-medium">400-470 MHz</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border/50">
                <span className="text-muted-foreground">Output Power</span>
                <span className="font-medium">5W</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border/50">
                <span className="text-muted-foreground">Operating Temp</span>
                <span className="font-medium">-20°C to 60°C</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Weight</span>
                <span className="font-medium">280g</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator className="bg-border" />

      {/* More Details Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">More Details</h2>
        
        <Card className="bg-card/50 border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Info className="h-4 w-4 text-primary" />
              Additional Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              This section is reserved for additional product details and information.
            </CardDescription>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};
