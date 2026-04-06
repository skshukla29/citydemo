import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { ComplaintsProvider } from "@/context/ComplaintsContext";
import { Layout } from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import CitizenDashboard from "./pages/CitizenDashboard";
import AdminPanel from "./pages/AdminPanel";
import LiveTracking from "./pages/LiveTracking";
import ProfileSettings from "./pages/ProfileSettings";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import OTPVerificationPage from "./pages/OTPVerificationPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import BlogUpdates from "./pages/BlogUpdates";
import Contact from "./pages/Contact";
import FAQs from "./pages/FAQs";
import RewardsHub from "./pages/RewardsHub";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="system" storageKey="citysorter-ui-theme">
      <ComplaintsProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/citizen" element={<CitizenDashboard />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/tracking" element={<LiveTracking />} />
                <Route path="/rewards" element={<RewardsHub />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/services" element={<Services />} />
                <Route path="/blog" element={<BlogUpdates />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faqs" element={<FAQs />} />
                <Route path="/profile" element={<ProfileSettings />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/otp-verification" element={<OTPVerificationPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/complaints" element={<CitizenDashboard />} />
                <Route path="/notifications" element={<div className="p-6"><h1 className="text-3xl font-bold">Notifications</h1><p className="text-muted-foreground">Your notifications...</p></div>} />
                <Route path="/support" element={<div className="p-6"><h1 className="text-3xl font-bold">Help & Support</h1><p className="text-muted-foreground">Get help...</p></div>} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </TooltipProvider>
      </ComplaintsProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
