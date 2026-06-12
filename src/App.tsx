import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import SkillsPage from "./pages/SkillsPage";
import ContactPage from "./pages/ContactPage";
import BlogPost from "./pages/BlogPost";
import BlogList from "./pages/BlogList";
import NotFound from "./pages/NotFound";
import ProjectDetail from './pages/ProjectDetail';
import MainLayout from "./components/MainLayout";
import SeoManager from "./components/SeoManager";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SeoManager />
        <Routes>
          {/* Routes with MainLayout (includes Nav and Footer) */}
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="blog">
              <Route index element={<BlogList />} />
              <Route path=":id" element={<BlogPost />} />
            </Route>
            <Route path="about" element={<AboutPage />} />
            <Route path="projects">
              <Route index element={<ProjectsPage />} />
              <Route path=":id" element={<ProjectDetail />} />
            </Route>
            <Route path="skills" element={<SkillsPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Redirect any unknown paths to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
