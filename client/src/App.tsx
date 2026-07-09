import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import BlogArticle from "./pages/BlogArticle";
import FitnessTraining from "./pages/FitnessTraining";
import PickleballCoaching from "./pages/PickleballCoaching";
import NutritionGuidance from "./pages/NutritionGuidance";
import Testimonials from "./pages/Testimonials";
import AboutMe from "./pages/AboutMe";
import Gallery from "./pages/Gallery";
import AdminDashboard from "./pages/AdminDashboard";
import CalendarManagement from "./pages/CalendarManagement";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/blog"} component={Blog} />
      <Route path={"/blog/:id"} component={BlogArticle} />
      <Route path={"/fitness-training"} component={FitnessTraining} />
      <Route path={"/pickleball-coaching"} component={PickleballCoaching} />
      <Route path={"/nutrition-guidance"} component={NutritionGuidance} />
      <Route path={"/testimonials"} component={Testimonials} />
      <Route path={"/about-me"} component={AboutMe} />
      <Route path={"/gallery"} component={Gallery} />
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/admin/calendar"} component={CalendarManagement} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

/**
 * Coach Mimi App
 * Design: Modern Athletic Minimalism
 * - Dark theme with electric lime accents
 * - Deep charcoal background (#1a1a1a)
 * - Bold, asymmetric layouts
 */
function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
