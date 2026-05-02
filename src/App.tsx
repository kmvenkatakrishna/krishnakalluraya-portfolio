import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import SkillsPage from "./pages/SkillsPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import BlogPost from "./pages/BlogPost";
import BlogEditor from "./pages/BlogEditor";
import BlogList from "./pages/BlogList";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "@/components/ProtectedRoute";
import { AuthProvider } from "@/context/AuthContext";
import ProjectDetail from './pages/ProjectDetail';
import MainLayout from "./components/MainLayout";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Routes with MainLayout (includes Nav and Footer) */}
            <Route element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="blog">
                <Route index element={<BlogList />} />
                <Route path=":id" element={<BlogPost />} />
                <Route
                  path="new"
                  element={
                    <ProtectedRoute>
                      <BlogEditor />
                    </ProtectedRoute>
                  }
                />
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
            
            {/* Admin login route outside MainLayout */}
            <Route path="admin/login" element={<AdminLogin />} />
            
            {/* Redirect any unknown paths to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
