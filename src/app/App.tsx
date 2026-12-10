import { useState, useEffect, useRef } from "react";

type Tab = "aptora" | "sgei" | "reel";

// ─── Reel slides ────────────────────────────────────────────────────────────
const reelSlides = [
  {
    id: 0,
    type: "brand",
    tag: null,
    headline: "APTORA IMS",
    sub: "Complete Institution Management Software",
    accent: "#2563EB",
  },
  {
    id: 1,
    type: "problem",
    tag: "The Challenge",
    headline: "Still Managing Manually?",
    sub: "Schools and colleges waste hours daily on paperwork, scattered records, and disconnected systems.",
    accent: "#DC2626",
  },
  {
    id: 2,
    type: "solution",
    tag: "The Solution",
    headline: "Meet APTORA IMS",
    sub: "A modern, all-in-one ERP platform built exclusively for educational institutions.",
    accent: "#06B6D4",
  },
  {
    id: 3,
    type: "feature",
    tag: "01 — Admissions",
    headline: "Smart Digital Admissions",
    sub: "From inquiry to enrollment — 100% online, fully paperless.",
    accent: "#8B5CF6",
  },
  {
    id: 4,
    type: "feature",
    tag: "02 — Records",
    headline: "Student Records & Grades",
    sub: "Centralized academic profiles, attendance tracking and progress history.",
    accent: "#10B981",
  },
  {
    id: 5,
    type: "feature",
    tag: "03 — Finance",
    headline: "Fee Collection & Billing",
    sub: "Automated invoicing, online payments and instant digital receipts.",
    accent: "#F59E0B",
  },
  {
    id: 6,
    type: "feature",
    tag: "04 — HR",
    headline: "Staff & HR Management",
    sub: "Payroll, leave management, and performance tracking — all integrated.",
    accent: "#EC4899",
  },
  {
    id: 7,
    type: "cta",
    tag: "Get Started Today",
    headline: "Transform Your Institution",
    sub: "Join 500+ institutions already on APTORA IMS. Book a free demo.",
    accent: "#2563EB",
  },
];

// ─── Feature icons for reel ──────────────────────────────────────────────────
const featureIcons: Record<string, string> = {
  "01 — Admissions": "📥",
  "02 — Records": "📋",
  "03 — Finance": "💳",
  "04 — HR": "👥",
};

// ─── Mock Dashboard (Aptora poster) ─────────────────────────────────────────
const chartBars = [55, 78, 42, 91, 67, 83, 72, 95];
const tableRows = [
  { name: "Ramesh Kumar", id: "S-001", grade: "A", fee: "Paid" },
  { name: "Priya Sharma", id: "S-002", grade: "B+", fee: "Pending" },
  { name: "Arjun Reddy", id: "S-003", grade: "A+", fee: "Paid" },
];

function MockDashboard() {
  return (
    <div
      className="w-full h-full bg-[#07101F] overflow-hidden text-white"
      style={{ fontSize: "9px" }}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1 px-2 py-1 bg-[#0F1B30] border-b border-white/10">
        <div className="w-2 h-2 rounded-full bg-red-400/80" />
        <div className="w-2 h-2 rounded-full bg-yellow-400/80" />
        <div className="w-2 h-2 rounded-full bg-green-400/80" />
        <div className="flex-1 mx-2 bg-[#07101F] rounded text-[7px] text-white/30 px-1.5 py-0.5">
          app.aptora.in/dashboard
        </div>
      </div>

      {/* Layout */}
      <div className="flex" style={{ height: "calc(100% - 20px)" }}>
        {/* Sidebar */}
        <div className="w-9 bg-[#050D1A] border-r border-white/5 flex flex-col items-center pt-2 gap-1.5">
          {["⊞", "👥", "📋", "💳", "📊", "⚙️"].map((icon, i) => (
            <div
              key={i}
              className={`w-6 h-5 rounded flex items-center justify-center ${
                i === 0 ? "bg-blue-600 text-white" : "text-white/25"
              }`}
              style={{ fontSize: "9px" }}
            >
              {icon}
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-2 overflow-hidden flex flex-col gap-1.5">
          <div className="text-white/30" style={{ fontSize: "7px" }}>
            Dashboard — Academic Year 2024–25
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-4 gap-1">
            {[
              { label: "Students", value: "2,847", c: "border-blue-500/40 bg-blue-500/10" },
              { label: "Staff", value: "186", c: "border-green-500/40 bg-green-500/10" },
              { label: "Collected", value: "₹47.2L", c: "border-purple-500/40 bg-purple-500/10" },
              { label: "Pending", value: "₹3.8L", c: "border-orange-500/40 bg-orange-500/10" },
            ].map((s) => (
              <div key={s.label} className={`border rounded p-1 ${s.c}`}>
                <div className="text-white/40" style={{ fontSize: "6px" }}>{s.label}</div>
                <div className="text-white font-bold" style={{ fontSize: "9px" }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="bg-white/[0.04] rounded border border-white/5 p-1.5 flex-shrink-0">
            <div className="text-white/30 mb-1" style={{ fontSize: "6px" }}>Monthly Admissions</div>
            <div className="flex items-end gap-0.5" style={{ height: "28px" }}>
              {chartBars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i === 3 || i === 7 ? "#3B82F6" : "#1D3A6B",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="bg-white/[0.04] rounded border border-white/5 overflow-hidden flex-shrink-0">
            <div
              className="grid text-white/30 uppercase tracking-wide px-1.5 py-0.5 border-b border-white/5"
              style={{ fontSize: "6px", gridTemplateColumns: "2fr 1.5fr 0.7fr 1fr" }}
            >
              <span>Name</span><span>ID</span><span>Grade</span><span>Fee</span>
            </div>
            {tableRows.map((row, i) => (
              <div
                key={i}
                className="grid px-1.5 py-0.5 border-b border-white/5 last:border-0"
                style={{ fontSize: "7px", gridTemplateColumns: "2fr 1.5fr 0.7fr 1fr" }}
              >
                <span className="text-white/80 truncate">{row.name}</span>
                <span className="text-white/35">{row.id}</span>
                <span className="text-green-400">{row.grade}</span>
                <span className={row.fee === "Paid" ? "text-green-400" : "text-orange-400"}>{row.fee}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Task 1: Aptora Poster ───────────────────────────────────────────────────
function AptoraPost() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl shadow-[0_32px_80px_rgba(0,0,0,0.6)]"
      style={{
        maxWidth: "580px",
        aspectRatio: "1 / 1",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        margin: "0 auto",
      }}
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#060E1C]" />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,149,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,149,255,1) 1px, transparent 1px)",
          backgroundSize: "5.5% 5.5%",
        }}
      />
      <div className="absolute top-[-5%] right-[-5%] w-[55%] h-[55%] rounded-full bg-blue-600/20 blur-[90px]" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[45%] h-[45%] rounded-full bg-cyan-400/10 blur-[70px]" />
      <div className="absolute top-[35%] left-[35%] w-[35%] h-[35%] rounded-full bg-indigo-500/10 blur-[60px]" />

      {/* Content */}
      <div className="relative h-full flex flex-col p-[5.5%]">

        {/* Header */}
        <div className="flex items-center justify-between mb-[3.5%]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-blue-400 to-blue-700 rounded-lg flex items-center justify-center text-white font-black text-sm shadow-lg shadow-blue-700/40">
              A
            </div>
            <div>
              <div className="text-white font-extrabold text-sm tracking-widest leading-none">APTORA</div>
              <div className="text-blue-400 tracking-[0.35em] uppercase leading-none" style={{ fontSize: "7px" }}>IMS</div>
            </div>
          </div>
          <div className="border border-blue-500/35 text-blue-300/80 rounded-full px-3 py-1 bg-blue-500/8 backdrop-blur-sm" style={{ fontSize: "9px" }}>
            Institution Management Software
          </div>
        </div>

        {/* Headline */}
        <div className="mb-[3%]">
          <div className="text-blue-400 font-semibold tracking-[0.25em] uppercase mb-1.5" style={{ fontSize: "9px" }}>
            Introducing
          </div>
          <h1
            className="text-white font-extrabold leading-[1.12] mb-2"
            style={{ fontSize: "clamp(22px, 3.8vw, 34px)" }}
          >
            Manage Your Institution
            <br />
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg, #60A5FA, #22D3EE)" }}
            >
              Smarter &amp; Faster
            </span>
          </h1>
          <p className="text-white/55 leading-relaxed" style={{ fontSize: "clamp(10px, 1.4vw, 12px)", maxWidth: "85%" }}>
            The complete ERP platform for schools, colleges &amp; educational institutions — from admissions to daily operations.
          </p>
        </div>

        {/* Dashboard mockup */}
        <div
          className="rounded-xl overflow-hidden border border-white/10 shadow-2xl flex-1"
          style={{ minHeight: 0 }}
        >
          <MockDashboard />
        </div>

        {/* Feature badges */}
        <div className="grid grid-cols-3 gap-1.5 mt-[3%]">
          {[
            ["📥", "Admissions"],
            ["📋", "Student Records"],
            ["💳", "Fee Collection"],
            ["👥", "Staff Management"],
            ["📊", "Reports & Analytics"],
            ["⚙️", "Operations"],
          ].map(([icon, label]) => (
            <div
              key={label}
              className="flex items-center gap-1.5 bg-white/[0.05] rounded-lg border border-white/[0.07] px-2 py-1.5"
            >
              <span style={{ fontSize: "10px" }}>{icon}</span>
              <span className="text-white/65 font-medium leading-tight" style={{ fontSize: "8.5px" }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div
          className="flex items-center justify-between rounded-xl px-4 py-3 mt-[3%]"
          style={{ background: "linear-gradient(135deg, #1D4ED8, #1E40AF)" }}
        >
          <div>
            <div className="text-white font-bold" style={{ fontSize: "clamp(11px, 1.6vw, 13px)" }}>
              Schedule a Free Demo
            </div>
            <div className="text-blue-200/70" style={{ fontSize: "9px" }}>
              aptora.in &nbsp;•&nbsp; +91 98765 43210
            </div>
          </div>
          <div className="bg-white text-blue-700 font-bold rounded-lg px-3 py-1.5" style={{ fontSize: "10px" }}>
            Get Started →
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Task 2: Sri Gowthami Poster ────────────────────────────────────────────
function SGEIPost() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl shadow-[0_32px_80px_rgba(0,0,0,0.6)]"
      style={{
        maxWidth: "480px",
        aspectRatio: "1080 / 1350",
        fontFamily: "'Playfair Display', serif",
        margin: "0 auto",
      }}
    >
      {/* Background */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, #3D0A1C 0%, #1A0814 50%, #0D0A1A 100%)" }} />
      <div className="absolute top-[5%] left-[50%] -translate-x-1/2 w-[80%] h-[25%] rounded-full bg-amber-500/15 blur-[70px]" />
      <div className="absolute bottom-[5%] right-[-10%] w-[55%] h-[40%] rounded-full bg-rose-900/25 blur-[80px]" />
      <div className="absolute top-[40%] left-[-5%] w-[40%] h-[30%] rounded-full bg-amber-700/10 blur-[60px]" />

      {/* Decorative border */}
      <div className="absolute inset-[2.5%] rounded-xl border border-amber-500/25" />
      <div className="absolute inset-[3.5%] rounded-xl border border-amber-500/10" />

      {/* Corner ornaments */}
      {[
        "top-[2.5%] left-[2.5%]",
        "top-[2.5%] right-[2.5%] scale-x-[-1]",
        "bottom-[2.5%] left-[2.5%] scale-y-[-1]",
        "bottom-[2.5%] right-[2.5%] [transform:scale(-1)]",
      ].map((pos, i) => (
        <div
          key={i}
          className={`absolute ${pos} w-7 h-7 border-l-[2px] border-t-[2px] border-amber-400/55 rounded-tl`}
        />
      ))}

      {/* Content */}
      <div className="relative h-full flex flex-col items-center px-[8%] py-[6%]">

        {/* Emblem */}
        <div className="flex flex-col items-center mb-[2.5%]">
          <div
            className="rounded-full flex items-center justify-center mb-2 shadow-lg"
            style={{
              width: "clamp(52px, 10vw, 68px)",
              height: "clamp(52px, 10vw, 68px)",
              background: "linear-gradient(135deg, #D97706, #92400E)",
              boxShadow: "0 0 32px rgba(217,119,6,0.35)",
            }}
          >
            <span style={{ fontSize: "clamp(22px, 4vw, 30px)" }}>🎓</span>
          </div>
          <div className="text-amber-400 font-bold tracking-[0.22em] uppercase leading-none" style={{ fontSize: "clamp(9px, 1.5vw, 11px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Sri Gowthami
          </div>
          <div className="text-amber-200/50 tracking-[0.15em] uppercase leading-none mt-0.5" style={{ fontSize: "clamp(7px, 1.1vw, 9px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Educational Institutions
          </div>
        </div>

        {/* Gold divider */}
        <div className="flex items-center gap-2 w-full mb-[3%]">
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(217,119,6,0.55), transparent)" }} />
          <div className="w-1.5 h-1.5 rotate-45 bg-amber-500" />
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, rgba(217,119,6,0.55), transparent)" }} />
        </div>

        {/* Telugu headline */}
        <div className="text-center mb-[2%]">
          <div
            className="text-amber-300 font-semibold leading-tight mb-1"
            style={{ fontSize: "clamp(14px, 2.8vw, 20px)", fontFamily: "'Noto Sans Telugu', sans-serif" }}
          >
            ప్రవేశాలు ప్రారంభమయ్యాయి
          </div>
          <div
            className="text-white font-extrabold leading-tight"
            style={{ fontSize: "clamp(22px, 4.5vw, 34px)" }}
          >
            Admissions Open
          </div>
          <div
            className="font-bold mt-0.5"
            style={{
              fontSize: "clamp(18px, 3.5vw, 26px)",
              background: "linear-gradient(90deg, #F59E0B, #D97706)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            2024–25
          </div>
        </div>

        {/* Telugu sub text */}
        <div
          className="text-center text-amber-200/45 leading-relaxed mb-[3%] px-[5%]"
          style={{ fontSize: "clamp(9px, 1.6vw, 11px)", fontFamily: "'Noto Sans Telugu', sans-serif" }}
        >
          విద్యార్థుల ఉజ్వల భవిష్యత్తు కోసం — శ్రేష్ఠమైన విద్య, క్రమశిక్షణ మరియు సమగ్ర అభివృద్ధి
        </div>

        {/* Courses */}
        <div className="w-full bg-white/[0.04] rounded-xl border border-amber-500/18 p-3 mb-[3%]">
          <div
            className="text-amber-400 font-bold tracking-[0.18em] uppercase text-center mb-2"
            style={{ fontSize: "clamp(7px, 1.2vw, 9px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Courses Available / అందుబాటులో ఉన్న కోర్సులు
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              ["Nursery to 10th Grade", "నర్సరీ నుండి 10వ తరగతి"],
              ["Intermediate (MPC)", "ఇంటర్మీడియట్ (MPC)"],
              ["Intermediate (BiPC)", "ఇంటర్మీడియట్ (BiPC)"],
              ["Degree Programs", "డిగ్రీ ప్రోగ్రామ్స్"],
            ].map(([en, te]) => (
              <div key={en} className="flex items-start gap-1.5 bg-white/[0.04] rounded-lg p-2 border border-amber-500/10">
                <div className="w-1 h-1 mt-[3px] rounded-full bg-amber-400 flex-shrink-0" />
                <div>
                  <div className="text-white font-semibold leading-tight" style={{ fontSize: "clamp(7.5px, 1.3vw, 9.5px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {en}
                  </div>
                  <div
                    className="text-amber-300/55 leading-tight mt-0.5"
                    style={{ fontSize: "clamp(7px, 1.1vw, 8.5px)", fontFamily: "'Noto Sans Telugu', sans-serif" }}
                  >
                    {te}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key pillars */}
        <div className="grid grid-cols-3 gap-1.5 w-full mb-[3%]">
          {[
            ["🏆", "Academic\nExcellence", "విద్యా శ్రేష్ఠత"],
            ["📐", "Discipline\n& Values", "క్రమశిక్షణ"],
            ["🚀", "Career\nGuidance", "కెరీర్ మార్గనిర్దేశం"],
          ].map(([icon, en, te]) => (
            <div key={en} className="text-center bg-white/[0.04] rounded-xl p-2 border border-amber-500/12">
              <div className="mb-0.5" style={{ fontSize: "clamp(16px, 2.5vw, 20px)" }}>{icon}</div>
              <div
                className="text-white font-semibold leading-tight whitespace-pre-line"
                style={{ fontSize: "clamp(7px, 1.1vw, 8.5px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {en}
              </div>
              <div
                className="text-amber-400/50 leading-tight mt-0.5"
                style={{ fontSize: "clamp(6.5px, 1vw, 8px)", fontFamily: "'Noto Sans Telugu', sans-serif" }}
              >
                {te}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="w-full mt-auto rounded-xl p-3 flex items-center justify-between"
          style={{ background: "linear-gradient(135deg, #92400E, #B45309)" }}
        >
          <div>
            <div className="text-white font-bold leading-tight" style={{ fontSize: "clamp(10px, 1.7vw, 12px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Enroll Now / ఇప్పుడే చేరండి
            </div>
            <div className="text-amber-100/70 mt-0.5" style={{ fontSize: "clamp(8px, 1.2vw, 9.5px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              📞 +91 98765 43210 &nbsp;|&nbsp; 📍 Andhra Pradesh
            </div>
          </div>
          <div
            className="bg-white text-amber-800 font-bold rounded-lg px-3 py-1.5 flex-shrink-0"
            style={{ fontSize: "clamp(8.5px, 1.3vw, 10px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Apply Now →
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Task 3: Aptora Reel ─────────────────────────────────────────────────────
const SLIDE_DURATION = 3800;

function ReelSlideView({ slide, isActive }: { slide: (typeof reelSlides)[0]; isActive: boolean }) {
  const slideBg: Record<string, string> = {
    brand: "linear-gradient(160deg, #060E1C 0%, #0A1A36 100%)",
    problem: "linear-gradient(160deg, #0D0508 0%, #1A060A 100%)",
    solution: "linear-gradient(160deg, #020C18 0%, #062236 100%)",
    feature: "linear-gradient(160deg, #070712 0%, #0F0F20 100%)",
    cta: "linear-gradient(160deg, #06101E 0%, #0D1E40 100%)",
  };

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{
        background: slideBg[slide.type] || slideBg.feature,
        opacity: isActive ? 1 : 0,
        transform: isActive ? "translateX(0)" : "translateX(30px)",
        transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        pointerEvents: isActive ? "auto" : "none",
      }}
    >
      {/* Glow sphere */}
      <div
        className="absolute rounded-full blur-[80px] opacity-30"
        style={{
          width: "70%",
          height: "40%",
          top: slide.type === "brand" ? "10%" : "0%",
          left: "15%",
          background: slide.accent,
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(200,220,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(200,220,255,0.6) 1px, transparent 1px)",
          backgroundSize: "12% 12%",
        }}
      />

      {/* APTORA wordmark top */}
      <div className="relative flex items-center gap-1.5 px-5 pt-5 pb-0">
        <div
          className="w-5 h-5 rounded flex items-center justify-center text-white font-black"
          style={{ background: slide.accent, fontSize: "9px" }}
        >
          A
        </div>
        <span className="text-white/60 font-bold tracking-widest" style={{ fontSize: "9px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          APTORA IMS
        </span>
      </div>

      {/* Main content */}
      <div className="relative flex-1 flex flex-col justify-center px-5">

        {slide.type === "brand" && (
          <div className="text-center">
            {/* Animated ring */}
            <div className="relative flex items-center justify-center mb-6">
              <div
                className="absolute w-28 h-28 rounded-full border-2 opacity-20 animate-ping"
                style={{ borderColor: slide.accent, animationDuration: "2.5s" }}
              />
              <div
                className="absolute w-20 h-20 rounded-full border opacity-30"
                style={{ borderColor: slide.accent }}
              />
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-2xl"
                style={{ background: `linear-gradient(135deg, ${slide.accent}, #1D4ED8)` }}
              >
                A
              </div>
            </div>
            <div
              className="text-white font-extrabold tracking-widest mb-2"
              style={{ fontSize: "clamp(26px, 6vw, 36px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              APTORA IMS
            </div>
            <div className="text-white/50" style={{ fontSize: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Complete Institution Management Software
            </div>
          </div>
        )}

        {slide.type === "problem" && (
          <div>
            <div
              className="font-bold tracking-widest uppercase mb-4 px-2 py-1 rounded-full inline-block"
              style={{ fontSize: "9px", color: slide.accent, background: `${slide.accent}20`, fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {slide.tag}
            </div>
            <div
              className="text-white font-extrabold leading-tight mb-3"
              style={{ fontSize: "clamp(24px, 5.5vw, 32px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {slide.headline}
            </div>
            <div className="text-white/50 leading-relaxed mb-6" style={{ fontSize: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {slide.sub}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {["Paperwork overload", "Scattered records", "Manual fee tracking", "No unified data"].map((pain) => (
                <div key={pain} className="flex items-center gap-2 bg-red-500/10 rounded-lg px-2.5 py-2 border border-red-500/20">
                  <span className="text-red-400" style={{ fontSize: "10px" }}>✗</span>
                  <span className="text-white/65" style={{ fontSize: "9px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{pain}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {slide.type === "solution" && (
          <div className="text-center">
            <div
              className="font-bold tracking-widest uppercase mb-4 px-2 py-1 rounded-full inline-block"
              style={{ fontSize: "9px", color: slide.accent, background: `${slide.accent}20`, fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {slide.tag}
            </div>
            <div
              className="text-white font-extrabold leading-tight mb-3"
              style={{ fontSize: "clamp(24px, 5.5vw, 32px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {slide.headline}
            </div>
            <div className="text-white/50 leading-relaxed mb-6" style={{ fontSize: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {slide.sub}
            </div>
            {/* Solution checkmarks */}
            <div className="space-y-2">
              {["One unified platform", "Real-time dashboards", "Cloud-based & secure", "Built for Indian institutions"].map((sol) => (
                <div key={sol} className="flex items-center gap-2 bg-cyan-500/8 rounded-lg px-3 py-2 border border-cyan-500/20">
                  <span className="text-cyan-400" style={{ fontSize: "10px" }}>✓</span>
                  <span className="text-white/70" style={{ fontSize: "10px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{sol}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {slide.type === "feature" && (
          <div>
            <div
              className="font-bold tracking-widest uppercase mb-4 px-2 py-1 rounded-full inline-block"
              style={{ fontSize: "9px", color: slide.accent, background: `${slide.accent}20`, fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {slide.tag}
            </div>
            <div className="text-4xl mb-3">{featureIcons[slide.tag!] || "⚡"}</div>
            <div
              className="text-white font-extrabold leading-tight mb-3"
              style={{ fontSize: "clamp(22px, 5vw, 28px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {slide.headline}
            </div>
            <div className="text-white/50 leading-relaxed mb-5" style={{ fontSize: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {slide.sub}
            </div>
            {/* Feature mini mockup */}
            <div className="bg-white/[0.06] rounded-xl border border-white/10 p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <div className="w-2 h-2 rounded-full bg-red-400/60" />
                <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                <div className="w-2 h-2 rounded-full bg-green-400/60" />
                <div className="flex-1 ml-1 bg-white/5 rounded h-2.5" />
              </div>
              <div className="space-y-1.5">
                {[100, 70, 85, 55].map((w, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-sm flex-shrink-0" style={{ background: slide.accent, opacity: 0.6 }} />
                    <div className="h-1.5 rounded-full bg-white/10" style={{ width: `${w}%` }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {slide.type === "cta" && (
          <div className="text-center">
            <div
              className="font-bold tracking-widest uppercase mb-4 px-2 py-1 rounded-full inline-block"
              style={{ fontSize: "9px", color: slide.accent, background: `${slide.accent}20`, fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {slide.tag}
            </div>
            <div
              className="text-white font-extrabold leading-tight mb-3"
              style={{ fontSize: "clamp(22px, 5vw, 28px)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {slide.headline}
            </div>
            <div className="text-white/50 leading-relaxed mb-6" style={{ fontSize: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {slide.sub}
            </div>
            {/* QR placeholder */}
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-white rounded-xl p-2">
                <div className="w-full h-full grid grid-cols-4 gap-0.5">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div
                      key={i}
                      className="rounded-[1px]"
                      style={{ background: [0, 1, 4, 5, 2, 8, 11, 14, 15, 10, 7, 13].includes(i) ? "#000" : "#fff" }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div
              className="font-bold text-white/70 mb-1"
              style={{ fontSize: "11px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              aptora.in
            </div>
            <div
              className="inline-block text-white font-bold rounded-xl px-6 py-2.5 shadow-lg"
              style={{ background: slide.accent, fontSize: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Book Free Demo →
            </div>
          </div>
        )}
      </div>

      {/* Bottom bar */}
      <div className="relative px-5 pb-5">
        <div className="text-white/25 text-center mb-2" style={{ fontSize: "8px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          aptora.in &nbsp;|&nbsp; +91 98765 43210
        </div>
      </div>
    </div>
  );
}

function AptoraReel() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = (idx: number) => setCurrent(idx);

  const resetTimer = (nextFn: () => void) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    nextFn();
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % reelSlides.length);
    }, SLIDE_DURATION);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % reelSlides.length);
    }, SLIDE_DURATION);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="flex flex-col items-center" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Phone frame */}
      <div
        className="relative overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.7)]"
        style={{
          width: "clamp(280px, 32vw, 360px)",
          aspectRatio: "9 / 16",
          borderRadius: "2.5rem",
          border: "2px solid rgba(255,255,255,0.12)",
          background: "#060E1C",
        }}
      >
        {/* Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-black rounded-full z-20" />

        {/* Slides */}
        <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: "2.4rem" }}>
          {reelSlides.map((slide, i) => (
            <ReelSlideView key={slide.id} slide={slide} isActive={i === current} />
          ))}
        </div>

        {/* Progress dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {reelSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => resetTimer(() => go(i))}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? "20px" : "6px",
                height: "6px",
                background: i === current ? reelSlides[current].accent : "rgba(255,255,255,0.25)",
              }}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/10 z-10">
          <div
            key={current}
            className="h-full"
            style={{
              background: reelSlides[current].accent,
              animation: `slideProgress ${SLIDE_DURATION}ms linear`,
            }}
          />
        </div>
      </div>

      {/* Slide nav */}
      <div className="flex items-center gap-2 mt-5">
        <button
          onClick={() => resetTimer(() => go((current - 1 + reelSlides.length) % reelSlides.length))}
          className="text-white/40 hover:text-white/80 transition-colors text-sm px-2 py-1"
        >
          ← Prev
        </button>
        <span className="text-white/30 text-xs">
          {current + 1} / {reelSlides.length}
        </span>
        <button
          onClick={() => resetTimer(() => go((current + 1) % reelSlides.length))}
          className="text-white/40 hover:text-white/80 transition-colors text-sm px-2 py-1"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────
const tabs: { id: Tab; label: string; sub: string }[] = [
  { id: "aptora", label: "Task 1", sub: "Aptora Poster (EN)" },
  { id: "sgei", label: "Task 2", sub: "SGEI Poster (TE+EN)" },
  { id: "reel", label: "Task 3", sub: "Aptora Reel" },
];

export default function App() {
  const [tab, setTab] = useState<Tab>("aptora");

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @keyframes slideProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>

      {/* Header */}
      <header className="border-b border-white/[0.08] px-6 py-4 flex items-center justify-between sticky top-0 z-50 bg-background/80 backdrop-blur-md">
        <div>
          <div className="text-white font-bold tracking-tight" style={{ fontSize: "15px" }}>
            Graphic Design Assessment
          </div>
          <div className="text-white/35 mt-0.5" style={{ fontSize: "11px" }}>
            Aptora Software Technologies (OPC) Pvt. Ltd.
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-white/[0.05] rounded-xl p-1 border border-white/[0.08]">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="px-4 py-2 rounded-lg transition-all duration-200 text-left"
              style={{
                background: tab === t.id ? "rgba(37,99,235,0.9)" : "transparent",
              }}
            >
              <div
                className="font-bold leading-none"
                style={{ fontSize: "11px", color: tab === t.id ? "#fff" : "rgba(255,255,255,0.4)" }}
              >
                {t.label}
              </div>
              <div
                className="leading-none mt-0.5 whitespace-nowrap"
                style={{ fontSize: "9px", color: tab === t.id ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.25)" }}
              >
                {t.sub}
              </div>
            </button>
          ))}
        </div>
      </header>

      {/* Canvas */}
      <main className="flex items-start justify-center p-8 md:p-12 min-h-[calc(100vh-72px)]">
        {tab === "aptora" && (
          <div className="w-full max-w-2xl flex flex-col gap-4">
            <div className="text-white/25 text-xs uppercase tracking-widest font-medium text-center">
              Task 1 — Aptora IMS Social Media Poster · 1080 × 1080 px · English
            </div>
            <AptoraPost />
          </div>
        )}
        {tab === "sgei" && (
          <div className="w-full max-w-xl flex flex-col gap-4">
            <div className="text-white/25 text-xs uppercase tracking-widest font-medium text-center">
              Task 2 — Sri Gowthami Admissions Poster · 1080 × 1350 px · Telugu + English
            </div>
            <SGEIPost />
          </div>
        )}
        {tab === "reel" && (
          <div className="w-full flex flex-col items-center gap-4">
            <div className="text-white/25 text-xs uppercase tracking-widest font-medium">
              Task 3 — Aptora Instagram Reel · 1080 × 1920 px · 30–50 seconds
            </div>
            <AptoraReel />
          </div>
        )}
      </main>
    </div>
  );
}
