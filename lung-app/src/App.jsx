import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Layout from "./components/Layout";

// Composant pour protéger les routes
function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem("token") !== null; // Votre logique d'auth
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

// Import des pages
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Analyse from "./pages/Analyse";
import Jumeau from "./pages/Jumeau";
import Rapports from "./pages/Rapports";
import Archives from "./pages/Archives";
import Parametres from "./pages/Parametres";
import Securite from "./pages/Securite";
import Support from "./pages/Support";
import Profile from "./pages/Profile"; // Ajout de l'import Profile


function App() {
  return (
    <Routes>
      {/* Pages publiques */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
       

      {/* Pages protégées */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/patients" element={
          <ProtectedRoute>
            <Patients />
          </ProtectedRoute>
        } />
        <Route path="/analyse" element={
          <ProtectedRoute>
            <Analyse />
          </ProtectedRoute>
        } />
        <Route path="/jumeau" element={
          <ProtectedRoute>
            <Jumeau />
          </ProtectedRoute>
        } />
        <Route path="/rapports" element={
          <ProtectedRoute>
            <Rapports />
          </ProtectedRoute>
        } />
        <Route path="/archives" element={
          <ProtectedRoute>
            <Archives />
          </ProtectedRoute>
        } />
        <Route path="/parametres" element={
          <ProtectedRoute>
            <Parametres />
          </ProtectedRoute>
        } />
        <Route path="/securite" element={
          <ProtectedRoute>
            <Securite />
          </ProtectedRoute>
        } />
        <Route path="/support" element={
          <ProtectedRoute>
            <Support />
          </ProtectedRoute>
        } />
        {/* Ajout de la route Profile */}
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;