"use client";

import ProtectedRoute from "../components/ProtectedRoute";
import { useAuth } from "../contexts/AuthContext";
import { logOut } from "../lib/firebase/auth";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const { user } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await logOut();
    router.push("/login");
  };

  return (
    <ProtectedRoute>
      <div style={{ padding: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
          <h2 style={{ margin: 0 }}>Welcome, {user?.displayName}</h2>
          <button 
            onClick={handleSignOut} 
            style={{ padding: "8px 16px", backgroundColor: "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" }}
          >
            Sign Out
          </button>
        </div>
        
        <h1>Aetrix Dashboard</h1>
        <p>Select Mode:</p>
        <ul>
          <li><a href="/chat">Triage & Mental Health Chat</a></li>
          <li><a href="/hospitals">Find Hospitals</a></li>
        </ul>
      </div>
    </ProtectedRoute>
  );
}
