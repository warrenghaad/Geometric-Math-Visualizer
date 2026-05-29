import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/Home";
import TraditionDetail from "@/pages/TraditionDetail";
import PatternSandbox from "@/pages/PatternSandbox";
import GEACalculator from "@/pages/GEACalculator";
import ShapePlayground from "@/pages/ShapePlayground";
import MandalaCreator from "@/pages/MandalaCreator";
import CulturalMotifs from "@/pages/CulturalMotifs";
import ImageAnalysis from "@/pages/ImageAnalysis";
import Throughline from "@/pages/Throughline";
import FaceStudio from "@/pages/FaceStudio";
import DecompositionStudio from "@/pages/DecompositionStudio";
import ImageLibrary from "@/pages/ImageLibrary";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/tradition/:id" component={TraditionDetail} />
      <Route path="/pattern/:id" component={PatternSandbox} />
      <Route path="/gea-calculator" component={GEACalculator} />
      <Route path="/playground" component={ShapePlayground} />
      <Route path="/mandala" component={MandalaCreator} />
      <Route path="/motifs" component={CulturalMotifs} />
      <Route path="/image-analysis" component={ImageAnalysis} />
      <Route path="/throughline" component={Throughline} />
      <Route path="/face-studio" component={FaceStudio} />
      <Route path="/decompose" component={DecompositionStudio} />
      <Route path="/library" component={ImageLibrary} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
