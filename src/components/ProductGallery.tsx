import { Card } from "@/components/ui/card";

export const ProductGallery = () => {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-4 animate-fade-in-left">
      {/* 3D Model Embed */}
      <Card className="relative aspect-square rounded-2xl overflow-hidden shadow-glow bg-card border border-border">
        <iframe 
          title="Two-Way Radio Device" 
          frameBorder="0" 
          allowFullScreen 
          allow="autoplay; fullscreen; xr-spatial-tracking" 
          src="https://sketchfab.com/models/eac137d1198148b38bec0ddde2440bab/embed?autospin=1"
          className="w-full h-full"
        />
      </Card>

      {/* Instruction Note */}
      <p className="text-sm text-muted-foreground text-center">
        You can drag the 3D model to view the device from different angles.
      </p>
    </div>
  );
};
