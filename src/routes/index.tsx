import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Home, Grid3x3, Wallet, Bell, User, Search, Mic, Sparkles, MapPin, CloudSun,
  Wind, ChevronRight, Droplets, Building2, Receipt, FileText, AlertTriangle,
  Phone as PhoneIcon, Ambulance, Shield, Flame, Bus, Train, ParkingSquare, Trees, Trash2,
  Heart, GraduationCap, Briefcase, Baby, Accessibility, Users, Languages,
  Fingerprint, ScanFace, QrCode, ArrowRight, ArrowUpRight, ArrowDownLeft,
  CheckCircle2, Clock, Camera, Send, Plus, Filter, ChevronLeft, Settings,
  LogOut, BadgeCheck, Lock, Globe, Moon, Sun, Volume2, Zap, Leaf, Lightbulb,
  Dog, HeartPulse, Hospital, Landmark, BookOpen, Trophy, Vote, Wifi, Car,
  Hammer, ScrollText, Megaphone, CircleDollarSign, TrendingUp, Star,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "One Chennai — One City. One App." },
      { name: "description", content: "Unified citizen super-app PoC for Greater Chennai Corporation. All 100+ services, payments, complaints, and digital ID in one place." },
      { property: "og:title", content: "One Chennai — One City. One App." },
      { property: "og:description", content: "Unified citizen super-app PoC for Greater Chennai Corporation." },
    ],
  }),
  component: Showcase,
});

/* ---------- Data ---------- */

type Service = { name: string; icon: any; tint: string };
const SERVICES: { group: string; items: Service[] }[] = [
  { group: "Taxes & Bills", items: [
    { name: "Property Tax", icon: Building2, tint: "from-blue-500 to-indigo-600" },
    { name: "Water Tax", icon: Droplets, tint: "from-cyan-500 to-sky-600" },
    { name: "Professional Tax", icon: Briefcase, tint: "from-violet-500 to-purple-600" },
    { name: "Trade License", icon: ScrollText, tint: "from-amber-500 to-orange-600" },
  ]},
  { group: "Certificates", items: [
    { name: "Birth Certificate", icon: Baby, tint: "from-pink-500 to-rose-600" },
    { name: "Death Certificate", icon: FileText, tint: "from-slate-500 to-slate-700" },
    { name: "Marriage Cert.", icon: Heart, tint: "from-rose-500 to-red-600" },
    { name: "Building Plan", icon: Hammer, tint: "from-orange-500 to-amber-600" },
  ]},
  { group: "Complaints", items: [
    { name: "Garbage Collection", icon: Trash2, tint: "from-emerald-500 to-green-600" },
    { name: "Street Lights", icon: Lightbulb, tint: "from-yellow-400 to-amber-500" },
    { name: "Roads & Potholes", icon: Car, tint: "from-zinc-500 to-zinc-700" },
    { name: "Mosquito / Dog", icon: Dog, tint: "from-teal-500 to-cyan-600" },
  ]},
  { group: "Transport", items: [
    { name: "Bus Routes", icon: Bus, tint: "from-sky-500 to-blue-600" },
    { name: "Metro", icon: Train, tint: "from-blue-600 to-indigo-700" },
    { name: "Smart Parking", icon: ParkingSquare, tint: "from-indigo-500 to-violet-600" },
    { name: "Public WiFi", icon: Wifi, tint: "from-cyan-500 to-teal-600" },
  ]},
  { group: "Health & Safety", items: [
    { name: "Hospital Finder", icon: Hospital, tint: "from-red-500 to-rose-600" },
    { name: "Ambulance 108", icon: Ambulance, tint: "from-rose-500 to-red-700" },
    { name: "Police 100", icon: Shield, tint: "from-blue-700 to-indigo-800" },
    { name: "Fire 101", icon: Flame, tint: "from-orange-600 to-red-600" },
    { name: "Vaccination", icon: HeartPulse, tint: "from-pink-500 to-fuchsia-600" },
    { name: "Blood Donation", icon: Droplets, tint: "from-red-600 to-rose-700" },
  ]},
  { group: "Civic & Environment", items: [
    { name: "Parks", icon: Trees, tint: "from-green-500 to-emerald-600" },
    { name: "Rainwater Harvest", icon: Droplets, tint: "from-sky-500 to-blue-600" },
    { name: "EV Charging", icon: Zap, tint: "from-lime-500 to-green-600" },
    { name: "Solar Incentive", icon: Sun, tint: "from-amber-400 to-orange-500" },
    { name: "Tree Plantation", icon: Leaf, tint: "from-emerald-500 to-teal-600" },
    { name: "Beach & Lakes", icon: Globe, tint: "from-teal-500 to-cyan-700" },
  ]},
  { group: "Citizen Engagement", items: [
    { name: "Ward Office", icon: Landmark, tint: "from-indigo-500 to-blue-700" },
    { name: "Councillor Info", icon: Vote, tint: "from-purple-500 to-violet-700" },
    { name: "Public Notices", icon: Megaphone, tint: "from-orange-500 to-red-500" },
    { name: "RTI", icon: ScrollText, tint: "from-slate-600 to-zinc-800" },
    { name: "Citizen Survey", icon: Star, tint: "from-amber-500 to-yellow-600" },
    { name: "Volunteer", icon: Users, tint: "from-fuchsia-500 to-pink-600" },
  ]},
  { group: "Welfare", items: [
    { name: "Senior Citizen", icon: Users, tint: "from-amber-600 to-orange-700" },
    { name: "Women Safety", icon: Shield, tint: "from-pink-600 to-rose-700" },
    { name: "Child Services", icon: Baby, tint: "from-sky-500 to-indigo-600" },
    { name: "Disability", icon: Accessibility, tint: "from-blue-500 to-cyan-600" },
    { name: "Skill Dev.", icon: GraduationCap, tint: "from-indigo-500 to-purple-700" },
    { name: "Employment", icon: Briefcase, tint: "from-emerald-500 to-teal-700" },
  ]},
];

const QUICK = [
  { name: "Pay Property Tax", icon: Building2, tint: "grad-hero", due: "₹ 4,280 due" },
  { name: "Water Bill", icon: Droplets, tint: "grad-teal", due: "₹ 612 due" },
  { name: "Raise Complaint", icon: Megaphone, tint: "grad-orange", due: "Track instantly" },
  { name: "Digital ID", icon: BadgeCheck, tint: "grad-ink", due: "QR verified" },
];

/* ---------- Component ---------- */

type Tab = "home" | "services" | "payments" | "alerts" | "profile";

function Showcase() {
  return (
    <div className="min-h-screen w-full bg-[var(--background)] text-foreground">
      <PageHeader />
      <div className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-8">
        <PhoneGallery />
        <DesignSystem />
        <Footer />
      </div>
    </div>
  );
}

function PageHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-grad-hero text-white shadow-soft">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-base font-bold tracking-tight sm:text-lg">One Chennai</h1>
            <p className="truncate text-xs text-muted-foreground">One City. One App. · PoC for Greater Chennai Corporation</p>
          </div>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">Material 3</span>
          <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">Tamil · English</span>
          <span className="rounded-full bg-grad-hero px-3 py-1 text-xs font-semibold text-white shadow-soft">v0.1 PoC</span>
        </div>
      </div>
    </header>
  );
}

function PhoneGallery() {
  return (
    <section className="pt-10">
      <div className="mb-8 flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--chennai-teal)]">Interactive Prototype</span>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Every citizen service. In one pocket.</h2>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          A unified, government-trusted super-app inspired by DubaiNow, TAMM, UMANG and Singapore OneService —
          rebuilt for Chennai with a futuristic Material 3 design language.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-3">
        <Phone title="Splash & Onboarding"><SplashScreen /></Phone>
        <Phone title="Login · OTP · Biometric"><LoginScreen /></Phone>
        <Phone title="Home Dashboard" featured><HomeScreen /></Phone>
        <Phone title="All Services (100+)"><ServicesScreen /></Phone>
        <Phone title="Service · Property Tax"><PropertyTaxScreen /></Phone>
        <Phone title="Payments & Wallet"><PaymentsScreen /></Phone>
        <Phone title="Raise a Complaint"><ComplaintScreen /></Phone>
        <Phone title="AI Copilot · Tamil + English"><AIScreen /></Phone>
        <Phone title="Digital ID & Documents"><DigitalIdScreen /></Phone>
        <Phone title="Notifications & Alerts"><AlertsScreen /></Phone>
        <Phone title="Profile & Settings"><ProfileScreen /></Phone>
        <Phone title="Map · Nearby Services"><MapScreen /></Phone>
      </div>
    </section>
  );
}

function Phone({ title, children, featured }: { title: string; children: React.ReactNode; featured?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`relative h-[760px] w-[370px] rounded-[3rem] border border-black/10 bg-grad-ink p-3 shadow-glow ${
          featured ? "ring-2 ring-[var(--chennai-orange)]/60" : ""
        }`}
      >
        <div className="absolute left-1/2 top-3 z-20 h-6 w-32 -translate-x-1/2 rounded-b-3xl bg-black/90" />
        <div className="phone-scroll relative h-full w-full overflow-hidden rounded-[2.4rem] bg-background">
          {children}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2">
        {featured && <span className="rounded-full bg-[var(--chennai-orange)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">Hero</span>}
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
      </div>
    </div>
  );
}

/* ---------- Screen primitives ---------- */

function StatusBar({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const cls = tone === "light" ? "text-white" : "text-foreground";
  return (
    <div className={`flex items-center justify-between px-6 pt-3 text-[11px] font-semibold ${cls}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-40" />
        <Wifi className="h-3 w-3" />
        <span className="ml-1 rounded-sm border border-current px-1 text-[9px]">87</span>
      </span>
    </div>
  );
}

function BottomNav({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  const items: { id: Tab; label: string; icon: any }[] = [
    { id: "home", label: "Home", icon: Home },
    { id: "services", label: "Services", icon: Grid3x3 },
    { id: "payments", label: "Pay", icon: Wallet },
    { id: "alerts", label: "Alerts", icon: Bell },
    { id: "profile", label: "Profile", icon: User },
  ];
  return (
    <div className="absolute inset-x-0 bottom-0 z-10">
      <div className="relative mx-3 mb-3 rounded-[1.75rem] border border-border bg-card/95 px-2 py-2 shadow-soft backdrop-blur-xl">
        <div className="grid grid-cols-5">
          {items.map((it) => {
            const A = it.icon;
            const on = active === it.id;
            return (
              <button
                key={it.id}
                onClick={() => onChange(it.id)}
                className="flex flex-col items-center gap-1 py-1.5"
              >
                <span
                  className={`grid h-9 w-12 place-items-center rounded-full transition ${
                    on ? "bg-grad-hero text-white shadow-soft" : "text-muted-foreground"
                  }`}
                >
                  <A className="h-4 w-4" />
                </span>
                <span className={`text-[10px] font-medium ${on ? "text-foreground" : "text-muted-foreground"}`}>{it.label}</span>
              </button>
            );
          })}
        </div>
        <button className="absolute -top-7 left-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-grad-orange text-white shadow-glow ring-4 ring-background">
          <Sparkles className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

/* ---------- Splash & Onboarding ---------- */

function SplashScreen() {
  return (
    <div className="relative flex h-full flex-col bg-grad-hero text-white">
      <StatusBar tone="light" />
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <div className="mb-6 grid h-24 w-24 place-items-center rounded-[2rem] bg-white/15 backdrop-blur-xl ring-1 ring-white/30">
          <Sparkles className="h-12 w-12" />
        </div>
        <h1 className="text-4xl font-black tracking-tight">One Chennai</h1>
        <p className="mt-2 text-sm text-white/80">ஒரே நகரம். ஒரே செயலி.</p>
        <p className="mt-1 text-sm text-white/80">One City. One App.</p>

        <div className="mt-12 w-full space-y-3">
          {[
            { l: "தமிழ்", s: "Tamil" },
            { l: "English", s: "English" },
            { l: "हिन्दी", s: "Hindi" },
          ].map((x, i) => (
            <button key={i} className="flex w-full items-center justify-between rounded-2xl bg-white/10 px-5 py-4 text-left ring-1 ring-white/20 backdrop-blur">
              <div>
                <p className="text-base font-semibold">{x.l}</p>
                <p className="text-xs text-white/70">{x.s}</p>
              </div>
              <ChevronRight className="h-5 w-5" />
            </button>
          ))}
        </div>
      </div>
      <div className="px-8 pb-8">
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white py-4 font-semibold text-[var(--chennai-blue)] shadow-glow">
          Continue <ArrowRight className="h-4 w-4" />
        </button>
        <p className="mt-4 text-center text-[10px] text-white/60">A Greater Chennai Corporation Initiative · Smart City Mission</p>
      </div>
    </div>
  );
}

/* ---------- Login ---------- */

function LoginScreen() {
  return (
    <div className="relative flex h-full flex-col">
      <div className="bg-grad-hero px-6 pb-12 pt-3 text-white">
        <StatusBar tone="light" />
        <button className="mt-2 grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur"><ChevronLeft className="h-4 w-4" /></button>
        <h1 className="mt-6 text-2xl font-bold">Welcome back, Citizen</h1>
        <p className="mt-1 text-sm text-white/80">Secure login powered by Aadhaar & DigiLocker</p>
      </div>
      <div className="-mt-6 flex-1 rounded-t-[2rem] bg-background px-6 pt-6">
        <label className="text-xs font-semibold text-muted-foreground">MOBILE NUMBER</label>
        <div className="mt-2 flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3.5">
          <span className="text-sm font-semibold">🇮🇳 +91</span>
          <input className="flex-1 bg-transparent text-base font-semibold outline-none" defaultValue="98400 12345" />
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
        </div>

        <p className="mt-5 text-xs font-semibold text-muted-foreground">OTP SENT TO YOUR MOBILE</p>
        <div className="mt-2 grid grid-cols-6 gap-2">
          {["7","3","2","9","·","·"].map((d, i) => (
            <div key={i} className={`grid h-12 place-items-center rounded-xl border text-lg font-bold ${i < 4 ? "border-[var(--chennai-blue)] bg-[color-mix(in_oklab,var(--chennai-blue)_8%,transparent)]" : "border-border bg-card text-muted-foreground"}`}>
              {d}
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Auto-reading SMS · Resend in <span className="font-semibold text-foreground">00:24</span></p>

        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-grad-hero py-4 font-semibold text-white shadow-soft">
          Verify & Continue <ArrowRight className="h-4 w-4" />
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" /><span className="text-[10px] font-semibold text-muted-foreground">OR LOGIN WITH</span><div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid grid-cols-4 gap-3">
          {[
            { i: Fingerprint, l: "MPIN" },
            { i: ScanFace, l: "Face" },
            { i: BadgeCheck, l: "DigiLocker" },
            { i: Lock, l: "Google" },
          ].map((x, i) => (
            <button key={i} className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-card py-3">
              <x.i className="h-5 w-5 text-[var(--chennai-blue)]" />
              <span className="text-[10px] font-semibold">{x.l}</span>
            </button>
          ))}
        </div>

        <p className="mt-6 text-center text-[10px] text-muted-foreground">
          By continuing you agree to GCC <span className="font-semibold text-foreground">Terms</span> & <span className="font-semibold text-foreground">Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}

/* ---------- Home ---------- */

function HomeScreen() {
  const [tab, setTab] = useState<Tab>("home");
  return (
    <div className="relative h-full">
      <div className="h-full overflow-y-auto pb-28 phone-scroll">
        <div className="bg-grad-hero px-5 pb-8 text-white">
          <StatusBar tone="light" />
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15 text-base font-bold ring-1 ring-white/30">AK</div>
              <div>
                <p className="text-xs text-white/70">Vanakkam 🙏</p>
                <p className="text-sm font-semibold">Arjun Kumar · Ward 124</p>
              </div>
            </div>
            <button className="grid h-9 w-9 place-items-center rounded-full bg-white/15 ring-1 ring-white/25"><Bell className="h-4 w-4" /></button>
          </div>

          <button className="mt-5 flex w-full items-center gap-2 rounded-2xl bg-white/15 px-4 py-3 text-sm ring-1 ring-white/20 backdrop-blur">
            <Search className="h-4 w-4" />
            <span className="text-white/80">Search 100+ services, complaints…</span>
            <Mic className="ml-auto h-4 w-4" />
          </button>

          <div className="mt-5 grid grid-cols-3 gap-3 text-xs">
            <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
              <div className="flex items-center gap-1.5 text-white/80"><CloudSun className="h-3.5 w-3.5" /> Chennai</div>
              <p className="mt-1 text-lg font-bold">31°</p>
              <p className="text-[10px] text-white/70">Sunny · 68% hum</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
              <div className="flex items-center gap-1.5 text-white/80"><Wind className="h-3.5 w-3.5" /> AQI</div>
              <p className="mt-1 text-lg font-bold">64</p>
              <p className="text-[10px] text-emerald-200">Moderate</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
              <div className="flex items-center gap-1.5 text-white/80"><TrendingUp className="h-3.5 w-3.5" /> Score</div>
              <p className="mt-1 text-lg font-bold">842</p>
              <p className="text-[10px] text-white/70">Citizen Rank</p>
            </div>
          </div>
        </div>

        <div className="-mt-5 rounded-t-[1.75rem] bg-background px-5 pt-5">
          {/* Pending bills card */}
          <div className="rounded-3xl border border-border bg-card p-4 shadow-soft">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--chennai-orange)]">Pending Bill</p>
                <p className="mt-1 text-2xl font-black tracking-tight">₹ 4,892</p>
                <p className="text-xs text-muted-foreground">Property + Water · due 30 Jun</p>
              </div>
              <button className="rounded-full bg-grad-orange px-4 py-2 text-xs font-semibold text-white shadow-soft">Pay Now</button>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-[10px]">
              <Mini icon={Receipt} l="Receipt" />
              <Mini icon={QrCode} l="Scan & Pay" />
              <Mini icon={Clock} l="Auto-Pay" />
            </div>
          </div>

          {/* Quick actions */}
          <h3 className="mt-6 text-sm font-bold">Quick Actions</h3>
          <div className="mt-3 grid grid-cols-4 gap-3">
            {QUICK.map((q, i) => {
              const A = q.icon;
              return (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-${q.tint} text-white shadow-soft`}>
                    <A className="h-5 w-5" />
                  </div>
                  <p className="text-center text-[10px] font-medium leading-tight">{q.name}</p>
                </div>
              );
            })}
          </div>

          {/* Alerts */}
          <h3 className="mt-6 text-sm font-bold">For you today</h3>
          <div className="mt-3 space-y-3">
            <AlertCard
              tone="bg-grad-orange"
              icon={AlertTriangle}
              title="Heavy rain alert · 6–9 PM"
              body="Avoid low-lying areas in T. Nagar, Velachery. Tap for live flood map."
            />
            <AlertCard
              tone="bg-grad-teal"
              icon={CheckCircle2}
              title="Complaint #CMP-48219 resolved"
              body="Street light at 2nd Avenue, Anna Nagar restored. Rate the service →"
            />
            <AlertCard
              tone="bg-grad-hero"
              icon={Megaphone}
              title="New scheme: Solar Subsidy 2026"
              body="Upto ₹78,000 off rooftop solar. Check eligibility in 30 seconds."
            />
          </div>

          {/* Recent activity */}
          <h3 className="mt-6 text-sm font-bold">Recent Activity</h3>
          <div className="mt-3 space-y-2.5">
            {[
              { i: ArrowUpRight, l: "Property Tax", s: "Paid · 18 Jun", v: "− ₹ 4,280", c: "text-rose-500" },
              { i: ArrowDownLeft, l: "Water Refund", s: "Credited · 12 Jun", v: "+ ₹ 320", c: "text-emerald-500" },
              { i: FileText, l: "Birth Cert. issued", s: "Application #BC-2210", v: "View", c: "text-[var(--chennai-blue)]" },
            ].map((r, i) => (
              <div key={i} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-muted"><r.i className="h-4 w-4" /></div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{r.l}</p>
                  <p className="truncate text-xs text-muted-foreground">{r.s}</p>
                </div>
                <p className={`text-sm font-bold ${r.c}`}>{r.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}

function Mini({ icon: I, l }: { icon: any; l: string }) {
  return (
    <div className="flex items-center justify-center gap-1 rounded-xl bg-muted py-2 font-medium text-muted-foreground">
      <I className="h-3 w-3" /> {l}
    </div>
  );
}

function AlertCard({ tone, icon: I, title, body }: any) {
  return (
    <div className={`flex items-start gap-3 rounded-3xl ${tone} p-4 text-white shadow-soft`}>
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/30">
        <I className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-bold">{title}</p>
        <p className="mt-0.5 text-xs text-white/85">{body}</p>
      </div>
    </div>
  );
}

/* ---------- Services ---------- */

function ServicesScreen() {
  const [tab, setTab] = useState<Tab>("services");
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    if (!q) return SERVICES;
    return SERVICES.map(g => ({ ...g, items: g.items.filter(i => i.name.toLowerCase().includes(q.toLowerCase())) }))
      .filter(g => g.items.length);
  }, [q]);

  return (
    <div className="relative h-full">
      <div className="h-full overflow-y-auto pb-28 phone-scroll">
        <StatusBar />
        <div className="px-5 pt-3">
          <h1 className="text-2xl font-black tracking-tight">All Services</h1>
          <p className="text-xs text-muted-foreground">100+ government services · single tap access</p>

          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search any service…"
              className="flex-1 bg-transparent text-sm outline-none"
            />
            <Mic className="h-4 w-4 text-[var(--chennai-blue)]" />
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
            {["All", "Taxes", "Certificates", "Complaints", "Transport", "Health", "Welfare"].map((c, i) => (
              <span key={i} className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${i === 0 ? "bg-grad-hero text-white" : "border border-border bg-card text-muted-foreground"}`}>
                {c}
              </span>
            ))}
          </div>

          {filtered.map((g) => (
            <div key={g.group} className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{g.group}</h3>
              <div className="mt-3 grid grid-cols-4 gap-3">
                {g.items.map((s) => {
                  const A = s.icon;
                  return (
                    <button key={s.name} className="flex flex-col items-center gap-1.5">
                      <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${s.tint} text-white shadow-soft`}>
                        <A className="h-5 w-5" />
                      </div>
                      <p className="text-center text-[10px] font-medium leading-tight">{s.name}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}

/* ---------- Property Tax ---------- */

function PropertyTaxScreen() {
  return (
    <div className="h-full overflow-y-auto pb-6 phone-scroll">
      <div className="bg-grad-hero px-5 pb-10 text-white">
        <StatusBar tone="light" />
        <div className="mt-3 flex items-center justify-between">
          <button className="grid h-9 w-9 place-items-center rounded-full bg-white/15"><ChevronLeft className="h-4 w-4" /></button>
          <p className="text-sm font-semibold">Property Tax</p>
          <button className="grid h-9 w-9 place-items-center rounded-full bg-white/15"><Settings className="h-4 w-4" /></button>
        </div>

        <div className="mt-6 rounded-3xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
          <p className="text-xs text-white/80">Assessment No · PT/124/00482</p>
          <p className="mt-1 text-sm font-semibold">12A, 4th Avenue, Anna Nagar</p>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-[11px] text-white/70">Amount due</p>
              <p className="text-3xl font-black">₹ 4,280</p>
              <p className="text-[11px] text-white/70">Half-year · Apr–Sep 2026</p>
            </div>
            <button className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[var(--chennai-blue)] shadow-soft">Pay now</button>
          </div>
        </div>
      </div>

      <div className="-mt-6 rounded-t-[1.75rem] bg-background px-5 pt-5">
        <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
          {["Dashboard","History","Track"].map((t, i) => (
            <button key={i} className={`rounded-2xl py-2.5 ${i===0 ? "bg-grad-hero text-white" : "border border-border bg-card text-muted-foreground"}`}>{t}</button>
          ))}
        </div>

        <h3 className="mt-5 text-sm font-bold">Application Timeline</h3>
        <div className="mt-3 space-y-3">
          {[
            { t: "Assessment generated", s: "10 Apr 2026 · 09:14", on: true },
            { t: "Reminder sent", s: "12 Jun 2026 · SMS + Email", on: true },
            { t: "Payment pending", s: "Due 30 Jun 2026", on: true, active: true },
            { t: "Receipt & DigiLocker push", s: "After successful payment", on: false },
          ].map((s, i, arr) => (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className={`grid h-7 w-7 place-items-center rounded-full ${s.on ? "bg-grad-hero text-white" : "border border-dashed border-border text-muted-foreground"}`}>
                  {s.on ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                </div>
                {i < arr.length - 1 && <div className="my-1 w-px flex-1 bg-border" />}
              </div>
              <div className={`flex-1 rounded-2xl border ${s.active ? "border-[var(--chennai-orange)] bg-[color-mix(in_oklab,var(--chennai-orange)_8%,transparent)]" : "border-border bg-card"} p-3`}>
                <p className="text-sm font-semibold">{s.t}</p>
                <p className="text-xs text-muted-foreground">{s.s}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-bold">Breakdown</h3>
        <div className="mt-3 rounded-2xl border border-border bg-card p-4 text-sm">
          {[
            ["General tax", "₹ 3,120"],
            ["Education cess", "₹ 540"],
            ["Library cess", "₹ 220"],
            ["Sewerage tax", "₹ 400"],
          ].map(([a,b]) => (
            <div key={a} className="flex items-center justify-between border-b border-dashed border-border py-2 last:border-0">
              <span className="text-muted-foreground">{a}</span><span className="font-semibold">{b}</span>
            </div>
          ))}
          <div className="mt-2 flex items-center justify-between border-t border-border pt-3">
            <span className="font-bold">Total</span><span className="text-base font-black">₹ 4,280</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Payments ---------- */

function PaymentsScreen() {
  const [tab, setTab] = useState<Tab>("payments");
  return (
    <div className="relative h-full">
      <div className="h-full overflow-y-auto pb-28 phone-scroll">
        <StatusBar />
        <div className="px-5 pt-3">
          <h1 className="text-2xl font-black tracking-tight">Wallet</h1>
          <p className="text-xs text-muted-foreground">UPI · Cards · Net Banking · Auto-Pay</p>

          <div className="mt-4 rounded-3xl bg-grad-ink p-5 text-white shadow-glow">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-wider text-white/60">One Chennai Wallet</p>
              <Sparkles className="h-4 w-4 text-[var(--chennai-orange)]" />
            </div>
            <p className="mt-3 text-3xl font-black">₹ 1,248.50</p>
            <p className="text-[11px] text-white/60">arjun@oktsx · linked HDFC ••4821</p>
            <div className="mt-5 grid grid-cols-4 gap-2 text-[10px]">
              {[
                {i: ArrowUpRight, l: "Send"},
                {i: ArrowDownLeft, l: "Receive"},
                {i: QrCode, l: "Scan"},
                {i: Plus, l: "Add"},
              ].map((x, i) => (
                <div key={i} className="flex flex-col items-center gap-1 rounded-xl bg-white/10 py-2 ring-1 ring-white/15">
                  <x.i className="h-4 w-4" /><span>{x.l}</span>
                </div>
              ))}
            </div>
          </div>

          <h3 className="mt-6 text-sm font-bold">Pending Bills</h3>
          <div className="mt-3 space-y-2.5">
            {[
              { i: Building2, l: "Property Tax · Apr–Sep", v: "₹ 4,280", t: "bg-grad-hero" },
              { i: Droplets, l: "Water Bill · May", v: "₹ 612", t: "bg-grad-teal" },
              { i: Zap, l: "EV Charge · Marina", v: "₹ 184", t: "bg-grad-orange" },
            ].map((b, i) => {
              const A = b.i;
              return (
                <div key={i} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
                  <div className={`grid h-11 w-11 place-items-center rounded-2xl ${b.t} text-white`}>
                    <A className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-semibold">{b.l}</p>
                    <p className="text-xs text-muted-foreground">Tap to view breakdown</p>
                  </div>
                  <p className="text-sm font-bold">{b.v}</p>
                </div>
              );
            })}
          </div>

          <h3 className="mt-6 text-sm font-bold">Pay using</h3>
          <div className="mt-3 grid grid-cols-4 gap-3 text-[10px]">
            {["UPI","GPay","PhonePe","Paytm","Cards","Netbank","BHIM","NFC"].map((p, i) => (
              <div key={i} className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-card py-3 font-semibold">
                <CircleDollarSign className="h-4 w-4 text-[var(--chennai-blue)]" />{p}
              </div>
            ))}
          </div>

          <h3 className="mt-6 text-sm font-bold">Recent transactions</h3>
          <div className="mt-3 space-y-2">
            {[
              { l: "Property Tax · GCC", v: "− ₹ 4,280", c: "text-rose-500", s: "18 Jun · UPI" },
              { l: "Refund · Water dept.", v: "+ ₹ 320", c: "text-emerald-500", s: "12 Jun · Wallet" },
              { l: "Marriage Hall booking", v: "− ₹ 6,500", c: "text-rose-500", s: "05 Jun · HDFC" },
            ].map((t, i) => (
              <div key={i} className="flex items-center justify-between rounded-2xl bg-muted/50 p-3">
                <div>
                  <p className="text-sm font-semibold">{t.l}</p>
                  <p className="text-xs text-muted-foreground">{t.s}</p>
                </div>
                <p className={`text-sm font-bold ${t.c}`}>{t.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}

/* ---------- Complaint ---------- */

function ComplaintScreen() {
  return (
    <div className="h-full overflow-y-auto pb-6 phone-scroll">
      <StatusBar />
      <div className="px-5 pt-3">
        <div className="flex items-center gap-3">
          <button className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card"><ChevronLeft className="h-4 w-4" /></button>
          <div>
            <h1 className="text-lg font-bold">Raise a Complaint</h1>
            <p className="text-xs text-muted-foreground">SLA tracked · Auto-assigned to ward officer</p>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold text-muted-foreground">CATEGORY</p>
          <div className="mt-2 grid grid-cols-4 gap-2 text-[10px]">
            {[
              { i: Trash2, l: "Garbage", on: true },
              { i: Lightbulb, l: "Street Light" },
              { i: Droplets, l: "Water" },
              { i: Car, l: "Road" },
            ].map((c, i) => (
              <div key={i} className={`flex flex-col items-center gap-1 rounded-2xl border p-3 font-semibold ${c.on ? "border-[var(--chennai-blue)] bg-[color-mix(in_oklab,var(--chennai-blue)_8%,transparent)] text-foreground" : "border-border bg-card text-muted-foreground"}`}>
                <c.i className="h-5 w-5" />{c.l}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-3xl border border-border bg-card p-4">
          <p className="text-xs font-semibold text-muted-foreground">PHOTO EVIDENCE</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            <div className="aspect-square rounded-2xl bg-grad-teal" />
            <div className="aspect-square rounded-2xl bg-grad-orange" />
            <button className="grid aspect-square place-items-center rounded-2xl border-2 border-dashed border-border text-muted-foreground">
              <Camera className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-xs font-semibold text-muted-foreground">LOCATION</p>
          <div className="mt-2 flex items-center gap-2 rounded-2xl bg-muted p-3 text-xs">
            <MapPin className="h-4 w-4 text-[var(--chennai-orange)]" />
            <span className="truncate">2nd Avenue, Anna Nagar W · Ward 124</span>
            <button className="ml-auto text-xs font-semibold text-[var(--chennai-blue)]">Change</button>
          </div>

          <p className="mt-4 text-xs font-semibold text-muted-foreground">DESCRIPTION</p>
          <textarea
            className="mt-2 h-20 w-full resize-none rounded-2xl border border-border bg-background p-3 text-sm outline-none"
            defaultValue="Garbage not collected for 3 days near corner shop. Strong odour, attracting strays."
          />
        </div>

        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-grad-hero py-4 font-semibold text-white shadow-soft">
          Submit Complaint <Send className="h-4 w-4" />
        </button>

        <h3 className="mt-6 text-sm font-bold">Active Complaints</h3>
        <div className="mt-3 space-y-3">
          {[
            { id: "CMP-48219", l: "Street light not working", s: "Resolved", c: "bg-emerald-500/15 text-emerald-600", t: "2nd Ave · 2d" },
            { id: "CMP-48342", l: "Pothole on Mount Rd", s: "In Progress", c: "bg-amber-500/15 text-amber-600", t: "Mount Rd · 6h" },
            { id: "CMP-48401", l: "Mosquito menace", s: "Assigned", c: "bg-sky-500/15 text-sky-600", t: "Block 4 · 1h" },
          ].map((c, i) => (
            <div key={i} className="rounded-2xl border border-border bg-card p-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-muted-foreground">#{c.id}</p>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${c.c}`}>{c.s}</span>
              </div>
              <p className="mt-1 text-sm font-semibold">{c.l}</p>
              <p className="text-xs text-muted-foreground">{c.t}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- AI Copilot ---------- */

function AIScreen() {
  return (
    <div className="flex h-full flex-col bg-grad-ink text-white">
      <StatusBar tone="light" />
      <div className="flex items-center justify-between px-5 pt-3">
        <button className="grid h-9 w-9 place-items-center rounded-full bg-white/10"><ChevronLeft className="h-4 w-4" /></button>
        <div className="text-center">
          <p className="text-sm font-bold">Chennai AI</p>
          <p className="text-[10px] text-white/60">Tamil · English · Online</p>
        </div>
        <button className="grid h-9 w-9 place-items-center rounded-full bg-white/10"><Volume2 className="h-4 w-4" /></button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5 text-sm phone-scroll">
        <Bubble side="ai">Vanakkam Arjun 👋 How can I help today?</Bubble>
        <Bubble side="me">என் property tax bill காட்டு</Bubble>
        <Bubble side="ai">
          உங்கள் சொத்து வரி ₹4,280 (Apr–Sep). Due 30 Jun.
          <div className="mt-2 rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
            <p className="text-xs text-white/70">Assessment PT/124/00482</p>
            <p className="mt-1 font-bold">12A, Anna Nagar · ₹ 4,280</p>
            <button className="mt-2 rounded-xl bg-grad-orange px-3 py-1.5 text-xs font-semibold">Pay in 1 tap</button>
          </div>
        </Bubble>
        <Bubble side="me">Where is the nearest health center?</Bubble>
        <Bubble side="ai">
          Anna Nagar UHC, 1.2 km — open till 8 PM. Want directions?
          <div className="mt-2 flex gap-2">
            <button className="rounded-xl bg-white/15 px-3 py-1.5 text-xs">Directions</button>
            <button className="rounded-xl bg-white/15 px-3 py-1.5 text-xs">Call</button>
          </div>
        </Bubble>
      </div>

      <div className="px-5 pb-5">
        <div className="mb-2 flex gap-2 overflow-x-auto pb-1 text-[11px]">
          {["Pay bills", "Track complaint", "Find scheme", "Hospital", "Ward officer"].map((q, i) => (
            <span key={i} className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1.5">{q}</span>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-white/10 p-2 ring-1 ring-white/15 backdrop-blur">
          <button className="grid h-9 w-9 place-items-center rounded-full bg-white/10"><Languages className="h-4 w-4" /></button>
          <input className="flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-white/60" placeholder="Ask me anything…" />
          <button className="grid h-9 w-9 place-items-center rounded-full bg-grad-orange"><Mic className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}

function Bubble({ side, children }: { side: "ai" | "me"; children: React.ReactNode }) {
  const me = side === "me";
  return (
    <div className={`flex ${me ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[78%] rounded-3xl px-4 py-2.5 text-sm leading-snug ${
          me ? "rounded-br-md bg-grad-hero text-white" : "rounded-bl-md bg-white/10 text-white ring-1 ring-white/10"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/* ---------- Digital ID ---------- */

function DigitalIdScreen() {
  return (
    <div className="h-full overflow-y-auto pb-6 phone-scroll">
      <StatusBar />
      <div className="px-5 pt-3">
        <h1 className="text-2xl font-black tracking-tight">Digital ID</h1>
        <p className="text-xs text-muted-foreground">DigiLocker verified · Government issued</p>

        <div className="mt-4 overflow-hidden rounded-3xl bg-grad-hero p-5 text-white shadow-glow">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/80">Citizen ID · Chennai</span>
            <BadgeCheck className="h-5 w-5" />
          </div>
          <div className="mt-5 flex items-end gap-4">
            <div className="grid h-20 w-20 place-items-center rounded-2xl bg-white/15 text-2xl font-black ring-1 ring-white/30">AK</div>
            <div>
              <p className="text-xl font-bold">Arjun Kumar</p>
              <p className="text-xs text-white/80">DOB · 14 Aug 1992 · Male</p>
              <p className="text-xs text-white/80">Ward 124 · Anna Nagar W</p>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
            <div>
              <p className="text-[10px] uppercase text-white/70">Citizen ID</p>
              <p className="font-mono text-sm font-bold tracking-wider">CHN · 1992 · 4821 · 0014</p>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-white text-[var(--chennai-blue)]"><QrCode className="h-7 w-7" /></div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-3 text-[10px]">
          {[
            { i: Users, l: "Family" },
            { i: Building2, l: "Property" },
            { i: Car, l: "Vehicles" },
            { i: HeartPulse, l: "Health" },
          ].map((x, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-card py-3 font-semibold">
              <x.i className="h-5 w-5 text-[var(--chennai-blue)]" />{x.l}
            </div>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-bold">Verified Documents</h3>
        <div className="mt-3 space-y-2.5">
          {[
            { l: "Property Tax Receipt 2025", s: "PDF · 184 KB · QR signed" },
            { l: "Birth Certificate", s: "Issued · Ripon Building" },
            { l: "Trade License · Renewed", s: "Valid till 31 Mar 2027" },
            { l: "Vaccination Certificate", s: "Cowin · Doses 2/2" },
          ].map((d, i) => (
            <div key={i} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-grad-teal text-white"><FileText className="h-4 w-4" /></div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{d.l}</p>
                <p className="truncate text-xs text-muted-foreground">{d.s}</p>
              </div>
              <BadgeCheck className="h-4 w-4 text-emerald-500" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Alerts ---------- */

function AlertsScreen() {
  const [tab, setTab] = useState<Tab>("alerts");
  return (
    <div className="relative h-full">
      <div className="h-full overflow-y-auto pb-28 phone-scroll">
        <StatusBar />
        <div className="px-5 pt-3">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-black tracking-tight">Notifications</h1>
            <button className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card"><Filter className="h-4 w-4" /></button>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-2 text-xs font-semibold">
            {["All", "Emergency", "Bills", "Complaints", "Schemes"].map((c, i) => (
              <span key={i} className={`shrink-0 rounded-full px-3 py-1.5 ${i===0 ? "bg-grad-hero text-white" : "border border-border bg-card text-muted-foreground"}`}>{c}</span>
            ))}
          </div>

          <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-muted-foreground">Priority</h3>
          <div className="mt-2 space-y-3">
            <AlertCard tone="bg-grad-orange" icon={AlertTriangle} title="Cyclone Fengal · Yellow alert" body="Wind 60 kmph expected · stay indoors 4–9 PM. Helpline 1077." />
            <AlertCard tone="bg-grad-hero" icon={Droplets} title="Water supply maintenance" body="Anna Nagar W · 26 Jun · 10 AM – 4 PM. Plan accordingly." />
          </div>

          <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-muted-foreground">Today</h3>
          <div className="mt-2 space-y-2.5">
            {[
              { i: CheckCircle2, l: "Complaint resolved", s: "Street light · Anna Nagar 2nd Ave", c: "text-emerald-500" },
              { i: Receipt, l: "Property tax due in 5 days", s: "₹ 4,280 · Pay to avoid penalty", c: "text-amber-500" },
              { i: Megaphone, l: "New scheme: Rooftop Solar 2026", s: "Subsidy up to ₹78,000", c: "text-[var(--chennai-blue)]" },
              { i: Bus, l: "MTC bus 23C delayed by 12 min", s: "Live tracking enabled", c: "text-rose-500" },
              { i: Trophy, l: "Citizen Score +12", s: "Crossed 800 · Gold tier", c: "text-[var(--chennai-orange)]" },
            ].map((n, i) => (
              <div key={i} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-muted"><n.i className={`h-4 w-4 ${n.c}`} /></div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{n.l}</p>
                  <p className="truncate text-xs text-muted-foreground">{n.s}</p>
                </div>
                <span className="text-[10px] text-muted-foreground">2h</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}

/* ---------- Profile ---------- */

function ProfileScreen() {
  const [tab, setTab] = useState<Tab>("profile");
  const [dark, setDark] = useState(true);
  return (
    <div className="relative h-full">
      <div className="h-full overflow-y-auto pb-28 phone-scroll">
        <div className="bg-grad-hero px-5 pb-10 pt-3 text-white">
          <StatusBar tone="light" />
          <div className="mt-4 flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-3xl bg-white/15 text-xl font-black ring-1 ring-white/30">AK</div>
            <div className="min-w-0">
              <p className="text-lg font-bold">Arjun Kumar</p>
              <p className="text-xs text-white/80">arjun.k@gmail.com · +91 98400 12345</p>
              <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold">
                <BadgeCheck className="h-3 w-3" /> Verified Citizen
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px]">
            <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
              <p className="text-lg font-black">842</p><p className="text-white/70">Score</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
              <p className="text-lg font-black">14</p><p className="text-white/70">Services</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
              <p className="text-lg font-black">6</p><p className="text-white/70">Active</p>
            </div>
          </div>
        </div>

        <div className="-mt-6 rounded-t-[1.75rem] bg-background px-5 pt-5">
          <div className="space-y-2">
            {[
              { i: User, l: "Edit Profile", s: "Name, address, photo" },
              { i: MapPin, l: "Address Book", s: "Home · Office · Other" },
              { i: FileText, l: "My Documents", s: "DigiLocker linked" },
              { i: Languages, l: "Language", s: "English · தமிழ்" },
              { i: Bell, l: "Notifications", s: "Push · SMS · WhatsApp" },
              { i: Lock, l: "Privacy & Security", s: "Biometric · MPIN · Devices" },
              { i: PhoneIcon, l: "Emergency Contacts", s: "108 · 100 · 101" },
            ].map((r, i) => (
              <div key={i} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-muted"><r.i className="h-4 w-4" /></div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{r.l}</p>
                  <p className="truncate text-xs text-muted-foreground">{r.s}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}

            <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-muted">{dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}</div>
              <div className="flex-1">
                <p className="text-sm font-semibold">Dark Mode</p>
                <p className="text-xs text-muted-foreground">Dynamic Material You theme</p>
              </div>
              <button onClick={() => setDark(!dark)} className={`relative h-6 w-11 rounded-full transition ${dark ? "bg-grad-hero" : "bg-muted"}`}>
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${dark ? "left-5" : "left-0.5"}`} />
              </button>
            </div>

            <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-destructive/30 bg-destructive/10 py-3 text-sm font-semibold text-destructive">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
          <p className="mt-5 text-center text-[10px] text-muted-foreground">One Chennai · v0.1 PoC · Made for Chennaiites with ❤️</p>
        </div>
      </div>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}

/* ---------- Map ---------- */

function MapScreen() {
  return (
    <div className="relative h-full">
      {/* faux map */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,oklch(0.85_0.06_200),transparent_60%),radial-gradient(circle_at_70%_70%,oklch(0.9_0.06_60),transparent_55%),linear-gradient(180deg,oklch(0.95_0.02_220),oklch(0.92_0.04_180))]" />
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage:
          "linear-gradient(0deg, transparent 24%, oklch(0.5 0.05 220 / 0.2) 25%, oklch(0.5 0.05 220 / 0.2) 26%, transparent 27%, transparent 74%, oklch(0.5 0.05 220 / 0.2) 75%, oklch(0.5 0.05 220 / 0.2) 76%, transparent 77%, transparent)," +
          "linear-gradient(90deg, transparent 24%, oklch(0.5 0.05 220 / 0.2) 25%, oklch(0.5 0.05 220 / 0.2) 26%, transparent 27%, transparent 74%, oklch(0.5 0.05 220 / 0.2) 75%, oklch(0.5 0.05 220 / 0.2) 76%, transparent 77%, transparent)",
        backgroundSize: "44px 44px",
      }} />

      <div className="relative z-10 flex h-full flex-col">
        <StatusBar />
        <div className="px-5 pt-3">
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-card/90 px-4 py-3 shadow-soft backdrop-blur">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input className="flex-1 bg-transparent text-sm outline-none" placeholder="Search nearby services" />
            <Mic className="h-4 w-4 text-[var(--chennai-blue)]" />
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 text-[11px] font-semibold">
            {[
              { i: Hospital, l: "Hospitals" },
              { i: Shield, l: "Police" },
              { i: ParkingSquare, l: "Parking" },
              { i: Bus, l: "Bus" },
              { i: BookOpen, l: "Library" },
              { i: Trees, l: "Parks" },
            ].map((c, i) => (
              <span key={i} className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 ${i===0 ? "bg-grad-hero text-white" : "border border-border bg-card/90 text-muted-foreground backdrop-blur"}`}>
                <c.i className="h-3.5 w-3.5" /> {c.l}
              </span>
            ))}
          </div>
        </div>

        {/* Pins */}
        <div className="relative flex-1">
          <Pin x="22%" y="30%" color="bg-rose-500" label="Apollo" />
          <Pin x="55%" y="20%" color="bg-[var(--chennai-blue)]" label="GH" />
          <Pin x="70%" y="55%" color="bg-emerald-500" label="UHC" />
          <Pin x="40%" y="65%" color="bg-[var(--chennai-orange)]" label="MIOT" />
          <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--chennai-blue)] ring-4 ring-[var(--chennai-blue)]/30" />
        </div>

        {/* Bottom sheet */}
        <div className="relative z-10 rounded-t-[1.75rem] border-t border-border bg-card/95 p-4 shadow-glow backdrop-blur-xl">
          <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-muted" />
          <p className="text-xs font-semibold text-muted-foreground">NEAREST · 1.2 KM</p>
          <div className="mt-1 flex items-start gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-grad-hero text-white"><Hospital className="h-5 w-5" /></div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">Anna Nagar Urban Health Centre</p>
              <p className="text-xs text-muted-foreground">Open till 8 PM · ★ 4.6 · 14 doctors</p>
              <div className="mt-2 flex gap-2">
                <button className="rounded-full bg-grad-hero px-3 py-1.5 text-xs font-semibold text-white">Directions</button>
                <button className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold">Call</button>
                <button className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold">Book</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Pin({ x, y, color, label }: { x: string; y: string; color: string; label: string }) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-full" style={{ left: x, top: y }}>
      <div className={`flex items-center gap-1 rounded-full ${color} px-2 py-1 text-[10px] font-bold text-white shadow-soft`}>
        <MapPin className="h-3 w-3" /> {label}
      </div>
      <div className={`mx-auto h-2 w-2 rotate-45 ${color}`} />
    </div>
  );
}

/* ---------- Design system + footer ---------- */

function DesignSystem() {
  return (
    <section className="mt-20 rounded-[2rem] border border-border bg-card p-8 shadow-soft">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--chennai-teal)]">Design System</span>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Chennai Design Language</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">Material 3 foundations, Chennai-inspired colour palette, soft shadows and glassmorphism where appropriate. WCAG AA compliant, Tamil + English first.</p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Palette</p>
          <div className="mt-3 space-y-2">
            {[
              { n: "Chennai Blue · Marina", c: "var(--chennai-blue)" },
              { n: "Bay Teal", c: "var(--chennai-teal)" },
              { n: "Sunrise Orange", c: "var(--chennai-orange)" },
              { n: "Temple Sand", c: "var(--chennai-sand)" },
            ].map((p) => (
              <div key={p.n} className="flex items-center gap-3 rounded-2xl border border-border p-2.5">
                <div className="h-10 w-10 rounded-xl shadow-soft" style={{ background: p.c }} />
                <div>
                  <p className="text-sm font-semibold">{p.n}</p>
                  <p className="text-[10px] font-mono text-muted-foreground">{p.c}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Gradients</p>
          <div className="mt-3 space-y-2">
            {[
              { n: "Hero · Marina to Bay", c: "bg-grad-hero" },
              { n: "Teal · Civic", c: "bg-grad-teal" },
              { n: "Orange · Action", c: "bg-grad-orange" },
              { n: "Ink · Premium", c: "bg-grad-ink" },
            ].map((g) => (
              <div key={g.n} className={`flex items-center justify-between rounded-2xl ${g.c} p-3 text-white shadow-soft`}>
                <span className="text-sm font-semibold">{g.n}</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Typography</p>
          <div className="mt-3 space-y-3 rounded-2xl border border-border p-4">
            <p className="text-3xl font-black tracking-tight">One Chennai</p>
            <p className="text-base font-semibold">Display / Headline / Title</p>
            <p className="text-sm text-muted-foreground">Body — System UI · 14/20 · WCAG AA contrast on all surfaces.</p>
            <p className="font-mono text-xs text-muted-foreground">Mono · 12 · receipts, IDs, codes</p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px] font-semibold">
            {[
              { i: Fingerprint, l: "Biometric" },
              { i: QrCode, l: "QR Verify" },
              { i: Languages, l: "Bilingual" },
              { i: Accessibility, l: "A11y AA" },
              { i: Lock, l: "E2E" },
              { i: Globe, l: "Offline" },
            ].map((c, i) => (
              <div key={i} className="flex flex-col items-center gap-1 rounded-xl border border-border bg-background py-2.5">
                <c.i className="h-4 w-4 text-[var(--chennai-blue)]" />{c.l}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-16 flex flex-col items-center gap-2 text-center text-xs text-muted-foreground">
      <p className="font-semibold text-foreground">One Chennai — One City. One App.</p>
      <p>A Proof of Concept for Greater Chennai Corporation · Smart City Mission · Designed for the Commissioner's review.</p>
    </footer>
  );
}
