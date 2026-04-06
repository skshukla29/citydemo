import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { ComplaintsProvider } from "@/context/ComplaintsContext";
import { Layout } from "./components/layout/Layout";

const HomePage = lazy(() => import("./pages/HomePage"));
const CitizenDashboard = lazy(() => import("./pages/CitizenDashboard"));
const AdminPanel = lazy(() => import("./pages/AdminPanel"));
const LiveTracking = lazy(() => import("./pages/LiveTracking"));
const ProfileSettings = lazy(() => import("./pages/ProfileSettings"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const OTPVerificationPage = lazy(() => import("./pages/OTPVerificationPage"));
const ForgotPasswordPage = lazy(() => import("./pages/ForgotPasswordPage"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const Services = lazy(() => import("./pages/Services"));
const BlogUpdates = lazy(() => import("./pages/BlogUpdates"));
const Contact = lazy(() => import("./pages/Contact"));
const FAQs = lazy(() => import("./pages/FAQs"));
const RewardsHub = lazy(() => import("./pages/RewardsHub"));
const NotFound = lazy(() => import("./pages/NotFound"));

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
              <Suspense fallback={<div className="p-6 text-sm text-muted-foreground">Loading page...</div>}>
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
              </Suspense>
            </Layout>
          </BrowserRouter>
        </TooltipProvider>
      </ComplaintsProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
