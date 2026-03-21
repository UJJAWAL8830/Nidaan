"use client";

import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { signInWithGoogle, logOut } from "../lib/firebase/auth";

export default function AuthButton() {
  const { user, loading } = useAuth();

  const handleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleSignOut = async () => {
    try {
      await logOut();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (loading) {
    return <button disabled style={styles.button}>Loading...</button>;
  }

  if (user) {
    return (
      <div style={styles.container}>
        <span style={styles.text}>Welcome, {user.displayName}</span>
        <button onClick={handleSignOut} style={styles.button}>Sign Out</button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <button onClick={handleSignIn} style={styles.button}>
        Sign in with Google
      </button>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  button: {
    padding: "8px 16px",
    cursor: "pointer",
    backgroundColor: "#4285F4",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontWeight: "bold",
  },
  text: {
    fontWeight: "bold",
  }
};
