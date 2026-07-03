import React, { useState } from "react";
import { UserSession } from "../types";
import { Mail, Shield, User, Chrome, ArrowRight, X } from "lucide-react";

interface GoogleLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (session: UserSession) => void;
}

export default function GoogleLoginModal({ isOpen, onClose, onLoginSuccess }: GoogleLoginModalProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState(1); // 1: Enter email, 2: Name & Finish

  if (!isOpen) return null;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Email သွင်းပေးရန် လိုအပ်ပါသည်။");
      return;
    }
    if (!email.includes("@") || !email.endsWith(".com")) {
      setError("မှန်ကန်သော Email ပုံစံ ဖြစ်ရပါမည် (ဥပမာ: user@gmail.com)");
      return;
    }
    setError("");
    // Autofill a friendly name from email prefix
    const prefix = email.split("@")[0];
    const capitalized = prefix.charAt(0).toUpperCase() + prefix.slice(1);
    setName(capitalized);
    setStep(2);
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("အမည် သွင်းပေးရန် လိုအပ်ပါသည်။");
      return;
    }

    const mockSession: UserSession = {
      email: email.trim().toLowerCase(),
      name: name.trim(),
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}`,
      loggedIn: true,
    };

    onLoginSuccess(mockSession);
    setStep(1);
    setEmail("");
    setName("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden border border-gray-100 flex flex-col relative animate-in fade-in-50 zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Google Branding Header */}
        <div className="p-6 pb-4 text-center border-b border-gray-50 bg-gray-50/50">
          <div className="flex justify-center items-center gap-2 mb-2">
            <span className="text-2xl font-bold font-sans tracking-tight">
              <span className="text-blue-600">G</span>
              <span className="text-red-500">o</span>
              <span className="text-yellow-500">o</span>
              <span className="text-blue-600">g</span>
              <span className="text-green-500">l</span>
              <span className="text-red-500">e</span>
            </span>
            <span className="text-xs px-2 py-0.5 bg-gray-200 text-gray-600 rounded-full font-medium font-mono">Secure</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800">Area Hub သို့ ဝင်ရောက်ရန်</h3>
          <p className="text-xs text-gray-500 mt-1">ဗီဒီယိုများ အကန့်အသတ်မရှိ ဒေါင်းလုဒ်ရယူနိုင်ရန် Gmail ဖြင့် Login ဝင်ပါ</p>
        </div>

        {/* Content Form */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-medium border border-red-100 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
              {error}
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handleNextStep} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-gray-400" />
                  Gmail လိပ်စာ ထည့်သွင်းပါ
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@gmail.com"
                    className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100/70 focus:bg-white border border-gray-200 focus:border-blue-500 rounded-xl text-sm transition-all outline-none"
                    autoFocus
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-400 py-1">
                <Shield className="w-3.5 h-3.5 text-green-500" />
                <span>သင်၏ အချက်အလက်များကို လုံခြုံစွာ ထိန်းသိမ်းထားပါသည်။</span>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-md shadow-blue-200"
              >
                <span>ဆက်လုပ်ရန်</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleFinish} className="space-y-4">
              <div className="flex flex-col items-center py-2">
                <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mb-2">
                  <User className="w-8 h-8 text-blue-500" />
                </div>
                <p className="text-xs font-mono text-gray-500">{email}</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                  <Chrome className="w-3.5 h-3.5 text-gray-400" />
                  သင့်အမည် သို့မဟုတ် အသုံးပြုသူအမည်
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="သင့်အမည် ရိုက်ထည့်ပါ"
                  className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100/70 focus:bg-white border border-gray-200 focus:border-blue-500 rounded-xl text-sm transition-all outline-none"
                  autoFocus
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-md shadow-green-200"
              >
                <span>Login ဝင်ရောက်မှု အောင်မြင်သည်</span>
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-center text-xs text-gray-400 hover:text-gray-600 py-1"
              >
                အီးမေးလ် ပြောင်းလဲမည်
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
