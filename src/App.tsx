import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.tsx";
import { CartProvider } from "./context/CartContext.tsx";
import { Toaster } from "react-hot-toast";
import { Suspense, lazy } from "react";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import Banner from "./components/Banner.tsx";
import BottomNav from "./components/BottomNav.tsx";
import FloatingMessenger from "./components/FloatingMessenger.tsx";

const PlayGame = lazy(() => import("./pages/PlayGame.tsx"));
const Home = lazy(() => import("./pages/Home.tsx"));
const Login = lazy(() => import("./pages/Login.tsx"));
const Register = lazy(() => import("./pages/Register.tsx"));
const ModDetail = lazy(() => import("./pages/ModDetail.tsx"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard.tsx"));
const Profile = lazy(() => import("./pages/Profile.tsx"));
const Mods = lazy(() => import("./pages/Mods.tsx"));
const News = lazy(() => import("./pages/News.tsx"));
const NewsDetail = lazy(() => import("./pages/NewsDetail.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));
const Cart = lazy(() => import("./pages/Cart.tsx"));
const Checkout = lazy(() => import("./pages/Checkout.tsx"));
const CheckoutSuccess = lazy(() => import("./pages/CheckoutSuccess.tsx"));
const CheckoutCancel = lazy(() => import("./pages/CheckoutCancel.tsx"));

const ProtectedRoute = ({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-blue-500">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && user.role !== "admin") return <Navigate to="/" />;

  return <>{children}</>;
};

function AppRoutes() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {!isAdminPage && <Banner />}
      {!isAdminPage && <Navbar />}
      <main className={`${!isAdminPage ? (location.pathname === "/" ? "flex-grow" : "flex-grow container mx-auto px-4 py-8") : "flex-grow"}`}>
        <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center text-blue-500">Loading page...</div>}>
          <AnimatePresence mode="wait">
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/play/:gameName" element={<PlayGame />} />
              <Route path="/mods" element={<Mods />} />
              <Route path="/news" element={<News />} />
              <Route path="/news/:id" element={<NewsDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/checkout/success" element={<CheckoutSuccess />} />
              <Route path="/checkout/cancel" element={<CheckoutCancel />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/mods/:id" element={<ModDetail />} />
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute adminOnly>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      {!isAdminPage && <Footer />}
      {!isAdminPage && <BottomNav />}
      {!isAdminPage && <FloatingMessenger />}
      <Toaster position="bottom-right" toastOptions={{
        style: {
          background: '#1a1a1a',
          color: '#fff',
          border: '1px solid #3b82f6'
        }
      }} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <AppRoutes />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
