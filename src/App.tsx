import React, { useState } from 'react';
import { Shield, Lock, AlertTriangle, CheckCircle, ArrowRight, Calendar, Search, AlertOctagon, User, Smartphone } from 'lucide-react';

// Main App Component
export default function App() {
  const [step, setStep] = useState(1); // 1 = Scan, 2 = Results

  // State for the scanner
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null); // 'clean', 'breached', or null
  const [breaches, setBreaches] = useState<any[]>([]);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !firstName || !lastName || !mobile) return;

    // Soft marketing capture
    console.log("Lead Captured:", { firstName, lastName, email, mobile });

    setLoading(true);
    setResult(null);
    setBreaches([]);

    try {
      const targetUrl = `https://haveibeenpwned.com/api/v3/breachedaccount/${email}?truncateResponse=false`;
      const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`;

      const response = await fetch(proxyUrl, {
        headers: {
          'hibp-api-key': import.meta.env.VITE_HIBP_API_KEY,
          'user-agent': 'TrumbullTech-Demo',
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        const data = await response.json();
        setBreaches(data);
        setResult('breached');
        setStep(2);
      } else if (response.status === 404) {
        setResult('clean');
        setStep(2);
      } else if (response.status === 401) {
        throw new Error("Unauthorized (Check API Key)");
      } else if (response.status === 429) {
        throw new Error("Rate Limit Exceeded");
      } else {
        throw new Error(`API Status: ${response.status}`);
      }

    } catch (err: any) {
      console.error("API Call Failed", err);
      alert(`Connection Failed: ${err.message}\n\nNote: This is likely a network restriction. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep(1);
    setResult(null);
    setEmail('');
    setFirstName('');
    setLastName('');
    setMobile('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">



      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
        <div className="container mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={reset}>
            <img src="/logo-icon.png" alt="Trumbull Tech Icon" className="h-12 w-auto" />
            <img src="/logo-text.png" alt="Trumbull Tech" className="h-8 w-auto mt-1" />
          </div>
          <div className="flex items-center gap-4">

            <a
              href="https://outlook.office365.com/book/TrumbullTechConsultation@trumbull.tech/?ismsaljsauthenabled=true"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
            >
              <Calendar size={16} />
              <span>Book Audit</span>
            </a>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-16 md:py-24">

        {/* STEP 1: SCANNER */}
        {step === 1 && (
          <div className="max-w-3xl mx-auto text-center space-y-12 animate-fade-in">

            {/* Hero Text */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium border border-blue-100">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Live Threat Intelligence
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                Is your company data <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  exposed on the dark web?
                </span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                81% of hacking-related breaches leverage stolen and weak passwords.
                Instantly check if your business email has been compromised.
              </p>
            </div>

            {/* Lead Capture Form */}
            <div className="w-full max-w-xl mx-auto">
              <div className="bg-white p-6 md:p-8 rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 transform transition-all hover:scale-[1.01]">
                <form onSubmit={handleScan} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">First Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                        <input
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="John"
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Last Name</label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Doe"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Mobile</label>
                      <div className="relative">
                        <Smartphone className="absolute left-3 top-3.5 text-slate-400" size={18} />
                        <input
                          type="tel"
                          required
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="(555) 000-0000"
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Business Email</label>
                      <div className="relative">
                        <Search className="absolute left-3 top-3.5 text-slate-400" size={18} />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-4 rounded-xl font-bold text-lg text-white transition-all flex items-center justify-center gap-2 mt-2 ${loading
                      ? 'bg-slate-300 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 hover:shadow-blue-300 active:scale-[0.98]'
                      }`}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        Scanning Databases...
                      </span>
                    ) : (
                      <>
                        Run Security Scan <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                </form>
              </div>
              <p className="text-xs text-slate-400 mt-6 flex items-center justify-center gap-1">
                <Lock size={12} /> Secure, bank-level encryption. Your data is handled privately.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-slate-100 max-w-4xl mx-auto">
              {[
                { icon: CheckCircle, title: "Instant Analysis", desc: "Real-time database check" },
                { icon: Shield, title: "11B+ Records", desc: "Comprehensive coverage" },
                { icon: Lock, title: "Private & Secure", desc: "Zero-knowledge architecture" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-3">
                  <div className="p-3 bg-slate-50 rounded-full text-slate-600">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: RESULTS */}
        {step === 2 && (
          <div className="max-w-4xl mx-auto animate-slide-up space-y-8">

            {/* Navigation Back */}
            <button onClick={reset} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-medium mb-4">
              <ArrowRight size={16} className="rotate-180" /> Back to Search
            </button>

            {/* Status Card */}
            <div className={`rounded-3xl p-8 md:p-10 border ${result === 'breached'
              ? 'bg-red-50 border-red-100'
              : 'bg-emerald-50 border-emerald-100'
              }`}>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className={`p-6 rounded-2xl shadow-sm ${result === 'breached' ? 'bg-white text-red-600' : 'bg-white text-emerald-600'
                  }`}>
                  {result === 'breached' ? <AlertOctagon size={48} /> : <CheckCircle size={48} />}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${result === 'breached' ? 'bg-red-200 text-red-800' : 'bg-emerald-200 text-emerald-800'
                      }`}>
                      {result === 'breached' ? 'Critical Alert' : 'Secure Status'}
                    </span>
                  </div>
                  <h2 className={`text-3xl md:text-4xl font-bold ${result === 'breached' ? 'text-red-900' : 'text-emerald-900'
                    }`}>
                    {result === 'breached' ? 'Data Breach Detected' : 'No Breaches Found'}
                  </h2>
                  <p className={`text-lg ${result === 'breached' ? 'text-red-700' : 'text-emerald-700'
                    }`}>
                    {result === 'breached'
                      ? `Your email ${email} was found in ${breaches.length} data breach${breaches.length > 1 ? 'es' : ''}.`
                      : `Great news! Your email ${email} does not appear in any known data breaches.`
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Breach Details */}
            {result === 'breached' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <AlertTriangle size={20} className="text-amber-500" />
                  Exposure Details
                </h3>

                <div className="grid gap-4">
                  {breaches.map((breach: any, index: number) => (
                    <div key={index} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6">
                      <div className="flex-shrink-0">
                        {breach.LogoPath ? (
                          <img src={breach.LogoPath} alt={breach.Name} className="w-16 h-16 object-contain rounded-lg bg-slate-50 p-2" />
                        ) : (
                          <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 font-bold text-xl">
                            {breach.Name[0]}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-lg font-bold text-slate-900">{breach.Title}</h4>
                            <p className="text-sm text-slate-500 font-medium">{breach.Domain}</p>
                          </div>
                          <span className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">
                            {breach.BreachDate}
                          </span>
                        </div>
                        <div
                          className="text-slate-600 text-sm leading-relaxed prose prose-sm max-w-none"
                          dangerouslySetInnerHTML={{ __html: breach.Description }}
                        />
                        <div className="flex flex-wrap gap-2 pt-2">
                          {breach.DataClasses.map((item: string, i: number) => (
                            <span key={i} className="px-2 py-1 bg-red-50 text-red-700 text-xs font-medium rounded border border-red-100">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Section / Mock Calendly */}
            {/* Booking CTA */}
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-xl text-center space-y-6 max-w-2xl mx-auto animate-fade-in delay-100">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto text-blue-600 mb-2">
                <Calendar size={40} />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                  {result === 'breached' ? "Immediate Action Recommended" : "Proactive Security Consultation"}
                </h3>
                <p className="text-lg text-slate-600 leading-relaxed max-w-lg mx-auto">
                  {result === 'breached'
                    ? "Your exposure carries risk. "
                    : "Good job on security. "}
                  Our team can provide a detailed analysis and help you strengthen your defensive posture.
                </p>
              </div>

              <div className="pt-4 pb-2">
                <a
                  href="https://outlook.office365.com/book/TrumbullTechConsultation@trumbull.tech/?ismsaljsauthenabled=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
                >
                  <Calendar size={20} />
                  Book Your Consultation
                </a>
              </div>

              <div className="text-center pt-4 border-t border-slate-100 mt-6">
                <button onClick={reset} className="text-slate-400 text-sm hover:text-blue-600 font-medium transition-colors">
                  Run another scan
                </button>
              </div>
            </div>

          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <img src="/logo-icon.png" alt="Trumbull Tech Icon" className="h-8 w-auto" />
              <img src="/logo-text.png" alt="Trumbull Tech" className="h-6 w-auto" />
            </div>
            <p className="text-slate-400 text-sm">
              &copy; 2025 Trumbull Tech. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
