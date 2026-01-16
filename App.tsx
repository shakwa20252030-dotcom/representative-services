import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import TrackRequest from "@/pages/TrackRequest";
import Success from "@/pages/Success";
import Dashboard from "@/pages/Dashboard";
import MyRequests from "@/pages/MyRequests";
import TeamLogin from "@/pages/TeamLogin";
import TeamDashboard from "@/pages/TeamDashboard";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/track" component={TrackRequest} />
      <Route path="/success/:number" component={Success} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/my-requests" component={MyRequests} />
      <Route path="/team" component={TeamLogin} />
      <Route path="/team/dashboard" component={TeamDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
