import { ProductGallery } from "@/components/ProductGallery";
import { ProductInfo } from "@/components/ProductInfo";

const Index = () => {
  return (
    <div className="min-h-screen bg-background dark">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center">
            <div className="flex-1 flex justify-start">
              <span className="text-lg font-semibold text-primary">Ghostlayer</span>
            </div>
            <h1 className="text-2xl font-bold text-center flex-1">Two-Way Radio Device</h1>
            <div className="flex-1" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Side - 3D Model */}
          <div className="flex items-center justify-center">
            <ProductGallery />
          </div>

          {/* Right Side - Product Information */}
          <div className="flex items-start">
            <ProductInfo />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
