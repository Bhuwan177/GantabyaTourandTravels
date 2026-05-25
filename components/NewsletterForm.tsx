"use client";

import { useState } from "react";
import { Mail, Check, Loader2, Send } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    // Simulate API request
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-4 px-2">
      {status === "success" ? (
        <div className="flex flex-col items-center justify-center p-6 rounded-2xl glass-panel-dark text-center border-emerald-500/30 animate-fade-in-up">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3">
            <Check className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white mb-1">You're on the list!</h3>
          <p className="text-sm text-white/70">
            Thank you! We'll notify you as soon as Gantabya Travels goes live.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="w-full">
          <div className="relative flex flex-col sm:flex-row items-stretch gap-2.5 sm:gap-2">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/50">
                <Mail className="w-5 h-5" />
              </div>
              <input
                type="email"
                required
                disabled={status === "loading"}
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 sm:py-3.5 rounded-full text-white placeholder-white/55 glass-input text-sm"
              />
            </div>
            
            <button
              type="submit"
              disabled={status === "loading"}
              className="px-6 py-3 sm:py-3.5 rounded-full bg-brand-orange text-white font-semibold text-sm hover:bg-brand-orange/90 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-brand-orange/20 hover:shadow-xl"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Subscribing...</span>
                </>
              ) : (
                <>
                  <span>Notify Me</span>
                  <Send className="w-4 h-4 text-white/90" />
                </>
              )}
            </button>
          </div>
          {status === "error" && (
            <p className="text-xs text-rose-400 mt-2 text-center">{errorMessage}</p>
          )}
        </form>
      )}
    </div>
  );
}
