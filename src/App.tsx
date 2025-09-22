import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";
import { AddTripForm } from "@/components/trips/AddTripForm";
import TripDetails from "@/pages/TripDetails";
import LeadsManagement from "@/pages/LeadsManagement";
import AllTrips from "@/pages/AllTrips";
import Destinations from "@/pages/Destinations";
import Activities from "@/pages/Activities";
import Categories from "@/pages/Categories";
import TripTypes from "@/pages/TripTypes";
import BookingManagement from "@/pages/BookingManagement";
import QuotationManagement from "@/pages/QuotationManagement";
import InvoiceManagement from "@/pages/InvoiceManagement";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/trip/:id" element={<TripDetails />} />
          <Route path="/*" element={
            <DashboardLayout>
              <Routes>
                <Route path="/" element={<DashboardOverview />} />
                <Route path="/trips/add" element={<AddTripForm />} />
                <Route path="/trips" element={<AllTrips />} />
                <Route path="/trips/categories" element={<Categories />} />
                <Route path="/destinations" element={<Destinations />} />
                <Route path="/activities" element={<Activities />} />
                <Route path="/trip-types" element={<TripTypes />} />
                <Route path="/leads" element={<LeadsManagement />} />
                <Route path="/bookings" element={<BookingManagement />} />
                <Route path="/quotations" element={<QuotationManagement />} />
                <Route path="/invoices" element={<InvoiceManagement />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </DashboardLayout>
          } />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
