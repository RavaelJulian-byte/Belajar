"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { MATA_KULIAH } from "../data/allCourses";
import { createOptionOrders, remapOptionReferences } from "../data/quizOptions";
import { UAP_SOAL, evaluateUapSubmission } from "../data/uapSoal";

const COURSE_CODE_MAP = {
  pemdas: "PEMDAS",
  aok: "ADK",
  kalkulus: "KAL",
  pkk: "PPK",
  rpl: "RPL",
  statprob: "STAT",
  agama: "TMA"
};

const COURSE_MODULE_COUNT = {
  pemdas: "11 modul · 191 soal",
  aok: "14 modul · 149 soal",
  kalkulus: "10 modul · 200 soal",
  pkk: "5 modul · 100 soal",
  rpl: "2 modul · 55 soal",
  statprob: "6 modul · 120 soal",
  agama: "4 modul · 80 soal"
};

export default function Home() {
  // Views: 'home' | 'mode_select' | 'diktat' | 'quiz' | 'summary'
  const [currentView, setCurrentView] = useState("home");
  const [activeCourseId, setActiveCourseId] = useState("statprob");
  const [activeModuleKey, setActiveModuleKey] = useState("ukuran_pemusatan");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [optionOrders, setOptionOrders] = useState(() => new Map());
  const [activeUapId, setActiveUapId] = useState("uap_easy_1");
  const [uapCode, setUapCode] = useState("");
  const [uapUploadedName, setUapUploadedName] = useState("");
  const [uapEvalResult, setUapEvalResult] = useState(null);
  const [uapShowSolution, setUapShowSolution] = useState(false);
  const [uapCopied, setUapCopied] = useState(false);

  // GSAP animation refs
  const viewContainerRef = useRef(null);
  const questionCardRef = useRef(null);
  const explanationRef = useRef(null);
  const donutCircleRef = useRef(null);
  const counterRef = useRef(null);

  // Active course resolution
  const currentCourse = MATA_KULIAH.find(c => c.id === activeCourseId) || MATA_KULIAH[5] || MATA_KULIAH[0];
  const activeCode = COURSE_CODE_MAP[currentCourse.id] || currentCourse.id.toUpperCase();

  // Active module questions
  const currentModuleQuestions = currentCourse.bankSoal[activeModuleKey] || Object.values(currentCourse.bankSoal)[0] || [];
  const totalQuestions = currentModuleQuestions.length || 1;
  const currentQ = currentModuleQuestions[currentIndex] || currentModuleQuestions[0];
  const currentOptionOrder = optionOrders.get(currentQ) || currentQ?.options.map((_, index) => index) || [];

  // Active module title
  const activeModuleTitle = currentCourse.moduleNames[activeModuleKey] || "Ukuran Pemusatan Data";

  // Calculations for active module
  const answeredInModule = currentModuleQuestions.filter(q => userAnswers[q.id] !== undefined).length;
  const correctInModule = currentModuleQuestions.filter(q => userAnswers[q.id] === q.correct).length;
  const wrongInModule = answeredInModule - correctInModule;
  const moduleAccuracy = answeredInModule > 0 ? Math.round((correctInModule / answeredInModule) * 100) : 0;
  const wrongIndices = currentModuleQuestions
    .map((q, idx) => (userAnswers[q.id] !== undefined && userAnswers[q.id] !== q.correct ? idx + 1 : null))
    .filter(Boolean);

  // Reset scroll position to top when changing view or question
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [view, currentQuestionIndex]);

  // LocalStorage state restore
  useEffect(() => {
    setOptionOrders(new Map(MATA_KULIAH.flatMap(course =>
      Object.values(course.bankSoal).flatMap(questions => createOptionOrders(questions))
    )));

    try {
      // Bersihkan seluruh legacy keys dari memori browser
      ["bank_soal_filkom_v3", "bank_soal_filkom_v2", "bank_soal_filkom_v1", "belajar_pemdas_answers"].forEach(k => {
        try { localStorage.removeItem(k); } catch (e) {}
      });

      const saved = localStorage.getItem("bank_soal_kuliah_v3");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.userAnswers) setUserAnswers(parsed.userAnswers);
        if (parsed.activeCourseId && MATA_KULIAH.some(c => c.id === parsed.activeCourseId)) {
          setActiveCourseId(parsed.activeCourseId);
        }
        if (parsed.activeModuleKey) setActiveModuleKey(parsed.activeModuleKey);
        if (typeof parsed.currentIndex === "number") setCurrentIndex(parsed.currentIndex);
        if (parsed.currentView) setCurrentView(parsed.currentView);
      }
    } catch (e) {
      console.warn("Storage error", e);
    }
  }, []);

  const activeUap = UAP_SOAL.find(p => p.id === activeUapId) || UAP_SOAL[0];

  useEffect(() => {
    try {
      setUapCode(localStorage.getItem("uap_draft_" + activeUapId) || "");
    } catch (e) {
      setUapCode("");
    }
    setUapEvalResult(null);
    setUapShowSolution(false);
    setUapUploadedName("");
  }, [activeUapId]);

  const handleUapFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUapUploadedName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = String(ev.target?.result || "");
      setUapCode(text);
      try { localStorage.setItem("uap_draft_" + activeUapId, text); } catch (err) {}
      setUapEvalResult(evaluateUapSubmission(activeUap, text));
    };
    reader.readAsText(file);
  };

  const saveAppState = (answers, cId, mKey, idx, view) => {
    try {
      localStorage.setItem("bank_soal_kuliah_v3", JSON.stringify({
        userAnswers: answers,
        activeCourseId: cId,
        activeModuleKey: mKey,
        currentIndex: idx,
        currentView: view
      }));
    } catch (e) {}
  };

  // GSAP View Transition Animation
  useEffect(() => {
    if (viewContainerRef.current) {
      gsap.fromTo(
        viewContainerRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
      );
    }
  }, [currentView]);

  // GSAP Question Transition Animation
  useEffect(() => {
    if (currentView === "quiz" && questionCardRef.current) {
      gsap.fromTo(
        questionCardRef.current,
        { opacity: 0, x: 10 },
        { opacity: 1, x: 0, duration: 0.35, ease: "power2.out" }
      );
    }
  }, [currentIndex, currentView]);

  // GSAP Scorecard Donut & Counter Animation
  useEffect(() => {
    if (currentView === "summary") {
      if (donutCircleRef.current) {
        const circumference = 2 * Math.PI * 70; // r=70
        const strokeOffset = circumference - (moduleAccuracy / 100) * circumference;
        gsap.fromTo(
          donutCircleRef.current,
          { strokeDashoffset: circumference },
          { strokeDashoffset: strokeOffset, duration: 1.2, ease: "power3.out" }
        );
      }
      if (counterRef.current) {
        const countObj = { val: 0 };
        gsap.to(countObj, {
          val: moduleAccuracy,
          duration: 1.2,
          ease: "power3.out",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.innerText = `${Math.round(countObj.val)}%`;
            }
          }
        });
      }
    }
  }, [currentView, moduleAccuracy]);

  // Actions
  const handleSelectCourse = (courseId) => {
    setActiveCourseId(courseId);
    const target = MATA_KULIAH.find(c => c.id === courseId) || MATA_KULIAH[0];
    const firstMod = Object.keys(target.bankSoal)[0] || "modul1";
    setActiveModuleKey(firstMod);
    setCurrentIndex(0);
    setCurrentView("mode_select");
    saveAppState(userAnswers, courseId, firstMod, 0, "mode_select");
  };

  const handleSelectAnswer = (qId, optIdx) => {
    if (userAnswers[qId] !== undefined) return;
    const next = { ...userAnswers, [qId]: optIdx };
    setUserAnswers(next);
    saveAppState(next, activeCourseId, activeModuleKey, currentIndex, "quiz");

    // Animate Kotak Pembahasan pop-in
    setTimeout(() => {
      if (explanationRef.current) {
        gsap.fromTo(
          explanationRef.current,
          { opacity: 0, y: 12, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "back.out(1.4)" }
        );
      }
    }, 40);
  };

  const handleNextQuestion = () => {
    if (currentIndex < currentModuleQuestions.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      saveAppState(userAnswers, activeCourseId, activeModuleKey, nextIdx, "quiz");
    } else {
      setCurrentView("summary");
      saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "summary");
    }
  };

  const handlePrevQuestion = () => {
    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      setCurrentIndex(prevIdx);
      saveAppState(userAnswers, activeCourseId, activeModuleKey, prevIdx, "quiz");
    }
  };

  const handleResetModule = () => {
    if (confirm("Kosongkan semua jawaban untuk modul ini?")) {
      const next = { ...userAnswers };
      currentModuleQuestions.forEach(q => delete next[q.id]);
      setUserAnswers(next);
      setCurrentIndex(0);
      setCurrentView("quiz");
      saveAppState(next, activeCourseId, activeModuleKey, 0, "quiz");
    }
  };

  const handleResetEntireStorage = () => {
    if (confirm("Hapus seluruh data progres belajar dan ulangi dari nol?")) {
      setUserAnswers({});
      setCurrentIndex(0);
      setCurrentView("home");
      saveAppState({}, activeCourseId, activeModuleKey, 0, "home");
    }
  };

  // Helper for explanation text parsing
  const parseExplanationSections = (text) => {
    if (!text) return { kataKunci: "", konsep: "", analisis: "", kritis: "" };
    let kataKunci = "", konsep = "", analisis = "", kritis = "";
    const lines = text.split("\n");
    let activeSection = "";

    lines.forEach(l => {
      const trimmed = l.trim();
      if (trimmed.includes("Kata Kunci") || trimmed.includes("KATA KUNCI")) {
        activeSection = "kataKunci";
        kataKunci += trimmed.replace(/^[🔑⚡•-]\s*/, "").replace(/^Kata Kunci\s*(Cepat)?:\s*/i, "") + " ";
      } else if (trimmed.includes("Konsep") || trimmed.includes("KONSEP")) {
        activeSection = "konsep";
        konsep += trimmed.replace(/^[📌💡•-]\s*/, "").replace(/^Konsep\s*(Dasar|Kilat)?:\s*/i, "") + " ";
      } else if (trimmed.includes("Analisis") || trimmed.includes("Langkah") || trimmed.includes("ANALISIS")) {
        activeSection = "analisis";
        analisis += trimmed.replace(/^[🔍📋•-]\s*/, "").replace(/^(Analisis|Langkah)\s*(Penyelesaian|Pengerjaan)?:\s*/i, "") + " ";
      } else if (trimmed.includes("Kritis") || trimmed.includes("Jebakan") || trimmed.includes("POIN")) {
        activeSection = "kritis";
        kritis += trimmed.replace(/^[⚠️🛑•-]\s*/, "").replace(/^(Poin Kritis|Jebakan Ujian):\s*/i, "") + " ";
      } else if (trimmed.includes("Kesimpulan") || trimmed.includes("Jawaban Akhir")) {
        activeSection = "";
      } else if (trimmed) {
        if (activeSection === "kataKunci") kataKunci += trimmed + "\n";
        else if (activeSection === "konsep") konsep += trimmed + "\n";
        else if (activeSection === "analisis") analisis += trimmed + "\n";
        else if (activeSection === "kritis") kritis += trimmed + "\n";
      } else if (activeSection === "kataKunci" && kataKunci.trim() && !kataKunci.endsWith("\n\n")) {
        kataKunci += "\n";
      }
    });

    return {
      kataKunci: kataKunci.trim(),
      konsep: konsep.trim() || (kataKunci ? "" : text),
      analisis: analisis.trim(),
      kritis: kritis.trim()
    };
  };

  const isAnswered = currentQ ? userAnswers[currentQ.id] !== undefined : false;
  const isCorrect = currentQ ? userAnswers[currentQ.id] === currentQ.correct : false;
  const parsedExp = currentQ ? parseExplanationSections(remapOptionReferences(currentQ.explanation, currentOptionOrder)) : {};

  // Compute course overall progress
  const getCourseProgress = (course) => {
    const questions = Object.values(course.bankSoal).flat();
    if (questions.length === 0) return 0;
    const answered = questions.filter(q => userAnswers[q.id] !== undefined).length;
    return Math.round((answered / questions.length) * 100);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column" }}>
      {/* Top Navigation Bar */}
      <header style={{
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
        padding: "0.85rem 2rem",
        position: "sticky",
        top: 0,
        zIndex: 50
      }}>
        <div className="header-inner">
          {/* Brand */}
          <div className="header-brand-row">
            <div
              onClick={() => { setCurrentView("home"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "home"); }}
              style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}
            >
              <div style={{
                width: "30px",
                height: "30px",
                border: "1.5px solid var(--border)",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-serif)",
                fontWeight: 700,
                fontSize: "1rem",
                color: "var(--text)"
              }}>
                B
              </div>
              {currentView === "quiz" ? (
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.92rem", fontWeight: 600 }}>
                  <span>{activeCode}</span>
                  <span style={{ color: "var(--text-subtle)" }}>/</span>
                  <span className="mobile-truncate" style={{ color: "var(--text-muted)" }}>Modul {currentIndex + 1} · {activeModuleTitle}</span>
                </div>
              ) : (
                <span style={{ fontSize: "1rem", fontWeight: 700, letterSpacing: "-0.01em" }}>
                  Bank Soal
                </span>
              )}
            </div>
          </div>

          {/* Right Nav Links */}
          <div className="header-nav">
            {currentView === "quiz" ? (
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", width: "100%", justifyContent: "flex-end" }}>
                <span className="mobile-hide" style={{ fontSize: "0.82rem", color: "var(--text-subtle)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <span>⊙</span> Mode fokus · 1 soal per layar
                </span>
                <button
                  onClick={() => { setCurrentView("mode_select"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "mode_select"); }}
                  style={{
                    background: "var(--surface-card)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                    padding: "0.35rem 0.85rem",
                    borderRadius: "9999px",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  Keluar
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => {
                    setActiveCourseId("aok");
                    setActiveModuleKey("prediksi_kuis_2");
                    setCurrentIndex(0);
                    setCurrentView("quiz");
                    saveAppState(userAnswers, "aok", "prediksi_kuis_2", 0, "quiz");
                  }}
                  style={{
                    background: "var(--accent-gold-subtle)",
                    border: "1px solid var(--accent-gold-border)",
                    color: "var(--accent-gold)",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    padding: "0.35rem 0.85rem",
                    borderRadius: "9999px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem"
                  }}
                >
                  <span>🎯</span>
                  <span>Kuis 2 AOK</span>
                </button>
                <button
                  onClick={() => {
                    setActiveCourseId("pemdas");
                    setActiveModuleKey("kuis2");
                    setCurrentIndex(0);
                    setCurrentView("quiz");
                    saveAppState(userAnswers, "pemdas", "kuis2", 0, "quiz");
                  }}
                  style={{
                    background: "rgba(0, 169, 181, 0.12)",
                    border: "1px solid rgba(0, 169, 181, 0.35)",
                    color: "#00d2df",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    padding: "0.35rem 0.85rem",
                    borderRadius: "9999px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem"
                  }}
                >
                  <span>💻</span>
                  <span>Kuis 2 Pemdas</span>
                </button>
                <button
                  onClick={() => {
                    setActiveCourseId("pemdas");
                    setActiveModuleKey("uas");
                    setCurrentIndex(0);
                    setCurrentView("quiz");
                    saveAppState(userAnswers, "pemdas", "uas", 0, "quiz");
                  }}
                  style={{
                    background: "rgba(139, 92, 246, 0.12)",
                    border: "1px solid rgba(139, 92, 246, 0.35)",
                    color: "#a78bfa",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    padding: "0.35rem 0.85rem",
                    borderRadius: "9999px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem"
                  }}
                >
                  <span>🎓</span>
                  <span>UAS Pemdas (50 Soal)</span>
                </button>
                <button
                  onClick={() => { setCurrentView("home"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "home"); }}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: currentView === "home" ? "var(--text)" : "var(--text-muted)",
                    fontSize: "0.88rem",
                    fontWeight: currentView === "home" ? 700 : 500,
                    cursor: "pointer"
                  }}
                >
                  Mata kuliah
                </button>
                <button
                  onClick={() => { setCurrentView("uap"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "uap"); }}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: currentView === "uap" ? "var(--accent-gold)" : "var(--text-muted)",
                    fontSize: "0.88rem",
                    fontWeight: currentView === "uap" ? 700 : 600,
                    cursor: "pointer"
                  }}
                >
                  Latihan UAP
                </button>
                <button
                  onClick={() => { setCurrentView("summary"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "summary"); }}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: currentView === "summary" ? "var(--text)" : "var(--text-muted)",
                    fontSize: "0.88rem",
                    fontWeight: currentView === "summary" ? 700 : 500,
                    cursor: "pointer"
                  }}
                >
                  Riwayat skor
                </button>
                <button
                  onClick={() => { setCurrentView("diktat"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "diktat"); }}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: currentView === "diktat" ? "var(--text)" : "var(--text-muted)",
                    fontSize: "0.88rem",
                    fontWeight: currentView === "diktat" ? 700 : 500,
                    cursor: "pointer"
                  }}
                >
                  Ringkasan materi
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Viewport Container */}
      <div ref={viewContainerRef} style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* =========================================
            SCREEN 1: DASHBOARD / HOME (Page 1)
           ========================================= */}
        {currentView === "home" && (
          <main style={{ maxWidth: "1140px", margin: "2.5rem auto 4rem auto", width: "100%", padding: "0 1.5rem" }}>
            {/* Hero Top Grid */}
            <div className="hero-grid">
              {/* Left Column */}
              <div>
                <div style={{
                  color: "var(--accent-gold)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "0.75rem"
                }}>
                  Bank Soal Kuliah
                </div>
                <h1 className="hero-title" style={{
                  fontWeight: 600,
                  lineHeight: 1.15,
                  marginBottom: "1.25rem",
                  color: "var(--text)"
                }}>
                  Pilih mata kuliah, lalu<br />mulai latihan.
                </h1>
                <p style={{
                  fontSize: "0.98rem",
                  lineHeight: 1.6,
                  color: "var(--text-muted)",
                  maxWidth: "520px",
                  marginBottom: "1.5rem"
                }}>
                  Setiap jawaban dinilai saat kamu memilih opsi. Skor tersimpan di perangkatmu, dan tiap soal punya kotak pembahasan.
                </p>

                {/* Feature Checkmarks */}
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  {["Opsi A sampai E", "Satu soal per layar", "Ringkasan materi"].map((feat, i) => (
                    <div
                      key={i}
                      style={{
                        background: "var(--surface-card)",
                        border: "1px solid var(--border)",
                        padding: "0.35rem 0.85rem",
                        borderRadius: "9999px",
                        fontSize: "0.82rem",
                        color: "var(--text-muted)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem"
                      }}
                    >
                      <span style={{ color: "var(--accent-gold)" }}>✓</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Lanjutkan Card */}
              <div style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-xl)",
                padding: "1.75rem 2rem",
                boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                  <span style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: "var(--text-subtle)",
                    textTransform: "uppercase"
                  }}>
                    Lanjutkan
                  </span>
                  <span style={{
                    background: "var(--surface-hover)",
                    border: "1px solid var(--border)",
                    padding: "0.2rem 0.65rem",
                    borderRadius: "9999px",
                    fontSize: "0.75rem",
                    color: "var(--text-muted)"
                  }}>
                    Modul 3
                  </span>
                </div>

                <div style={{ fontSize: "2.2rem", fontWeight: 800, fontFamily: "var(--font-serif)", color: "var(--text)", lineHeight: 1 }}>
                  STAT
                </div>
                <div style={{ fontSize: "0.95rem", color: "var(--text-muted)", marginTop: "0.35rem", marginBottom: "1.5rem" }}>
                  Ukuran Pemusatan Data
                </div>

                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "0.85rem",
                  marginBottom: "1.5rem"
                }}>
                  <span>Soal 7 dari 20</span>
                  <span>Akurasi 83%</span>
                </div>

                <button
                  onClick={() => {
                    setActiveCourseId("statprob");
                    setActiveModuleKey("ukuran_pemusatan");
                    setCurrentIndex(0);
                    setCurrentView("quiz");
                    saveAppState(userAnswers, "statprob", "ukuran_pemusatan", 0, "quiz");
                  }}
                  className="btn-gold"
                  style={{
                    width: "100%",
                    padding: "0.85rem",
                    borderRadius: "var(--radius-md)",
                    fontSize: "0.92rem"
                  }}
                >
                  Lanjutkan latihan →
                </button>
              </div>
            </div>

            {/* ==============================================================
                SPECIAL DEDICATED SECTION: SIMULASI & PREDIKSI UJIAN (KUIS 2 & UAS)
               ============================================================== */}
            <div style={{ marginBottom: "3.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.25rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <span style={{
                    background: "var(--accent-gold)",
                    color: "#0a0a0c",
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "0.25rem 0.65rem",
                    borderRadius: "9999px"
                  }}>
                    ⚡ PERSIAPAN INTENSIF KUIS 2 & BOCORAN UAS
                  </span>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                    Paket Drill Prediksi & Simulasi Ujian
                  </span>
                </div>
                <span style={{ fontSize: "0.8rem", color: "var(--text-subtle)", fontFamily: "var(--font-mono)" }}>
                  Total 130 Soal Prediksi · 40 Kuis 2 AOK · 40 Kuis 2 Pemdas · 50 Bocoran UAS Pemdas
                </span>
              </div>

              <div className="kuis2-grid">
                {/* CARD 1: PREDIKSI KUIS 2 AOK */}
                <div className="kuis2-card" style={{
                  background: "linear-gradient(135deg, rgba(212, 175, 55, 0.08) 0%, rgba(18, 18, 22, 0.98) 100%)",
                  border: "1.5px solid var(--accent-gold-border)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.75rem",
                  boxShadow: "0 10px 35px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                      <span style={{
                        color: "var(--accent-gold)",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em"
                      }}>
                        🖥️ AOK · SEMUA BAB
                      </span>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-subtle)", fontFamily: "var(--font-mono)" }}>
                        40 Soal Studi Kasus
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.65rem", fontWeight: 600, color: "var(--text)", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                      Prediksi Kuis 2 AOK
                    </h3>

                    <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                      Mencakup Bab 1–10, 13–14 & Logika Digital. Soal perhitungan: <strong>Hukum Amdahl</strong>, <strong>IEEE 754 Floating Point</strong>, <strong>Algoritma Booth</strong>, <strong>Cache 4-Way</strong>, <strong>Hamming Code SEC-DED</strong>, <strong>TLB & EAT</strong>, <strong>Little-Endian</strong>, <strong>Pipeline Hazards</strong>, <strong>DMA</strong>, <strong>RAID 6</strong>, <strong>Komputer IAS</strong>, dan <strong>ARM ISA</strong>.
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
                    <button
                      onClick={() => {
                        setActiveCourseId("aok");
                        setActiveModuleKey("prediksi_kuis_2");
                        setCurrentIndex(0);
                        setCurrentView("quiz");
                        saveAppState(userAnswers, "aok", "prediksi_kuis_2", 0, "quiz");
                      }}
                      className="btn-gold"
                      style={{
                        padding: "0.75rem 1.4rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.88rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        cursor: "pointer"
                      }}
                    >
                      <span>🚀</span>
                      <span>Mulai Kuis 2 AOK →</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveCourseId("aok");
                        setActiveModuleKey("prediksi_kuis_2");
                        setCurrentIndex(0);
                        setCurrentView("diktat");
                        saveAppState(userAnswers, "aok", "prediksi_kuis_2", 0, "diktat");
                      }}
                      className="btn-ghost"
                      style={{
                        padding: "0.75rem 1.15rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.85rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        cursor: "pointer"
                      }}
                    >
                      <span>📖</span>
                      <span>Formula & Rumus</span>
                    </button>
                  </div>
                </div>

                {/* CARD 2: PREDIKSI KUIS 2 PEMDAS */}
                <div className="kuis2-card" style={{
                  background: "linear-gradient(135deg, rgba(0, 169, 181, 0.08) 0%, rgba(18, 20, 24, 0.98) 100%)",
                  border: "1.5px solid rgba(0, 169, 181, 0.35)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.75rem",
                  boxShadow: "0 10px 35px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                      <span style={{
                        color: "#00d2df",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em"
                      }}>
                        💻 PEMDAS · POST-UTS & OOP
                      </span>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-subtle)", fontFamily: "var(--font-mono)" }}>
                        40 Soal Studi Kasus
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.65rem", fontWeight: 600, color: "var(--text)", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                      Prediksi Kuis 2 Pemdas (Java)
                    </h3>

                    <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                      Mencakup materi pasca-UTS hingga OOP: <strong>Pass-by-Value & Heap Mutation</strong>, <strong>Call Stack Rekursi</strong>, <strong>String Pool (== vs .equals())</strong>, <strong>Ragged Array 2D</strong>, <strong>Binary Search</strong>, <strong>Bubble Sort Pass</strong>, <strong>Static vs Instance</strong>, <strong>Constructor this() & super()</strong>, <strong>Dynamic Dispatch</strong>, <strong>Array of Objects</strong>, dan <strong>Blok finally</strong>.
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
                    <button
                      onClick={() => {
                        setActiveCourseId("pemdas");
                        setActiveModuleKey("kuis2");
                        setCurrentIndex(0);
                        setCurrentView("quiz");
                        saveAppState(userAnswers, "pemdas", "kuis2", 0, "quiz");
                      }}
                      style={{
                        background: "#00A9B5",
                        color: "#ffffff",
                        border: "none",
                        padding: "0.75rem 1.4rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.88rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                    >
                      <span>🚀</span>
                      <span>Mulai Kuis 2 Pemdas →</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveCourseId("pemdas");
                        setActiveModuleKey("kuis2");
                        setCurrentIndex(0);
                        setCurrentView("diktat");
                        saveAppState(userAnswers, "pemdas", "kuis2", 0, "diktat");
                      }}
                      className="btn-ghost"
                      style={{
                        padding: "0.75rem 1.15rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.85rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        cursor: "pointer"
                      }}
                    >
                      <span>📖</span>
                      <span>Cheat Sheet OOP</span>
                    </button>
                  </div>
                </div>

                {/* CARD 3: PREDIKSI BOCORAN UAS PEMDAS (50 SOAL) */}
                <div className="kuis2-card" style={{
                  background: "linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(20, 18, 28, 0.98) 100%)",
                  border: "1.5px solid rgba(139, 92, 246, 0.35)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.75rem",
                  boxShadow: "0 10px 35px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                      <span style={{
                        color: "#a78bfa",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em"
                      }}>
                        🎓 BOCORAN RESMI · UAS PEMDAS
                      </span>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-subtle)", fontFamily: "var(--font-mono)" }}>
                        50 Soal Analisis Java
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.65rem", fontWeight: 600, color: "var(--text)", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                      Prediksi Bocoran UAS Pemdas
                    </h3>

                    <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                      Disusun dari kompilasi bocoran soal UAS dan rangkuman materi final: <strong>Variable Shadowing (warna = warna)</strong>, <strong>Counter Static vs Non-Static Lingkaran</strong>, <strong>Constructor Chaining this()</strong>, <strong>Recursive Call Stack & Base Case</strong>, <strong>Strictly Pass-by-Value Array vs Primitif</strong>, <strong>Enkapsulasi & Access Modifiers</strong>, serta <strong>UML Class Diagram</strong>.
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
                    <button
                      onClick={() => {
                        setActiveCourseId("pemdas");
                        setActiveModuleKey("uas");
                        setCurrentIndex(0);
                        setCurrentView("quiz");
                        saveAppState(userAnswers, "pemdas", "uas", 0, "quiz");
                      }}
                      style={{
                        background: "#8B5CF6",
                        color: "#ffffff",
                        border: "none",
                        padding: "0.75rem 1.4rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.88rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                    >
                      <span>🚀</span>
                      <span>Mulai Simulasi UAS (50 Soal) →</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveCourseId("pemdas");
                        setActiveModuleKey("uas");
                        setCurrentIndex(0);
                        setCurrentView("diktat");
                        saveAppState(userAnswers, "pemdas", "uas", 0, "diktat");
                      }}
                      className="btn-ghost"
                      style={{
                        padding: "0.75rem 1.15rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.85rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        cursor: "pointer"
                      }}
                    >
                      <span>📖</span>
                      <span>Diktat Materi UAS</span>
                    </button>
                  </div>
                </div>

                {/* CARD 4: PREDIKSI UAS PKK (50 SOAL) */}
                <div className="kuis2-card" style={{
                  background: "linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(16, 24, 22, 0.98) 100%)",
                  border: "1.5px solid rgba(16, 185, 129, 0.35)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.75rem",
                  boxShadow: "0 10px 35px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                      <span style={{
                        color: "#34d399",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em"
                      }}>
                        🌐 PKK · SESUAI KISI-KISI UAS
                      </span>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-subtle)", fontFamily: "var(--font-mono)" }}>
                        50 Soal Pilihan Ganda
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.65rem", fontWeight: 600, color: "var(--text)", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                      Prediksi UAS PKK (50 Soal)
                    </h3>

                    <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                      Disusun sesuai Rekap Kisi-Kisi UAS COM60016 (6 Sub-CPMK): <strong>Sistem Komputer</strong>, <strong>BoK & KKNI</strong>, <strong>Computational, System & Critical Thinking</strong>, <strong>Emerging Tech (AI, IoT, Big Data 3V, Blockchain)</strong>, <strong>Social Engineering & UU PDP</strong>, serta <strong>Career Planning</strong>.
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
                    <button
                      onClick={() => {
                        setActiveCourseId("pkk");
                        setActiveModuleKey("uas_pkk");
                        setCurrentIndex(0);
                        setCurrentView("quiz");
                        saveAppState(userAnswers, "pkk", "uas_pkk", 0, "quiz");
                      }}
                      style={{
                        background: "#10B981",
                        color: "#ffffff",
                        border: "none",
                        padding: "0.75rem 1.4rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.88rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                    >
                      <span>🚀</span>
                      <span>Mulai Simulasi UAS PKK →</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveCourseId("pkk");
                        setActiveModuleKey("uas_pkk");
                        setCurrentIndex(0);
                        setCurrentView("diktat");
                        saveAppState(userAnswers, "pkk", "uas_pkk", 0, "diktat");
                      }}
                      className="btn-ghost"
                      style={{
                        padding: "0.75rem 1.15rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.85rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        cursor: "pointer"
                      }}
                    >
                      <span>📖</span>
                      <span>Diktat Materi PKK</span>
                    </button>
                  </div>
                </div>

                {/* CARD 5: PREDIKSI UAS STP */}
                <div className="kuis2-card" style={{
                  background: "linear-gradient(135deg, rgba(0, 102, 255, 0.08) 0%, rgba(16, 20, 28, 0.98) 100%)",
                  border: "1.5px solid rgba(0, 102, 255, 0.35)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.75rem",
                  boxShadow: "0 10px 35px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                      <span style={{
                        color: "#60a5fa",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em"
                      }}>
                        📊 STP · OPEN 1 A4 + KALKULATOR
                      </span>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-subtle)", fontFamily: "var(--font-mono)" }}>
                        5 Paket Essay × 5 Bab
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.65rem", fontWeight: 600, color: "var(--text)", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                      Prediksi UAS STP (25 Soal Essay)
                    </h3>

                    <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                      5 Paket simulasi essay UAS (5 butir/paket): <strong>Kombinatorika</strong>, <strong>Teori Peluang</strong>, <strong>Teorema Bayes</strong>, <strong>Regresi Linier</strong>, dan <strong>Korelasi</strong> lengkap dengan langkah penyelesaian dan Cheat Sheet 1 Lembar A4.
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
                    <button
                      onClick={() => {
                        setActiveCourseId("statprob");
                        setActiveModuleKey("uas_stp");
                        setCurrentIndex(0);
                        setCurrentView("quiz");
                        saveAppState(userAnswers, "statprob", "uas_stp", 0, "quiz");
                      }}
                      style={{
                        background: "#0066FF",
                        color: "#ffffff",
                        border: "none",
                        padding: "0.75rem 1.4rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.88rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                    >
                      <span>🚀</span>
                      <span>Mulai</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveCourseId("statprob");
                        setActiveModuleKey("uas_stp_essay");
                        setCurrentIndex(0);
                        setCurrentView("quiz");
                        saveAppState(userAnswers, "statprob", "uas_stp_essay", 0, "quiz");
                      }}
                      className="btn-ghost"
                      style={{
                        padding: "0.75rem 1.15rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.85rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        cursor: "pointer"
                      }}
                    >
                      <span>📝</span>
                      <span>5 Soal Essay</span>
                    </button>

                    <button
                      onClick={() => {
                        setCurrentView("cheatsheet_a4");
                        saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "cheatsheet_a4");
                      }}
                      style={{
                        background: "var(--sora-yellow)",
                        color: "var(--sora-navy)",
                        border: "1px solid var(--sora-yellow-dark)",
                        padding: "0.75rem 1.15rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        cursor: "pointer"
                      }}
                    >
                      <span>📄</span>
                      <span>Cheat Sheet A4</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveCourseId("statprob");
                        setActiveModuleKey("uas_stp");
                        setCurrentIndex(0);
                        setCurrentView("diktat");
                        saveAppState(userAnswers, "statprob", "uas_stp", 0, "diktat");
                      }}
                      className="btn-ghost"
                      style={{
                        padding: "0.75rem 1.15rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.85rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        cursor: "pointer"
                      }}
                    >
                      <span>📖</span>
                      <span>Materi STP</span>
                    </button>
                  </div>
                </div>

                {/* CARD 6: PREDIKSI UAS RPL (50 SOAL) */}
                <div className="kuis2-card" style={{
                  background: "linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(24, 20, 14, 0.98) 100%)",
                  border: "1.5px solid rgba(245, 158, 11, 0.35)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.75rem",
                  boxShadow: "0 10px 35px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                      <span style={{
                        color: "#fbbf24",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em"
                      }}>
                        ⚙️ RPL · PEKAN 9–11 (CIF61101)
                      </span>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-subtle)", fontFamily: "var(--font-mono)" }}>
                        50 Soal Pilihan Ganda
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.65rem", fontWeight: 600, color: "var(--text)", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                      Prediksi UAS RPL (50 Soal)
                    </h3>

                    <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                      Mencakup 5 materi slide kuliah: <strong>Implementasi (9a)</strong>, <strong>Konsep Pengujian (9b)</strong>, <strong>Equivalence Partitioning &amp; BVA (10a)</strong>, <strong>Deployment &amp; CI/CD (10b)</strong>, serta <strong>Evolusi &amp; Pemeliharaan (11a)</strong>.
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
                    <button
                      onClick={() => {
                        setActiveCourseId("rpl");
                        setActiveModuleKey("uas_rpl");
                        setCurrentIndex(0);
                        setCurrentView("quiz");
                        saveAppState(userAnswers, "rpl", "uas_rpl", 0, "quiz");
                      }}
                      style={{
                        background: "#d97706",
                        color: "#ffffff",
                        border: "none",
                        padding: "0.75rem 1.4rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.88rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                    >
                      <span>🚀</span>
                      <span>Mulai Simulasi UAS RPL →</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveCourseId("rpl");
                        setActiveModuleKey("uas_rpl");
                        setCurrentIndex(0);
                        setCurrentView("diktat");
                        saveAppState(userAnswers, "rpl", "uas_rpl", 0, "diktat");
                      }}
                      className="btn-ghost"
                      style={{
                        padding: "0.75rem 1.15rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.85rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        cursor: "pointer"
                      }}
                    >
                      <span>📖</span>
                      <span>Diktat Materi RPL</span>
                    </button>
                  </div>
                </div>

                {/* CARD 7: PREDIKSI UAS AOK (50 SOAL) */}
                <div className="kuis2-card" style={{
                  background: "linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(16, 20, 30, 0.98) 100%)",
                  border: "1.5px solid rgba(59, 130, 246, 0.35)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.75rem",
                  boxShadow: "0 10px 35px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                      <span style={{
                        color: "#60a5fa",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em"
                      }}>
                        🖥️ AOK · SEMUA BAB (1–14)
                      </span>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-subtle)", fontFamily: "var(--font-mono)" }}>
                        50 Soal Pilihan Ganda
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.65rem", fontWeight: 600, color: "var(--text)", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                      Prediksi UAS AOK (50 Soal)
                    </h3>

                    <p style={{ fontSize: "0.9rem", lineHeight: 1.6, color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                      Mencakup seluruh bab: <strong>Addressing Modes</strong>, <strong>RISC vs CISC</strong>, <strong>Superscalar</strong>, <strong>ISA &amp; Endianness</strong>, <strong>DMA &amp; OS</strong>, <strong>Cache &amp; Hamming</strong>, <strong>RAID</strong>, serta <strong>Amdahl &amp; IEEE 754</strong>.
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
                    <button
                      onClick={() => {
                        setActiveCourseId("aok");
                        setActiveModuleKey("uas_aok");
                        setCurrentIndex(0);
                        setCurrentView("quiz");
                        saveAppState(userAnswers, "aok", "uas_aok", 0, "quiz");
                      }}
                      style={{
                        background: "#2563eb",
                        color: "#ffffff",
                        border: "none",
                        padding: "0.75rem 1.4rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.88rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                    >
                      <span>🚀</span>
                      <span>Mulai Simulasi UAS AOK →</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveCourseId("aok");
                        setActiveModuleKey("uas_aok");
                        setCurrentIndex(0);
                        setCurrentView("diktat");
                        saveAppState(userAnswers, "aok", "uas_aok", 0, "diktat");
                      }}
                      className="btn-ghost"
                      style={{
                        padding: "0.75rem 1.15rem",
                        borderRadius: "var(--radius-md)",
                        fontSize: "0.85rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        cursor: "pointer"
                      }}
                    >
                      <span>📖</span>
                      <span>Diktat Materi AOK</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Courses Section Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 600, color: "var(--text)" }}>
                Mata kuliah
              </h2>
              <span style={{ fontSize: "0.85rem", color: "var(--text-subtle)" }}>
                7 tersedia
              </span>
            </div>

            {/* 7 Courses Grid */}
            <div className="courses-grid">
              {MATA_KULIAH.map((c) => {
                const code = COURSE_CODE_MAP[c.id] || c.id.toUpperCase();
                const countText = COURSE_MODULE_COUNT[c.id] || "6 modul · 120 soal";
                const progress = getCourseProgress(c);

                return (
                  <div
                    key={c.id}
                    onClick={() => handleSelectCourse(c.id)}
                    className="card-hover-fx"
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius-lg)",
                      padding: "1.5rem",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      minHeight: "165px"
                    }}
                  >
                    <div>
                      <div style={{
                        fontSize: "1.45rem",
                        fontWeight: 700,
                        fontFamily: "var(--font-serif)",
                        color: "var(--text)",
                        marginBottom: "0.25rem"
                      }}>
                        {code}
                      </div>
                      <div style={{ fontSize: "0.82rem", color: "var(--text-subtle)" }}>
                        {countText}
                      </div>
                    </div>

                    <div style={{ marginTop: "1.75rem" }}>
                      {/* Thin Gold Progress Bar */}
                      <div style={{
                        width: "100%",
                        height: "3px",
                        background: "var(--surface-card)",
                        borderRadius: "2px",
                        overflow: "hidden",
                        marginBottom: "0.65rem"
                      }}>
                        <div style={{
                          height: "100%",
                          width: `${progress}%`,
                          background: "var(--accent-gold)"
                        }}></div>
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                          {progress > 0 ? `${progress}% selesai` : "Belum dimulai"}
                        </span>
                        <div style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          border: "1px solid var(--border)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.85rem",
                          color: "var(--text-muted)"
                        }}>
                          →
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Footer Row */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid var(--border)",
              paddingTop: "1.5rem",
              fontSize: "0.82rem",
              color: "var(--text-subtle)"
            }}>
              <span>Skor tersimpan di LocalStorage perangkat ini.</span>
              <button
                onClick={handleResetEntireStorage}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--text-subtle)",
                  cursor: "pointer",
                  fontSize: "0.82rem",
                  textDecoration: "underline"
                }}
              >
                Hapus data browser untuk mengulang dari nol.
              </button>
            </div>
          </main>
        )}

        {/* =========================================
            SCREEN 2: MODE SELECT (Page 2)
           ========================================= */}
        {currentView === "mode_select" && (
          <main style={{ maxWidth: "1040px", margin: "3rem auto", width: "100%", padding: "0 1.5rem" }}>
            {/* Top Back Link */}
            <button
              onClick={() => { setCurrentView("home"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "home"); }}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--text-muted)",
                fontSize: "0.88rem",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                cursor: "pointer",
                marginBottom: "1.5rem"
              }}
            >
              ← Semua mata kuliah
            </button>

            {/* Title Header */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "2.5rem"
            }}>
              <div>
                <div style={{
                  color: "var(--accent-gold)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "0.5rem"
                }}>
                  {activeCode} · BANK SOAL DIMUAT
                </div>
                <h1 style={{
                  fontSize: "2.6rem",
                  fontWeight: 600,
                  color: "var(--text)"
                }}>
                  Mau belajar dengan cara apa?
                </h1>
              </div>

              {/* Ready Badge */}
              <div style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                padding: "0.65rem 1.25rem",
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem"
              }}>
                <span style={{ fontSize: "1.2rem" }}>🗄️</span>
                <div>
                  <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--text)" }}>120 soal siap</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-subtle)" }}>6 modul · tercatat di perangkat</div>
                </div>
              </div>
            </div>

            {/* Two Large Choice Cards */}
            <div className="mode-grid">
              {/* Card 1: Ringkasan Materi */}
              <div
                onClick={() => { setCurrentView("diktat"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "diktat"); }}
                className="mode-card card-hover-fx"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.75rem",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minHeight: "240px"
                }}
              >
                <div>
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "var(--surface-card)",
                    border: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.3rem",
                    marginBottom: "1.5rem"
                  }}>
                    📖
                  </div>
                  <h3 style={{ fontSize: "1.65rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--text)" }}>
                    Ringkasan Materi
                  </h3>
                  <p style={{ fontSize: "0.92rem", lineHeight: 1.6, color: "var(--text-muted)" }}>
                    Poin teori, format memori, dan rumus dalam satu halaman per modul. Baca dulu, lalu kembali ke latihan.
                  </p>
                </div>

                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "1.25rem",
                  marginTop: "1.5rem",
                  fontSize: "0.88rem",
                  color: "var(--text-muted)"
                }}>
                  <span>6 modul</span>
                  <span style={{ color: "var(--text)", fontWeight: 600 }}>Buka materi →</span>
                </div>
              </div>

              {/* Card 2: Latihan Soal (Recommended) */}
              <div
                onClick={() => { setCurrentView("quiz"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "quiz"); }}
                className="mode-card card-hover-fx"
                style={{
                  background: "var(--surface)",
                  border: "1.5px solid var(--accent-gold-border)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.75rem",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minHeight: "240px",
                  position: "relative"
                }}
              >
                {/* Gold Recommended Tag */}
                <div style={{
                  position: "absolute",
                  top: "1.75rem",
                  right: "1.75rem",
                  background: "var(--accent-gold-subtle)",
                  color: "var(--accent-gold)",
                  border: "1px solid var(--accent-gold-border)",
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "0.25rem 0.65rem",
                  borderRadius: "9999px"
                }}>
                  Direkomendasikan
                </div>

                <div>
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "var(--accent-gold-subtle)",
                    border: "1px solid var(--accent-gold-border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.3rem",
                    marginBottom: "1.5rem"
                  }}>
                    ✏️
                  </div>
                  <h3 style={{ fontSize: "1.65rem", fontWeight: 600, marginBottom: "0.75rem", color: "var(--text)" }}>
                    Latihan Soal
                  </h3>
                  <p style={{ fontSize: "0.92rem", lineHeight: 1.6, color: "var(--text-muted)" }}>
                    Satu soal per layar dengan opsi A sampai E. Hijau untuk jawaban benar, merah untuk salah, lalu kotak pembahasan terbuka.
                  </p>
                </div>

                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "1.25rem",
                  marginTop: "1.5rem",
                  fontSize: "0.88rem",
                  color: "var(--text-muted)"
                }}>
                  <span>Modul 3 · soal 7 dari 20</span>
                  <span style={{ color: "var(--accent-gold)", fontWeight: 700 }}>Mulai latihan →</span>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* =========================================
            SCREEN 3: RINGKASAN MATERI / DIKTAT (Page 3)
           ========================================= */}
        {currentView === "diktat" && (
          <main style={{ maxWidth: "1140px", margin: "2rem auto 4rem auto", width: "100%", padding: "0 1.5rem" }}>
            <div className="diktat-grid">
              {/* Left Sidebar */}
              <div>
                <button
                  onClick={() => { setCurrentView("mode_select"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "mode_select"); }}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--text-muted)",
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    marginBottom: "1.5rem"
                  }}
                >
                  ← Mode belajar
                </button>

                <div style={{ fontSize: "2.2rem", fontWeight: 800, fontFamily: "var(--font-serif)", color: "var(--text)", lineHeight: 1 }}>
                  {activeCode}
                </div>
                <div style={{ fontSize: "0.82rem", color: "var(--text-subtle)", marginTop: "0.25rem", marginBottom: "1.5rem" }}>
                  6 modul
                </div>

                {/* Vertical Module List */}
                <div className="diktat-module-list">
                  {Object.entries(currentCourse.moduleNames).map(([key, name], i) => {
                    const isActive = activeModuleKey === key;
                    const num = String(i + 1).padStart(2, "0");
                    return (
                      <button
                        key={key}
                        onClick={() => { setActiveModuleKey(key); setCurrentIndex(0); saveAppState(userAnswers, activeCourseId, key, 0, "diktat"); }}
                        style={{
                          textAlign: "left",
                          padding: "0.6rem 0.85rem",
                          borderRadius: "var(--radius-md)",
                          background: isActive ? "var(--surface-hover)" : "transparent",
                          border: isActive ? "1px solid var(--accent-gold-border)" : "1px solid transparent",
                          color: isActive ? "var(--accent-gold)" : "var(--text-muted)",
                          fontSize: "0.85rem",
                          fontWeight: isActive ? 700 : 500,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.65rem"
                        }}
                      >
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", opacity: 0.7 }}>{num}</span>
                        <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Content Area */}
              <div>
                <div style={{
                  color: "var(--accent-gold)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "0.4rem"
                }}>
                  DIKTAT & RANGKUMAN MATERI AKADEMIK
                </div>
                <h1 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text)", marginBottom: "1.5rem", lineHeight: 1.25 }}>
                  {currentCourse.name}
                </h1>

                {/* Dynamic Diktat Chapters */}
                {Array.isArray(currentCourse.diktat) && currentCourse.diktat.length > 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "2.5rem" }}>
                    {currentCourse.diktat.map((ch, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: "var(--surface)",
                          border: "1px solid var(--border)",
                          borderRadius: "var(--radius-lg)",
                          padding: "1.5rem",
                          boxShadow: "0 4px 20px rgba(0,0,0,0.15)"
                        }}
                      >
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.6rem",
                          marginBottom: "1.25rem"
                        }}>
                          <span style={{ fontSize: "1.2rem" }}>📖</span>
                          <h3 style={{
                            fontSize: "1.2rem",
                            fontWeight: 700,
                            color: "var(--text)",
                            lineHeight: 1.4
                          }}>
                            {ch.title}
                          </h3>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                          {ch.points.map((pt, pIdx) => (
                            <div
                              key={pIdx}
                              style={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: "0.85rem",
                                padding: "0.85rem 1.1rem",
                                borderRadius: "var(--radius-md)",
                                background: "var(--surface-card)",
                                border: "1px solid var(--border-subtle)",
                                fontSize: "0.93rem",
                                lineHeight: 1.65,
                                color: "var(--text)"
                              }}
                            >
                              <span style={{
                                color: "var(--accent-gold)",
                                fontWeight: 800,
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.9rem",
                                flexShrink: 0,
                                marginTop: "2px"
                              }}>
                                ✦
                              </span>
                              <span style={{ whiteSpace: "pre-line", wordBreak: "break-word" }}>{pt}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius-lg)",
                    padding: "2rem",
                    textAlign: "center",
                    color: "var(--text-muted)",
                    marginBottom: "2.5rem"
                  }}>
                    Materi diktat sedang dipersiapkan untuk mata kuliah ini.
                  </div>
                )}

                {/* Footer Bar */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "1.5rem"
                }}>
                  <span style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>
                    Sudah paham? Uji di latihan modul 3.
                  </span>
                  <button
                    onClick={() => { setCurrentView("quiz"); saveAppState(userAnswers, activeCourseId, activeModuleKey, 0, "quiz"); }}
                    className="btn-gold"
                    style={{ padding: "0.65rem 1.4rem", borderRadius: "var(--radius-md)", fontSize: "0.88rem" }}
                  >
                    ← Kembali ke Latihan Soal
                  </button>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* =========================================
            SCREEN 4: LATIHAN SOAL / QUIZ (Page 4 & 6)
           ========================================= */}
        {currentView === "quiz" && (
          <main style={{ maxWidth: "1140px", margin: "2rem auto 4rem auto", width: "100%", padding: "0 1.5rem" }}>
            <div className="quiz-grid">
              {/* Left Column: Question Card & Solution */}
              <div ref={questionCardRef}>
                <div className="quiz-card" style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.75rem",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
                  marginBottom: "1.5rem"
                }}>
                  {/* Meta Tag */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                    <span style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: "var(--accent-gold)",
                      textTransform: "uppercase"
                    }}>
                      SOAL {currentIndex + 1} DARI {totalQuestions}
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-subtle)" }}>
                      Pilih satu jawaban
                    </span>
                  </div>

                  {/* Question Statement in Serif */}
                  <h2 style={{
                    fontSize: "1.45rem",
                    fontWeight: 600,
                    lineHeight: 1.45,
                    color: "var(--text)",
                    marginBottom: "1.25rem",
                    whiteSpace: "pre-line"
                  }}>
                    {currentQ?.question}
                  </h2>

                  {/* Data Pills (e.g. 6 9 4 7 12 6 10) */}
                  {currentQ?.dataPills && (
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
                      {currentQ.dataPills.map((val, i) => (
                        <div
                          key={i}
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "var(--radius-sm)",
                            background: "var(--surface-card)",
                            border: "1px solid var(--border)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.92rem",
                            fontWeight: 700,
                            color: "var(--text)"
                          }}
                        >
                          {val}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Code snippet fallback */}
                  {currentQ?.code && !currentQ?.dataPills && (
                    <pre style={{
                      background: "var(--code-bg)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius-sm)",
                      padding: "0.85rem 1rem",
                      fontSize: "0.84rem",
                      fontFamily: "var(--font-mono)",
                      color: "var(--text)",
                      marginBottom: "1.5rem",
                      overflowX: "auto",
                      WebkitOverflowScrolling: "touch",
                      maxWidth: "100%"
                    }}>
                      <code>{currentQ.code}</code>
                    </pre>
                  )}

                  {/* Essay Workspace or Options (A, B, C, D, E) */}
                  {currentQ?.type === "essay" ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "0.5rem" }}>
                      <textarea
                        defaultValue={typeof window !== "undefined" ? (localStorage.getItem(currentQ.id) || "") : ""}
                        onChange={(e) => {
                          try { localStorage.setItem(currentQ.id, e.target.value); } catch {}
                        }}
                        placeholder="Tulis coretan perhitungan kalkulator atau jawaban essay Anda di sini..."
                        style={{
                          width: "100%",
                          minHeight: "120px",
                          padding: "0.85rem",
                          borderRadius: "var(--radius-md)",
                          border: "1px solid var(--border)",
                          background: "var(--surface-card)",
                          color: "var(--text)",
                          fontSize: "0.92rem",
                          lineHeight: 1.55,
                          resize: "vertical",
                          boxSizing: "border-box"
                        }}
                      />
                      <button
                        className="btn-gold"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(0)}
                        style={{
                          padding: "0.75rem 1.25rem",
                          borderRadius: "9999px",
                          fontSize: "0.9rem",
                          fontWeight: 700,
                          opacity: isAnswered ? 0.65 : 1,
                          cursor: isAnswered ? "default" : "pointer",
                          alignSelf: "flex-start"
                        }}
                      >
                        {isAnswered ? "✓ Pembahasan Essay Terbuka" : "📝 Buka Kunci & Langkah Pembahasan Essay"}
                      </button>
                    </div>
                  ) : (
                  <div style={{ display: "grid", gap: "0.65rem" }}>
                    {currentOptionOrder.map((optIdx, displayIndex) => {
                      let cardBg = "var(--surface-card)";
                      let borderCol = "var(--border)";
                      let textColor = "var(--text)";
                      let letterBg = "var(--surface)";
                      let letterColor = "var(--text-muted)";
                      let letterBorder = "var(--border)";
                      let showCheck = false;
                      let showCross = false;

                      if (isAnswered) {
                        if (optIdx === currentQ.correct) {
                          cardBg = "var(--success-bg)";
                          borderCol = "var(--success-border)";
                          textColor = "var(--success)";
                          letterBg = "var(--success)";
                          letterColor = "#141006";
                          letterBorder = "var(--success)";
                          showCheck = true;
                        } else if (optIdx === userAnswers[currentQ.id]) {
                          cardBg = "var(--danger-bg)";
                          borderCol = "var(--danger-border)";
                          textColor = "var(--danger)";
                          letterBg = "var(--danger)";
                          letterColor = "#ffffff";
                          letterBorder = "var(--danger)";
                          showCross = true;
                        } else {
                          cardBg = "transparent";
                          textColor = "var(--text-subtle)";
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswered}
                          onClick={() => handleSelectAnswer(currentQ.id, optIdx)}
                          className="quiz-option-btn"
                          style={{
                            textAlign: "left",
                            padding: "0.85rem 1.15rem",
                            borderRadius: "var(--radius-md)",
                            background: cardBg,
                            border: `1.5px solid ${borderCol}`,
                            color: textColor,
                            fontSize: "0.95rem",
                            fontWeight: isAnswered && optIdx === currentQ.correct ? 700 : 500,
                            cursor: isAnswered ? "default" : "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.9rem",
                            transition: "all 0.15s ease"
                          }}
                        >
                          <span style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "50%",
                            background: letterBg,
                            border: `1px solid ${letterBorder}`,
                            color: letterColor,
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.8rem",
                            fontWeight: 800,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0
                          }}>
                            {String.fromCharCode(65 + displayIndex)}
                          </span>
                          <span style={{ flex: 1, lineHeight: 1.5, whiteSpace: "pre-line", wordBreak: "break-word" }}>{currentQ.options[optIdx]}</span>
                          {showCheck && <span style={{ color: "var(--success)", fontSize: "1.1rem", fontWeight: 800 }}>✓</span>}
                          {showCross && <span style={{ color: "var(--danger)", fontSize: "1.1rem", fontWeight: 800 }}>✕</span>}
                        </button>
                      );
                    })}
                  </div>
                  )}
                </div>

                {/* Kotak Pembahasan (Trophy Icon & 3-Tier Breakdown) */}
                {isAnswered && (
                  <div
                    ref={explanationRef}
                    className="exp-card"
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius-xl)",
                      padding: "1.75rem 2rem",
                      marginBottom: "1.5rem",
                      boxShadow: "0 6px 20px rgba(0,0,0,0.2)"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", marginBottom: "1.25rem" }}>
                      <span style={{ fontSize: "1.6rem" }}>🏆</span>
                      <div>
                        <h3 style={{ fontSize: "1.2rem", fontWeight: 700, margin: 0, color: "var(--text)" }}>
                          Kotak Pembahasan
                        </h3>
                        <p style={{
                          fontSize: "0.88rem",
                          color: isCorrect ? "var(--success)" : "var(--danger)",
                          margin: "0.2rem 0 0 0",
                          fontWeight: 600
                        }}>
                          {isCorrect
                            ? "✓ Jawabanmu tepat! Konsep terpahami dengan baik."
                            : `Jawabanmu belum tepat. Jawaban yang benar adalah ${String.fromCharCode(65 + currentOptionOrder.indexOf(currentQ.correct))}.`}
                        </p>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "1.15rem", borderTop: "1px solid var(--border)", paddingTop: "1.25rem" }}>
                      {/* Kata Kunci Cepat */}
                      {parsedExp.kataKunci && (
                        <div className="exp-row">
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.06em", color: "var(--sora-primary, var(--accent-gold))", textTransform: "uppercase" }}>
                            🔑 KATA KUNCI CEPAT
                          </span>
                          <span style={{ color: "var(--text)", whiteSpace: "pre-line", lineHeight: 1.6, fontWeight: 500 }}>{parsedExp.kataKunci}</span>
                        </div>
                      )}

                      {/* Konsep Dasar */}
                      {parsedExp.konsep && (
                        <div className="exp-row">
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.06em", color: "var(--accent-gold)", textTransform: "uppercase" }}>
                            KONSEP DASAR
                          </span>
                          <span style={{ color: "var(--text)", whiteSpace: "pre-line", lineHeight: 1.6 }}>{parsedExp.konsep}</span>
                        </div>
                      )}

                      {/* Analisis Penyelesaian */}
                      {parsedExp.analisis && (
                        <div className="exp-row">
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.06em", color: "var(--text-muted)", textTransform: "uppercase" }}>
                            ANALISIS PENYELESAIAN
                          </span>
                          <span style={{ color: "var(--text)", whiteSpace: "pre-line", lineHeight: 1.6 }}>{parsedExp.analisis}</span>
                        </div>
                      )}

                      {/* Poin Kritis */}
                      {parsedExp.kritis && (
                        <div className="exp-row">
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.06em", color: "var(--danger)", textTransform: "uppercase" }}>
                            POIN KRITIS
                          </span>
                          <span style={{ color: "var(--text-muted)", whiteSpace: "pre-line", lineHeight: 1.6 }}>{parsedExp.kritis}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Bottom Navigation Row */}
                <div className="mobile-quiz-nav">
                  <button
                    disabled={currentIndex === 0}
                    onClick={handlePrevQuestion}
                    className="btn-ghost"
                    style={{
                      padding: "0.7rem 1.4rem",
                      borderRadius: "var(--radius-md)",
                      fontSize: "0.88rem",
                      opacity: currentIndex === 0 ? 0.35 : 1
                    }}
                  >
                    ← Sebelumnya
                  </button>

                  <button
                    onClick={handleNextQuestion}
                    className="btn-gold"
                    style={{
                      padding: "0.7rem 1.75rem",
                      borderRadius: "var(--radius-md)",
                      fontSize: "0.92rem"
                    }}
                  >
                    {currentIndex < currentModuleQuestions.length - 1 ? "Berikutnya →" : "Lihat skor modul 🏁"}
                  </button>
                </div>
              </div>

              {/* Right Column: Navigasi Soal & Skor Sementara */}
              <div>
                {/* Card 1: Navigasi Soal */}
                <div style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.5rem",
                  marginBottom: "1.25rem"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                    <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text)" }}>
                      Navigasi soal
                    </span>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-subtle)", fontFamily: "var(--font-mono)" }}>
                      {answeredInModule} dari {totalQuestions}
                    </span>
                  </div>

                  {/* 5x4 Grid of Squares */}
                  <div className="question-nav-grid" style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, 1fr)",
                    gap: "0.45rem",
                    marginBottom: "1.25rem"
                  }}>
                    {currentModuleQuestions.map((q, idx) => {
                      const ans = userAnswers[q.id];
                      const isCurrent = idx === currentIndex;
                      let bg = "var(--surface-card)";
                      let color = "var(--text-muted)";
                      let border = isCurrent ? "1.5px solid var(--text)" : "1px solid var(--border)";

                      if (ans !== undefined) {
                        if (ans === q.correct) {
                          bg = "var(--success-bg)";
                          color = "var(--success)";
                          border = "1px solid var(--success-border)";
                        } else {
                          bg = "var(--danger-bg)";
                          color = "var(--danger)";
                          border = "1px solid var(--danger-border)";
                        }
                      }

                      return (
                        <button
                          key={q.id}
                          onClick={() => { setCurrentIndex(idx); saveAppState(userAnswers, activeCourseId, activeModuleKey, idx, "quiz"); }}
                          style={{
                            height: "38px",
                            borderRadius: "var(--radius-sm)",
                            background: bg,
                            border: border,
                            color: color,
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.85rem",
                            fontWeight: isCurrent ? 800 : 600,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            transition: "all 0.15s"
                          }}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>

                  {/* Legend */}
                  <div style={{ display: "flex", gap: "1rem", fontSize: "0.78rem", color: "var(--text-subtle)" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--success)" }}></span> Benar
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--danger)" }}></span> Salah
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", border: "1px solid var(--border)" }}></span> Belum
                    </span>
                  </div>
                </div>

                {/* Card 2: Skor Sementara */}
                <div style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-xl)",
                  padding: "1.5rem",
                  marginBottom: "1.25rem"
                }}>
                  <div style={{ fontSize: "0.82rem", color: "var(--text-subtle)", marginBottom: "0.4rem" }}>
                    Skor sementara
                  </div>
                  <div style={{
                    fontSize: "2.6rem",
                    fontFamily: "var(--font-serif)",
                    fontWeight: 600,
                    color: "var(--text)",
                    marginBottom: "1rem"
                  }}>
                    {moduleAccuracy}% <span style={{ fontSize: "1rem", fontFamily: "var(--font-sans)", color: "var(--text-muted)" }}>akurasi</span>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1rem" }}>
                    <div style={{
                      background: "var(--surface-card)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius-md)",
                      padding: "0.75rem 1rem"
                    }}>
                      <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--success)" }}>{correctInModule}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-subtle)" }}>Benar</div>
                    </div>
                    <div style={{
                      background: "var(--surface-card)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius-md)",
                      padding: "0.75rem 1rem"
                    }}>
                      <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--danger)" }}>{wrongInModule}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-subtle)" }}>Salah</div>
                    </div>
                  </div>

                  <div style={{ fontSize: "0.75rem", color: "var(--text-subtle)", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span>🗄️</span> Skor tersimpan di perangkat ini
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <button
                    onClick={() => { setCurrentView("summary"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "summary"); }}
                    className="btn-ghost"
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      borderRadius: "var(--radius-md)",
                      fontSize: "0.88rem",
                      fontWeight: 600
                    }}
                  >
                    Lihat skor modul
                  </button>
                  <button
                    onClick={handleResetModule}
                    className="btn-ghost"
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      borderRadius: "var(--radius-md)",
                      fontSize: "0.88rem"
                    }}
                  >
                    ↺ Ulangi modul
                  </button>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* =========================================
            SCREEN: CHEAT SHEET 1 LEMBAR A4 (UAS STP)
           ========================================= */}
        {currentView === "cheatsheet_a4" && (
          <main style={{ maxWidth: "860px", margin: "1.5rem auto 3rem auto", width: "100%", padding: "0 1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
              <button onClick={() => setCurrentView("home")} className="btn-ghost" style={{ padding: "0.5rem 1.1rem", borderRadius: "var(--radius-md)", fontSize: "0.85rem", fontWeight: 600 }}>
                ← Kembali
              </button>
              <button onClick={() => window.print()} className="btn-gold" style={{ padding: "0.5rem 1.15rem", borderRadius: "var(--radius-md)", fontSize: "0.85rem", fontWeight: 700 }}>
                🖨️ Cetak / Print A4
              </button>
            </div>

            <div className="quiz-card" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-xl)", padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", borderBottom: "1px solid var(--border)", paddingBottom: "1rem", marginBottom: "1.25rem" }}>
                <div>
                  <span style={{ background: "var(--sora-yellow)", color: "var(--sora-navy)", fontFamily: "var(--font-mono)", fontSize: "0.72rem", fontWeight: 700, padding: "0.25rem 0.65rem", borderRadius: "9999px" }}>
                    OPEN 1 LEMBAR A4 · KALKULATOR
                  </span>
                  <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--text)", margin: "0.5rem 0 0 0" }}>
                    Cheat Sheet Ringkas UAS STP
                  </h1>
                </div>
                <span style={{ fontSize: "0.8rem", color: "var(--text-subtle)", fontFamily: "var(--font-mono)" }}>
                  5 Pokok Bahasan Inti
                </span>
              </div>

              <div style={{ display: "grid", gap: "0.9rem" }}>
                <div style={{ background: "var(--surface-card)", border: "1px solid var(--border)", borderRadius: "12px", padding: "1rem" }}>
                  <div style={{ fontWeight: 700, color: "var(--text)", marginBottom: "0.35rem" }}>1. Pencacahan & Kombinatorika</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                    • Urutan penting (jabatan/kode): P(n,r) = n! / (n - r)!<br />
                    • Unsur sama: n! / (n₁! · n₂! · ...)<br />
                    • Duduk melingkar (siklis): (n - 1)!<br />
                    • Urutan bebas (tim/kelompok): C(n,r) = n! / [r! (n - r)!]
                  </div>
                </div>

                <div style={{ background: "var(--surface-card)", border: "1px solid var(--border)", borderRadius: "12px", padding: "1rem" }}>
                  <div style={{ fontWeight: 700, color: "var(--text)", marginBottom: "0.35rem" }}>2. Teori Peluang</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                    • P(A) = n(A) / n(S) &nbsp;|&nbsp; Komplemen: P(A&apos;) = 1 - P(A)<br />
                    • Gabungan: P(A ∪ B) = P(A) + P(B) - P(A ∩ B)<br />
                    • Saling bebas (independen): P(A ∩ B) = P(A) × P(B)<br />
                    • Bersyarat: P(A | B) = P(A ∩ B) / P(B)
                  </div>
                </div>

                <div style={{ background: "var(--surface-card)", border: "1px solid var(--border)", borderRadius: "12px", padding: "1rem" }}>
                  <div style={{ fontWeight: 700, color: "var(--text)", marginBottom: "0.35rem" }}>3. Teorema Bayes</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                    • P(Aᵢ | B) = [ P(Aᵢ) · P(B | Aᵢ) ] / P(B)<br />
                    • Peluang Total: P(B) = Σ [ P(Aⱼ) · P(B | Aⱼ) ]<br />
                    • Trik tulis: Kalikan tiap cabang dulu → jumlahkan semua jadi penyebut → bagi cabang yang ditanya.
                  </div>
                </div>

                <div style={{ background: "var(--surface-card)", border: "1px solid var(--border)", borderRadius: "12px", padding: "1rem" }}>
                  <div style={{ fontWeight: 700, color: "var(--text)", marginBottom: "0.35rem" }}>4. Regresi Linier Sederhana (Ŷ = a + bX)</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                    • b = [ n·ΣXY - (ΣX)(ΣY) ] / [ n·ΣX² - (ΣX)² ]<br />
                    • a = (ΣY - b·ΣX) / n &nbsp;atau&nbsp; a = Ȳ - b·X̄<br />
                    • Catatan: Buat tabel 5 kolom (X, Y, X², Y², XY) lalu jumlahkan ke bawah.
                  </div>
                </div>

                <div style={{ background: "var(--surface-card)", border: "1px solid var(--border)", borderRadius: "12px", padding: "1rem" }}>
                  <div style={{ fontWeight: 700, color: "var(--text)", marginBottom: "0.35rem" }}>5. Korelasi & Koefisien Determinasi</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                    • Pearson r = [ n·ΣXY - (ΣX)(ΣY) ] / √( [n·ΣX² - (ΣX)²] · [n·ΣY² - (ΣY)²] )<br />
                    • Rentang: -1 ≤ r ≤ +1 (tanda + searah, - berlawanan; |r| ≥ 0,8 sangat kuat)<br />
                    • Determinasi: R² = r² × 100% &nbsp;|&nbsp; Spearman: ρ = 1 - [ 6·Σdᵢ² ] / [ n(n² - 1) ]
                  </div>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* =========================================
            SCREEN 5: SCORECARD / SUMMARY (Page 5)
           ========================================= */}
        {currentView === "summary" && (
          <main style={{ maxWidth: "1040px", margin: "3rem auto", width: "100%", padding: "0 1.5rem" }}>
            {/* Breadcrumb Header */}
            <div style={{
              color: "var(--accent-gold)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "0.5rem",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem"
            }}>
              <span>⚑</span> {activeCode} · MODUL SELESAI
            </div>
            <h1 style={{ fontSize: "2.6rem", fontWeight: 600, color: "var(--text)", marginBottom: "2.5rem" }}>
              Hasil modul {activeModuleTitle}
            </h1>

            {/* Two Large Score Cards */}
            <div className="summary-grid">
              {/* Left Card: Donut Progress Chart */}
              <div
                className="summary-donut-card"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-xl)",
                  padding: "2rem"
                }}
              >
                {/* SVG Donut Ring */}
                <div style={{ position: "relative", width: "160px", height: "160px", flexShrink: 0 }}>
                  <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: "rotate(-90deg)" }}>
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="var(--surface-card)"
                      strokeWidth="12"
                      fill="transparent"
                    />
                    <circle
                      ref={donutCircleRef}
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="var(--accent-gold)"
                      strokeWidth="12"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 70}
                      strokeDashoffset={2 * Math.PI * 70}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <span ref={counterRef} style={{ fontSize: "2rem", fontWeight: 700, fontFamily: "var(--font-serif)", color: "var(--text)", lineHeight: 1 }}>
                      {moduleAccuracy}%
                    </span>
                    <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-subtle)", letterSpacing: "0.08em", marginTop: "0.25rem" }}>
                      AKURASI
                    </span>
                  </div>
                </div>

                {/* Stat Stack */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", flex: 1 }}>
                  <div style={{ background: "var(--surface-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "0.75rem 1.15rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Jawaban benar</span>
                    <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--success)" }}>{correctInModule}</span>
                  </div>
                  <div style={{ background: "var(--surface-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "0.75rem 1.15rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Jawaban salah</span>
                    <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--danger)" }}>{wrongInModule}</span>
                  </div>
                  <div style={{ background: "var(--surface-card)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "0.75rem 1.15rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Total soal</span>
                    <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--text)" }}>{totalQuestions}</span>
                  </div>
                </div>
              </div>

              {/* Right Card: Ringkasan Per Soal */}
              <div style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-xl)",
                padding: "2rem"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "1.5rem" }}>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 600, color: "var(--text)", margin: 0 }}>
                    Ringkasan per soal
                  </h3>
                  <span style={{ fontSize: "0.75rem", color: "var(--danger)" }}>
                    {wrongIndices.length > 0 ? `Soal ${wrongIndices.join(", ")} perlu diulang` : "Semua soal benar!"}
                  </span>
                </div>

                {/* 5x4 Grid of Squares */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(5, 1fr)",
                  gap: "0.5rem",
                  marginBottom: "1.25rem"
                }}>
                  {currentModuleQuestions.map((q, idx) => {
                    const ans = userAnswers[q.id];
                    let bg = "var(--surface-card)";
                    let color = "var(--text-muted)";
                    let border = "1px solid var(--border)";

                    if (ans !== undefined) {
                      if (ans === q.correct) {
                        bg = "var(--success-bg)";
                        color = "var(--success)";
                        border = "1px solid var(--success-border)";
                      } else {
                        bg = "var(--danger-bg)";
                        color = "var(--danger)";
                        border = "1px solid var(--danger-border)";
                      }
                    }

                    return (
                      <button
                        key={q.id}
                        onClick={() => { setCurrentIndex(idx); setCurrentView("quiz"); saveAppState(userAnswers, activeCourseId, activeModuleKey, idx, "quiz"); }}
                        style={{
                          height: "44px",
                          borderRadius: "var(--radius-sm)",
                          background: bg,
                          border: border,
                          color: color,
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.88rem",
                          fontWeight: 700,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: "flex", gap: "1rem", fontSize: "0.8rem", color: "var(--text-subtle)" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--success)" }}></span> Benar
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--danger)" }}></span> Salah
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="summary-actions-bar">
              <span style={{ fontSize: "0.82rem", color: "var(--text-subtle)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <span>🗄️</span> Hasil ini tersimpan di LocalStorage perangkatmu.
              </span>

              <div className="btn-group" style={{ display: "flex", gap: "0.75rem" }}>
                <button
                  onClick={handleResetModule}
                  className="btn-ghost"
                  style={{ padding: "0.75rem 1.4rem", borderRadius: "var(--radius-md)", fontSize: "0.88rem" }}
                >
                  ↺ Ulangi modul
                </button>
                <button
                  onClick={() => { setCurrentView("home"); saveAppState(userAnswers, activeCourseId, activeModuleKey, 0, "home"); }}
                  className="btn-gold"
                  style={{ padding: "0.75rem 1.6rem", borderRadius: "var(--radius-md)", fontSize: "0.9rem" }}
                >
                  Pilih mata kuliah →
                </button>
              </div>
            </div>
          </main>
        )}

        {/* =========================================
            SCREEN 6: LATIHAN UAP CODING & EVALUATOR
            ========================================= */}
        {currentView === "uap" && (
          <div className="uap-shell">
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", marginBottom: "1rem" }}>
              <div>
                <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text-subtle)", textTransform: "uppercase" }}>
                  Latihan UAP Pemrograman · 13 Soal
                </div>
                <h1 style={{ margin: "0.2rem 0 0 0", fontSize: "1.45rem", fontWeight: 700, color: "var(--text)" }}>
                  Bank Soal Coding &amp; Auto-Evaluator
                </h1>
              </div>
              <button
                onClick={() => { setCurrentView("home"); saveAppState(userAnswers, activeCourseId, activeModuleKey, currentIndex, "home"); }}
                className="btn-ghost"
                style={{ padding: "0.45rem 0.9rem", fontSize: "0.82rem", border: "1px solid var(--border)", borderRadius: "10px", cursor: "pointer" }}
              >
                ← Mata Kuliah
              </button>
            </div>

            <div className="uap-card" style={{ padding: "1rem 1.25rem" }}>
              <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.45rem" }}>BAGIAN EASY (7 SOAL)</div>
              <div className="uap-pills" style={{ marginBottom: "0.75rem" }}>
                {UAP_SOAL.filter(p => p.level === "Easy").map(p => (
                  <button
                    key={p.id}
                    className={`uap-pill ${p.id === activeUap.id ? "active" : ""}`}
                    onClick={() => setActiveUapId(p.id)}
                  >
                    Easy {p.number}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.45rem" }}>BAGIAN MEDIUM (6 SOAL)</div>
              <div className="uap-pills">
                {UAP_SOAL.filter(p => p.level === "Medium").map(p => (
                  <button
                    key={p.id}
                    className={`uap-pill ${p.id === activeUap.id ? "active" : ""}`}
                    onClick={() => setActiveUapId(p.id)}
                  >
                    Med {p.number - 7}
                  </button>
                ))}
              </div>
            </div>

            <div className="uap-card">
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem" }}>
                <span style={{
                  padding: "0.2rem 0.65rem",
                  borderRadius: "999px",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: activeUap.level === "Easy" ? "var(--success)" : "#f59e0b",
                  border: "1px solid currentColor"
                }}>
                  {activeUap.level}
                </span>
                <span style={{ fontSize: "0.78rem", fontFamily: "var(--font-mono)", color: "var(--text-subtle)" }}>
                  Soal #{activeUap.number} dari 13
                </span>
              </div>
              <h2 className="uap-title">{activeUap.title}</h2>
              <p className="uap-desc">{activeUap.description}</p>

              <div className="uap-io-grid">
                <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "12px", padding: "0.85rem" }}>
                  <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-subtle)", textTransform: "uppercase", marginBottom: "0.3rem" }}>Format Input</div>
                  <div style={{ fontSize: "0.84rem", color: "var(--text)", whiteSpace: "pre-wrap" }}>{activeUap.inputFormat}</div>
                </div>
                <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "12px", padding: "0.85rem" }}>
                  <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-subtle)", textTransform: "uppercase", marginBottom: "0.3rem" }}>Format Output &amp; Batasan</div>
                  <div style={{ fontSize: "0.84rem", color: "var(--text)", whiteSpace: "pre-wrap" }}>
                    {activeUap.outputFormat}
                    {"\n\n"}Batasan: {activeUap.constraints}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "1.15rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {(activeUap.examples || []).map((ex, i) => (
                  <div key={i} style={{ border: "1px solid var(--border)", borderRadius: "12px", padding: "0.85rem", background: "var(--surface)" }}>
                    <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.5rem" }}>Contoh Uji {i + 1}</div>
                    <div className="uap-example-grid">
                      <div>
                        <div style={{ fontSize: "0.72rem", fontWeight: 600, color: "var(--text-subtle)", marginBottom: "0.25rem" }}>Input</div>
                        <pre className="uap-pre">{ex.input}</pre>
                      </div>
                      <div>
                        <div style={{ fontSize: "0.72rem", fontWeight: 600, color: "var(--text-subtle)", marginBottom: "0.25rem" }}>Output</div>
                        <pre className="uap-pre">{ex.output}</pre>
                      </div>
                    </div>
                    {ex.explanation && (
                      <div style={{ marginTop: "0.55rem", fontSize: "0.8rem", color: "var(--text-muted)" }}>💡 {ex.explanation}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="uap-card">
              <div style={{ fontSize: "0.98rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.65rem" }}>📤 Upload / Tulis Solusi Anda</div>
              <div className="uap-upload-row">
                <div>
                  <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--text)" }}>
                    {uapUploadedName ? `📄 File dimuat: ${uapUploadedName}` : "Pilih file coding (.java, .txt, .py, .cpp)"}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-subtle)" }}>
                    Atau langsung tulis/tempel kode di editor bawah (tersimpan otomatis per soal).
                  </div>
                </div>
                <input type="file" accept=".java,.txt,.py,.cpp,.c,.js" onChange={handleUapFileUpload} style={{ fontSize: "0.8rem", maxWidth: "100%" }} />
              </div>

              <textarea
                className="uap-editor"
                spellCheck={false}
                value={uapCode}
                onChange={(e) => {
                  const val = e.target.value;
                  setUapCode(val);
                  try { localStorage.setItem("uap_draft_" + activeUap.id, val); } catch (err) {}
                }}
                placeholder="// Tempel atau tulis kode Java solusi Anda di sini..."
              />

              <div className="uap-actions">
                <button
                  onClick={() => setUapEvalResult(evaluateUapSubmission(activeUap, uapCode))}
                  className="btn-gold"
                  style={{ padding: "0.65rem 1.2rem", borderRadius: "10px", fontSize: "0.86rem", fontWeight: 700, cursor: "pointer" }}
                >
                  ⚡ Nilai &amp; Evaluasi (0-100)
                </button>
                <button
                  onClick={() => setUapShowSolution(!uapShowSolution)}
                  className="btn-ghost"
                  style={{ padding: "0.65rem 1.1rem", border: "1px solid var(--border)", borderRadius: "10px", fontSize: "0.84rem", fontWeight: 600, cursor: "pointer" }}
                >
                  {uapShowSolution ? "🙈 Sembunyikan Kode Referensi" : "💻 Lihat Kode Referensi Kamu"}
                </button>
                <button
                  onClick={() => {
                    setUapCode("");
                    setUapUploadedName("");
                    setUapEvalResult(null);
                    try { localStorage.removeItem("uap_draft_" + activeUap.id); } catch (err) {}
                  }}
                  className="btn-ghost"
                  style={{ padding: "0.65rem 1rem", border: "1px solid var(--border)", borderRadius: "10px", fontSize: "0.82rem", color: "var(--text-muted)", cursor: "pointer" }}
                >
                  🗑 Bersihkan
                </button>
              </div>

              {uapShowSolution && (
                <div style={{ marginTop: "1rem" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <span style={{ fontSize: "0.84rem", fontWeight: 700, color: "var(--text)" }}>💻 Kode Referensi Java (Versi Engineer)</span>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(activeUap.solutionJava);
                        setUapCopied(true);
                        setTimeout(() => setUapCopied(false), 1800);
                      }}
                      className="btn-ghost"
                      style={{ padding: "0.4rem 0.85rem", fontSize: "0.78rem", border: "1px solid var(--border)", borderRadius: "8px", cursor: "pointer" }}
                    >
                      {uapCopied ? "✓ Tersalin!" : "📋 Salin Kode"}
                    </button>
                  </div>
                  <pre className="uap-pre">{activeUap.solutionJava}</pre>
                </div>
              )}
            </div>

            {uapEvalResult && (
              <div className="uap-card" style={{ borderLeft: `4px solid ${uapEvalResult.score >= 85 ? "var(--success)" : uapEvalResult.score >= 60 ? "#f59e0b" : "var(--danger)"}` }}>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", marginBottom: "0.75rem" }}>
                  <div>
                    <div style={{ fontSize: "0.74rem", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--text-subtle)", textTransform: "uppercase" }}>
                      Hasil Evaluasi Otomatis (Rubrik Statis)
                    </div>
                    <div style={{ fontSize: "0.9rem", color: "var(--text)", marginTop: "0.25rem" }}>{uapEvalResult.summary}</div>
                  </div>
                  <div style={{ fontSize: "2rem", fontWeight: 800, fontFamily: "var(--font-mono)", color: uapEvalResult.score >= 85 ? "var(--success)" : uapEvalResult.score >= 60 ? "#f59e0b" : "var(--danger)" }}>
                    {uapEvalResult.score}<span style={{ fontSize: "0.95rem", color: "var(--text-subtle)" }}>/100</span>
                  </div>
                </div>
                <div style={{ width: "100%", height: "8px", background: "var(--surface)", borderRadius: "999px", overflow: "hidden", marginBottom: "0.95rem", border: "1px solid var(--border)" }}>
                  <div style={{ width: `${uapEvalResult.score}%`, height: "100%", background: uapEvalResult.score >= 85 ? "var(--success)" : uapEvalResult.score >= 60 ? "#f59e0b" : "var(--danger)", transition: "width 0.35s ease" }} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {uapEvalResult.results.map((r, idx) => (
                    <div key={idx} style={{ padding: "0.6rem 0.75rem", borderRadius: "10px", border: "1px solid var(--border)", background: "var(--surface)", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.65rem" }}>
                      <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                        <span>{r.passed ? "✅" : "❌"}</span>
                        <div>
                          <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "var(--text)" }}>{r.label}</div>
                          {!r.passed && <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>Saran: {r.tip}</div>}
                        </div>
                      </div>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700, color: r.passed ? "var(--success)" : "var(--text-subtle)", whiteSpace: "nowrap" }}>
                        +{r.passed ? r.weight : 0}/{r.weight}
                      </span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "0.75rem", fontSize: "0.75rem", color: "var(--text-subtle)" }}>
                  ℹ️ Catatan: Penilaian menggunakan analisis rubrik statis di browser (tanpa eksekusi JVM). Pastikan juga Anda menguji test case di compiler Java lokal/online.
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
