import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import PreHospital from "./pages/PreHospital";
import PreOperative from "./pages/PreOperative";
import IntraOperative from "./pages/IntraOperative";
import PostOperative from "./pages/PostOperative";
import Discharge from "./pages/Discharge";
import FollowUp from "./pages/FollowUp";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/pre-hospital" component={PreHospital} />
      <Route path="/pre-operative" component={PreOperative} />
      <Route path="/intra-operative" component={IntraOperative} />
      <Route path="/post-operative" component={PostOperative} />
      <Route path="/discharge" component={Discharge} />
      <Route path="/follow-up" component={FollowUp} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
