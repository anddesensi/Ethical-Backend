"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface Submission {
  id: string;
  name: string;
  email: string | null;
  createdAt: string;
  scoreX: number;
  scoreY: number;
  framework: string;
  harmOrientation: string;
  answers: Record<string, number>;
}

export default function AdminPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [total, setTotal] = useState(0);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    if (authenticated) {
      fetchSubmissions();
    }
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setAuthError("");

    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setAuthenticated(true);
        setLoading(true);
      } else {
        setAuthError("Invalid password");
        setPassword("");
      }
    } catch (err) {
      setAuthError("Authentication failed");
    } finally {
      setIsAuthenticating(false);
    }
  };

  const fetchSubmissions = async () => {
    try {
      const response = await fetch("/api/submissions");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch submissions");
      }

      setSubmissions(data.submissions);
      setTotal(data.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load submissions");
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    const headers = ["Name", "Email", "Date", "Score X", "Score Y", "Framework", "Harm Orientation"];
    const rows = submissions.map(sub => [
      sub.name,
      sub.email || "",
      new Date(sub.createdAt).toLocaleString(),
      sub.scoreX.toFixed(3),
      sub.scoreY.toFixed(3),
      sub.framework,
      sub.harmOrientation,
    ]);

    const csv = [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ethics-submissions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Login screen
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-3xl font-light mb-2">Admin Access</h1>
            <p className="text-black/60">Enter password to view submissions</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-xl border border-black/20 focus:border-black/40 focus:outline-none transition-colors text-center"
                autoFocus
                disabled={isAuthenticating}
              />
            </div>

            {authError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm text-center">
                {authError}
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={isAuthenticating || !password}
            >
              {isAuthenticating ? "Authenticating..." : "Access Dashboard"}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-black/20 border-t-black rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-black/60">Loading submissions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <p className="text-red-600 mb-4">{error}</p>
          <Button onClick={fetchSubmissions}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-light mb-2">Admin Dashboard</h1>
              <p className="text-black/60">
                Total submissions: <span className="font-normal">{total}</span>
              </p>
            </div>
            <div className="flex gap-3">
              <Button onClick={fetchSubmissions} variant="outline">
                Refresh
              </Button>
              <Button onClick={exportToCSV} disabled={submissions.length === 0} variant="outline">
                Export CSV
              </Button>
              <Button onClick={() => setAuthenticated(false)} variant="secondary">
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Submissions List */}
        {submissions.length === 0 ? (
          <div className="text-center py-12 border border-black/10 rounded-2xl">
            <p className="text-black/40">No submissions yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {submissions.map((submission) => (
              <div
                key={submission.id}
                className="border border-black/10 rounded-2xl p-6 hover:bg-black/[0.02] transition-colors"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-black/40 mb-1">Name</p>
                    <p className="font-normal">{submission.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-black/40 mb-1">Email</p>
                    <p className="font-light text-sm">{submission.email || "Not provided"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-black/40 mb-1">Date</p>
                    <p className="font-light text-sm">
                      {new Date(submission.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-black/40 mb-1">Scores</p>
                    <p className="font-light text-sm">
                      X: {submission.scoreX.toFixed(3)}, Y: {submission.scoreY.toFixed(3)}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-black/10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-black/40 mb-1">Ethical Framework</p>
                      <p className="font-light text-sm">{submission.framework}</p>
                    </div>
                    <div>
                      <p className="text-xs text-black/40 mb-1">Harm Orientation</p>
                      <p className="font-light text-sm">{submission.harmOrientation}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-xs text-black/40 mb-2">
                    Answered: {Object.keys(submission.answers).length}/24 questions
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
