import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { MATA_KULIAH } from "../data/allCourses.js";
import { UAP_SOAL } from "../data/uapSoal.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const coursesDataJson = JSON.stringify(MATA_KULIAH);
const uapSoalJson = JSON.stringify(UAP_SOAL);

const htmlTemplate = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <meta name="theme-color" content="#0d0e12">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <title>Bank Soal Kuliah - Platform Latihan Ujian & Diktat Akademik</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <style>
    :root {
      --bg: #0d0e12;
      --surface: #14151b;
      --surface-card: #181920;
      --surface-hover: #20222a;
      --border: #23252e;
      --border-subtle: rgba(255, 255, 255, 0.07);
      --border-active: #e5a83b;

      --text: #f3f4f6;
      --text-muted: #9ca3af;
      --text-subtle: #6b7280;

      --accent-gold: #e5a83b;
      --accent-gold-hover: #d4973b;
      --accent-gold-subtle: rgba(229, 168, 59, 0.12);
      --accent-gold-border: rgba(229, 168, 59, 0.35);

      --success: #4ade80;
      --success-bg: rgba(74, 222, 128, 0.1);
      --success-border: rgba(74, 222, 128, 0.35);

      --danger: #f87171;
      --danger-bg: rgba(248, 113, 113, 0.1);
      --danger-border: rgba(248, 113, 113, 0.35);

      --code-bg: #090a0d;
      --font-serif: "Newsreader", "Playfair Display", Georgia, serif;
      --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      --font-mono: "JetBrains Mono", "Fira Code", monospace;

      --radius-sm: 6px;
      --radius-md: 10px;
      --radius-lg: 14px;
      --radius-xl: 18px;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html {
      -webkit-text-size-adjust: 100%;
      text-size-adjust: 100%;
      scroll-behavior: smooth;
    }
    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: var(--font-sans);
      line-height: 1.5;
      min-height: 100vh;
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
      padding-bottom: env(safe-area-inset-bottom, 0px);
    }

    button, a, input {
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
    }
    button {
      min-height: 44px;
    }

    h1, h2, h3, .font-serif {
      font-family: var(--font-serif);
      letter-spacing: -0.015em;
    }
    pre, code, kbd, .font-mono {
      font-family: var(--font-mono);
    }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

    /* Top Bar */
    header {
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      padding: 0.85rem 2rem;
      padding-top: max(0.85rem, env(safe-area-inset-top, 0px));
      position: sticky;
      top: 0;
      z-index: 50;
    }
    .header-inner {
      max-width: 1140px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
    }

    /* Buttons */
    .btn-gold {
      background: var(--accent-gold);
      color: #141006;
      font-weight: 700;
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: transform 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
    }
    .btn-gold:hover {
      background: var(--accent-gold-hover);
      transform: translateY(-1px);
      box-shadow: 0 4px 14px rgba(229, 168, 59, 0.2);
    }
    .btn-ghost {
      background: transparent;
      color: var(--text-muted);
      border: 1px solid var(--border);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      transition: all 0.15s ease;
    }
    .btn-ghost:hover {
      color: var(--text);
      border-color: var(--text-muted);
      background: var(--surface-card);
    }

    .card-hover-fx {
      transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .card-hover-fx:hover {
      transform: translateY(-3px);
      border-color: rgba(229, 168, 59, 0.35);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    }

    /* Base Layout Grids (Desktop) */
    .hero-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 2.5rem;
      align-items: start;
      margin-bottom: 3.5rem;
    }
    .kuis2-card {
      background: #13151b !important;
      border: 1px solid #232734 !important;
      border-radius: 12px !important;
      padding: 1.15rem 1.25rem !important;
      box-shadow: 0 4px 20px rgba(0,0,0,0.25) !important;
      transition: border-color 0.18s ease, transform 0.18s ease !important;
    }
    .kuis2-card:hover {
      border-color: #353b4e !important;
      transform: translateY(-2px);
    }
    .kuis2-card h3 {
      font-size: 1.15rem !important;
      font-weight: 600 !important;
      margin-bottom: 0.45rem !important;
      letter-spacing: -0.01em;
    }
    .kuis2-card p {
      font-size: 0.82rem !important;
      line-height: 1.5 !important;
      margin-bottom: 1rem !important;
    }
    .kuis2-card button {
      padding: 0.52rem 0.95rem !important;
      font-size: 0.8rem !important;
      border-radius: 8px !important;
    }
    
    .kuis2-card p { display: none !important; }
    .quiz-card pre {
      background: #0d0f14 !important;
      border: 1px solid #232734 !important;
      border-radius: 8px !important;
      padding: 0.85rem 1rem !important;
      margin: 0.75rem 0 1.25rem 0 !important;
      font-size: 0.84rem !important;
      line-height: 1.55 !important;
      overflow-x: auto !important;
      max-width: 100% !important;
      width: 100% !important;
      box-sizing: border-box !important;
      white-space: pre !important;
    }
    
    header {
      background: rgba(19, 21, 27, 0.85) !important;
      backdrop-filter: blur(14px) !important;
      -webkit-backdrop-filter: blur(14px) !important;
      border: 1px solid var(--border) !important;
      border-radius: 9999px !important;
      padding: 0.45rem 0.65rem !important;
      margin: 0.75rem auto !important;
      max-width: 1140px !important;
      width: calc(100% - 2rem) !important;
      position: sticky !important;
      top: 0.75rem !important;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35) !important;
    }
    .header-brand-row {
      padding: 0.35rem 0.9rem !important;
      border-radius: 9999px !important;
      background: rgba(255, 255, 255, 0.04) !important;
      border: 1px solid var(--border) !important;
    }
    @media (max-width: 768px) {
      header {
        border-radius: 20px !important;
        width: calc(100% - 1rem) !important;
        margin: 0.5rem auto !important;
        top: 0.5rem !important;
      }
    }
    
    /* Editorial Light-Mode Theme (Inspired by Modern SaaS Reference) */
    :root {
      --bg: #ffffff !important;
      --surface: #f7f7f5 !important;
      --surface-elevated: #ffffff !important;
      --border: #e5e5e2 !important;
      --text: #111111 !important;
      --text-muted: #555555 !important;
      --text-subtle: #777777 !important;
      --accent-gold: #111111 !important;
      --accent-gold-hover: #2b2b2b !important;
      --accent-gold-subtle: #f1f1ee !important;
      --accent-gold-border: #d4d4d0 !important;
      --success: #16a34a !important;
      --danger: #dc2626 !important;
    }
    body {
      background: #ffffff !important;
      background-image: none !important;
      color: #111111 !important;
    }
    h1, h2, h3 {
      font-family: Georgia, "Times New Roman", serif !important;
      letter-spacing: -0.02em !important;
      color: #111111 !important;
    }
    header {
      background: rgba(255, 255, 255, 0.9) !important;
      border: 1px solid #e5e5e2 !important;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05) !important;
    }
    .header-brand-row {
      background: #f4f4f1 !important;
      border: 1px solid #e5e5e2 !important;
      color: #111111 !important;
    }
    .kuis2-card, .course-card, .mode-card, .quiz-card, .exp-card, .summary-donut-card {
      background: #f7f7f5 !important;
      border: 1px solid #e5e5e2 !important;
      border-radius: 20px !important;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.03) !important;
      color: #111111 !important;
    }
    .kuis2-card:hover, .course-card:hover {
      background: #ffffff !important;
      border-color: #111111 !important;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.06) !important;
    }
    .kuis2-card button:first-child, .btn-gold {
      background: #111111 !important;
      color: #ffffff !important;
      border-radius: 9999px !important;
      font-weight: 600 !important;
    }
    .btn-ghost {
      background: #ffffff !important;
      color: #111111 !important;
      border: 1px solid #d4d4d0 !important;
      border-radius: 9999px !important;
    }
    .btn-ghost:hover {
      background: #f1f1ee !important;
      border-color: #111111 !important;
    }
    .quiz-option-btn {
      background: #ffffff !important;
      border: 1px solid #e2e2df !important;
      color: #111111 !important;
      border-radius: 14px !important;
    }
    .quiz-option-btn:hover:not(:disabled) {
      background: #f4f4f1 !important;
      border-color: #111111 !important;
    }
    .quiz-card pre {
      background: #14161a !important;
      color: #f8fafc !important;
      border: 1px solid #27272a !important;
    }
    
    /* Typography & Color Harmony Refinement */
    body {
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      -webkit-font-smoothing: antialiased !important;
      line-height: 1.6 !important;
    }
    h1, .hero-title {
      font-family: Georgia, "Times New Roman", serif !important;
      font-weight: 700 !important;
      line-height: 1.22 !important;
    }
    h2, h3, .quiz-card h2 {
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      font-weight: 600 !important;
      line-height: 1.45 !important;
    }
    .quiz-card h2 {
      font-size: 1.15rem !important;
      color: #111111 !important;
    }
    /* High-contrast accessible badge colors on light surface */
    .kuis2-card:nth-child(1) span[style*="text-transform:uppercase"] { color: #b45309 !important; background: #fef3c7; padding: 0.25rem 0.65rem; border-radius: 9999px; }
    .kuis2-card:nth-child(2) span[style*="text-transform:uppercase"] { color: #0e7490 !important; background: #cffafe; padding: 0.25rem 0.65rem; border-radius: 9999px; }
    .kuis2-card:nth-child(3) span[style*="text-transform:uppercase"] { color: #6d28d9 !important; background: #ede9fe; padding: 0.25rem 0.65rem; border-radius: 9999px; }
    .kuis2-card:nth-child(4) span[style*="text-transform:uppercase"] { color: #047857 !important; background: #d1fae5; padding: 0.25rem 0.65rem; border-radius: 9999px; }
    
    /* High-Contrast Light-Mode Readability Pass */
    :root {
      --text: #111111 !important;
      --text-muted: #404040 !important;
      --text-subtle: #555555 !important;
    }
    main, .quiz-card, .exp-card, .mode-card, .course-card, .summary-donut-card {
      color: #111111 !important;
    }
    .quiz-card pre, .quiz-card pre code {
      color: #f8fafc !important;
    }
    .kuis2-card button:first-child, .kuis2-card button:first-child *, .btn-gold, .btn-gold * {
      color: #ffffff !important;
    }
    .question-nav-grid button {
      color: #111111 !important;
      border-color: #d4d4d0 !important;
    }
    
    /* Fix dark pill badges on light background */
    :root {
      --surface-card: #f1f1ee !important;
    }
    .hero-pills span, span[style*="var(--surface-card)"] {
      background: #f1f1ee !important;
      color: #333333 !important;
      border: 1px solid #e2e2df !important;
    }
    span[style*="PERSIAPAN"], span[style*="rgba(229, 168, 59"] {
      background: #fef3c7 !important;
      color: #92400e !important;
      border: 1px solid #fde68a !important;
    }
    
    /* Unified Editorial Serif Font Across Entire Website */
    body, h1, h2, h3, h4, p, button, input, select, textarea, .quiz-card h2, .kuis2-card h3 {
      font-family: Georgia, "Times New Roman", serif !important;
    }
    pre, code, .font-mono {
      font-family: var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace !important;
    }
    
    /* Responsive Margins & Spacing: lg (>=1024px), md (768px-1023px), sm (<=767px) */
    @media (min-width: 1024px) {
      main { max-width: 1140px !important; margin: 0 auto !important; padding: 2.25rem 2rem 4rem 2rem !important; }
      header { width: calc(100% - 4rem) !important; margin: 1rem auto !important; }
      .kuis2-grid, .courses-grid { gap: 1.25rem !important; }
    }
    @media (min-width: 768px) and (max-width: 1023px) {
      main { max-width: 100% !important; margin: 0 auto !important; padding: 1.75rem 1.5rem 3rem 1.5rem !important; }
      header { width: calc(100% - 2.5rem) !important; margin: 0.75rem auto !important; }
      
    /* Full-width Edge-to-Edge Layout (Mepet Pojok) */
    @media (min-width: 1024px) {
      main { max-width: 100% !important; width: 100% !important; margin: 0 !important; padding: 1.5rem 1.5rem 3rem 1.5rem !important; }
      header { max-width: 100% !important; width: calc(100% - 2rem) !important; margin: 0.75rem 1rem !important; }
      .header-inner { max-width: 100% !important; }
    }
    @media (min-width: 768px) and (max-width: 1023px) {
      main { max-width: 100% !important; width: 100% !important; margin: 0 !important; padding: 1.25rem 1rem 2.5rem 1rem !important; }
      header { max-width: 100% !important; width: calc(100% - 1.5rem) !important; margin: 0.5rem 0.75rem !important; }
    }
    @media (max-width: 767px) {
      main { max-width: 100% !important; width: 100% !important; margin: 0 !important; padding: 0.85rem 0.65rem 2rem 0.65rem !important; }
      header { max-width: 100% !important; width: calc(100% - 0.8rem) !important; margin: 0.4rem 0.4rem !important; }
    }
    
    /* Tight Side Padding (Mepet ke Samping) */
    main { max-width: 100% !important; width: 100% !important; margin: 0 !important; padding: 1.25rem 0.5rem 2.5rem 0.5rem !important; }
    header { max-width: 100% !important; width: calc(100% - 1rem) !important; margin: 0.5rem auto !important; }
    
    /* Sora Blue Gradient Navbar */
    header {
      background: linear-gradient(90deg, #e2edff 0%, #68a4ff 22%, #0066ff 55%, #0047b3 100%) !important;
      border: 1px solid rgba(255, 255, 255, 0.75) !important;
      box-shadow: 0 8px 28px rgba(0, 102, 255, 0.25) !important;
    }
    .header-brand-row {
      background: rgba(255, 255, 255, 0.65) !important;
      border: 1px solid rgba(255, 255, 255, 0.85) !important;
      color: #0a1930 !important;
    }
    .header-brand-row * { color: #0a1930 !important; }
    #navLinks .btn-ghost {
      background: rgba(255, 255, 255, 0.14) !important;
      border: 1px solid rgba(255, 255, 255, 0.5) !important;
      color: #ffffff !important;
    }
    #navLinks .btn-ghost:hover {
      background: rgba(255, 255, 255, 0.26) !important;
      border-color: #ffffff !important;
    }
    
    /* Sora Design System Palette */
    :root {
    --sora-navy: #00036E;
    --sora-dark: #00174F;
    --sora-primary: #0055CB;
    --sora-blue: #006AFE;
    --sora-electric: #0066FF;
    --sora-cyan: #5ED4FF;
    --sora-sky: #6EA8F6;
    --sora-sky-dark: #5093ED;
    --sora-ice: #E6F0FF;
    --sora-royal: #28338B;
    --sora-yellow: #FEE6B0;
    --sora-yellow-dark: #E5DC9C;
    --sora-lead: #004098;
    --sora-admin-bg: #00037A;
    --sora-admin-teal: #055787;
    --sora-card-from: #46B6FE;
    --sora-card-to: #1872E5;
    --sora-btn-from: #94C6FF;
    --sora-btn-via: #75B5F8;
    --sora-btn-to: #5BA5F8;
    --sora-mist: #F8FBFF;
    --sora-muted: #475569;
    --sora-border: #CBD5E1;
    --sora-glow-bg: #BFDBFE;
    --sora-sage: #B8C8BD;
    --sora-lavender: #86A5D2;
      --bg: var(--sora-mist) !important;
      --surface: #ffffff !important;
      --surface-card: var(--sora-ice) !important;
      --border: var(--sora-border) !important;
      --text: var(--sora-dark) !important;
      --text-muted: var(--sora-muted) !important;
      --text-subtle: var(--sora-muted) !important;
      --accent-gold: var(--sora-primary) !important;
      --accent-gold-hover: var(--sora-navy) !important;
      --accent-gold-subtle: var(--sora-ice) !important;
      --accent-gold-border: var(--sora-sky) !important;
    }
    body { background: var(--sora-mist) !important; color: var(--sora-dark) !important; }
    header {
      background: linear-gradient(90deg, var(--sora-ice) 0%, var(--sora-sky) 25%, var(--sora-electric) 60%, var(--sora-primary) 100%) !important;
      border: 1px solid var(--sora-glow-bg) !important;
      box-shadow: 0 8px 28px rgba(0, 85, 203, 0.22) !important;
    }
    .header-brand-row { background: rgba(255, 255, 255, 0.78) !important; border: 1px solid var(--sora-glow-bg) !important; color: var(--sora-navy) !important; }
    .header-brand-row * { color: var(--sora-navy) !important; }
    .kuis2-card, .course-card, .mode-card, .quiz-card, .exp-card, .summary-donut-card {
      background: #ffffff !important;
      border: 1px solid var(--sora-border) !important;
    }
    .kuis2-card:hover, .course-card:hover {
      border-color: var(--sora-blue) !important;
      box-shadow: 0 10px 28px rgba(0, 106, 254, 0.1) !important;
    }
    .kuis2-card button:first-child, .btn-gold {
      background: linear-gradient(135deg, var(--sora-primary) 0%, var(--sora-electric) 100%) !important;
      color: #ffffff !important;
    }
    
    /* Icon & Badge Padding Alignment */
    .kuis2-card span[style*="text-transform:uppercase"], .hero-pills span, span[style*="var(--surface-card)"] {
      display: inline-flex !important;
      align-items: center !important;
      gap: 0.35rem !important;
      padding: 0.32rem 0.8rem !important;
      line-height: 1.25 !important;
      white-space: nowrap !important;
    }
    .kuis2-card button, .btn-ghost, .btn-gold {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 0.45rem !important;
      padding: 0.55rem 1.1rem !important;
      line-height: 1.25 !important;
    }
    
    /* Continuous Ambient Motion Animations */
    @keyframes soraGradientFlow {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes floatGentle {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-6px); }
    }
    header {
      background-size: 200% 200% !important;
      animation: soraGradientFlow 10s ease infinite !important;
    }
    .kuis2-card button:first-child:hover span:first-child {
      transform: translate(2px, -2px) scale(1.1);
      transition: transform 0.2s ease;
    }
    
    /* Final Mobile & Desktop Component Polish */
    button:active { transform: scale(0.97) !important; transition: transform 0.1s ease !important; }
    .kuis2-card, .course-card, .mode-card, .quiz-card, .exp-card {
      box-shadow: 0 4px 18px rgba(0, 23, 79, 0.04) !important;
    }
    .kuis2-card:hover, .course-card:hover {
      box-shadow: 0 12px 30px rgba(0, 102, 255, 0.12) !important;
    }
    
    /* KPI Dashboard Design Polish: tabular-nums & crisp progress bars */
    .summary-donut-card, .card-hover-fx, .quiz-card {
      font-variant-numeric: tabular-nums !important;
    }
    .card-hover-fx div[style*="height:3px"] {
      height: 6px !important;
      border-radius: 9999px !important;
      background: var(--sora-ice) !important;
    }
    .card-hover-fx div[style*="height:100%"] {
      background: linear-gradient(90deg, var(--sora-primary), var(--sora-cyan)) !important;
      border-radius: 9999px !important;
      transition: width 0.4s ease !important;
    }
    
    /* Global Inter Font */
    body, h1, h2, h3, h4, p, button, input, select, textarea, .quiz-card h2, .kuis2-card h3, .hero-title {
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
    }
    
    /* Sora Design System Guideline Compliance */
    html, body { overflow-x: hidden !important; }
    h1, h2 { color: var(--sora-navy) !important; }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
    }
    
    /* Mobile Usability & Touch-Friendly Sizing (<= 767px) */
    @media (max-width: 767px) {
      h1, .hero-title { font-size: 1.7rem !important; line-height: 1.25 !important; }
      .kuis2-card, .course-card, .quiz-card, .exp-card { padding: 1rem !important; border-radius: 16px !important; }
      .kuis2-card span[style*="text-transform:uppercase"] { white-space: normal !important; font-size: 0.7rem !important; }
      .kuis2-card button, .btn-ghost, .btn-gold { min-height: 44px !important; font-size: 0.88rem !important; }
      .quiz-card h2 { font-size: 1.08rem !important; line-height: 1.5 !important; }
      .quiz-card pre { font-size: 0.78rem !important; padding: 0.75rem !important; }
      .quiz-option-btn { min-height: 50px !important; padding: 0.85rem 0.9rem !important; font-size: 0.9rem !important; }
      .mobile-quiz-nav button { min-height: 46px !important; font-size: 0.9rem !important; }
      .question-nav-grid { grid-template-columns: repeat(5, 1fr) !important; gap: 0.45rem !important; }
      .question-nav-grid button { min-height: 42px !important; font-size: 0.85rem !important; }
    }
    
    /* Mobile Hamburger Menu */
    @media (max-width: 767px) {
      .header-inner { flex-direction: row !important; flex-wrap: wrap !important; align-items: center !important; justify-content: space-between !important; gap: 0.5rem !important; }
      #burgerBtn { display: inline-flex !important; }
      #navLinks { display: none !important; width: 100% !important; flex-direction: column !important; gap: 0.4rem !important; padding-top: 0.5rem !important; }
      #navLinks.open { display: flex !important; }
      #navLinks button { width: 100% !important; justify-content: flex-start !important; }
    }
    
    /* Fix Quiz & Diktat Mobile Full-Width Stacking */
    @media (max-width: 767px) {
      main { display: block !important; width: 100% !important; box-sizing: border-box !important; }
      .quiz-grid, .diktat-grid { display: flex !important; flex-direction: column !important; gap: 1rem !important; width: 100% !important; }
      .quiz-card, .exp-card { width: 100% !important; box-sizing: border-box !important; }
      .btn-ghost { white-space: nowrap !important; }
    }
    .kuis2-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1rem !important; }
      .courses-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1rem !important; }
    }
    @media (max-width: 767px) {
      main { max-width: 100% !important; margin: 0 auto !important; padding: 1.15rem 1rem 2.5rem 1rem !important; }
      header { width: calc(100% - 1rem) !important; margin: 0.5rem auto !important; }
      .kuis2-grid, .courses-grid { grid-template-columns: 1fr !important; gap: 0.85rem !important; }
    }
    .kuis2-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    .courses-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1.25rem;
      margin-bottom: 3.5rem;
    }
    .mode-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.75rem;
    }
    .diktat-grid {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 2.5rem;
    }
    .diktat-module-list {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }
    .diktat-theory-row {
      display: grid;
      grid-template-columns: 110px 1fr;
      gap: 1rem;
      font-size: 0.92rem;
      line-height: 1.6;
    }
    .diktat-memory-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }
    .diktat-formula-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    .quiz-grid {
      display: grid;
      grid-template-columns: 1.45fr 1fr;
      gap: 2.5rem;
      align-items: start;
    }
    .exp-row {
      display: grid;
      grid-template-columns: 140px 1fr;
      gap: 1rem;
      font-size: 0.9rem;
      line-height: 1.6;
    }
    .summary-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      margin-bottom: 2.5rem;
    }
    .summary-donut-card {
      display: flex;
      align-items: center;
      gap: 2.5rem;
    }
    .summary-actions-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid var(--border);
      padding-top: 1.5rem;
    }
    .mobile-quiz-nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
    }

    /* Mobile & iPhone 13 Responsiveness (<= 768px, 390px viewport) */
    @media (max-width: 768px) {
      header {
        padding: max(0.65rem, env(safe-area-inset-top, 0px)) 1rem 0.65rem 1rem !important;
      }
      .header-inner {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 0.65rem !important;
      }
      #navLinks {
        display: flex !important;
        align-items: center !important;
        gap: 0.5rem !important;
        overflow-x: auto !important;
        -webkit-overflow-scrolling: touch !important;
        padding-bottom: 4px !important;
        scrollbar-width: none !important;
        width: 100% !important;
      }
      #navLinks::-webkit-scrollbar {
        display: none !important;
      }
      #navLinks button {
        white-space: nowrap !important;
        flex-shrink: 0 !important;
        font-size: 0.8rem !important;
        padding: 0.35rem 0.75rem !important;
        min-height: 36px !important;
      }
      main {
        padding: 0 1rem !important;
        margin-top: 1.25rem !important;
        margin-bottom: 3rem !important;
      }
      .hero-grid {
        grid-template-columns: 1fr !important;
        gap: 1.5rem !important;
        margin-bottom: 2rem !important;
      }
      .hero-title {
        font-size: 1.85rem !important;
        line-height: 1.2 !important;
      }
      .kuis2-grid {
        grid-template-columns: 1fr !important;
        gap: 1.25rem !important;
      }
      .kuis2-card {
        padding: 1.25rem !important;
      }
      .kuis2-card h3 {
        font-size: 1.35rem !important;
      }
      .courses-grid {
        grid-template-columns: 1fr !important;
        gap: 0.85rem !important;
        margin-bottom: 2rem !important;
      }
      .mode-grid {
        grid-template-columns: 1fr !important;
        gap: 1rem !important;
      }
      .mode-card {
        padding: 1.5rem 1.25rem !important;
        min-height: auto !important;
      }
      .diktat-grid {
        grid-template-columns: 1fr !important;
        gap: 1.25rem !important;
      }
      .diktat-module-list {
        display: flex !important;
        flex-direction: row !important;
        overflow-x: auto !important;
        -webkit-overflow-scrolling: touch !important;
        gap: 0.5rem !important;
        padding-bottom: 0.5rem !important;
        scrollbar-width: none !important;
        width: 100% !important;
      }
      .diktat-module-list::-webkit-scrollbar {
        display: none !important;
      }
      .diktat-module-list button {
        white-space: nowrap !important;
        flex-shrink: 0 !important;
        padding: 0.5rem 0.85rem !important;
        min-height: 38px !important;
      }
      .diktat-theory-row {
        grid-template-columns: 1fr !important;
        gap: 0.25rem !important;
      }
      .diktat-memory-grid {
        grid-template-columns: 1fr !important;
        gap: 0.65rem !important;
      }
      .diktat-formula-grid {
        grid-template-columns: 1fr !important;
        gap: 0.65rem !important;
      }
      .quiz-grid {
        grid-template-columns: 1fr !important;
        gap: 1.25rem !important;
      }
      .quiz-card {
        padding: 1.25rem !important;
      }
      .quiz-card h2 {
        font-size: 1.18rem !important;
        line-height: 1.4 !important;
      }
      .quiz-option-btn {
        padding: 0.85rem 1rem !important;
        font-size: 0.92rem !important;
        min-height: 48px !important;
      }
      .exp-card {
        padding: 1.25rem !important;
      }
      .exp-row {
        grid-template-columns: 1fr !important;
        gap: 0.25rem !important;
      }
      .mobile-quiz-nav button {
        flex: 1 !important;
        padding: 0.75rem 0.85rem !important;
        font-size: 0.88rem !important;
        min-height: 44px !important;
      }
      .summary-grid {
        grid-template-columns: 1fr !important;
        gap: 1.25rem !important;
        margin-bottom: 1.5rem !important;
      }
      .summary-donut-card {
        flex-direction: column !important;
        text-align: center !important;
        padding: 1.75rem 1.25rem !important;
        gap: 1.25rem !important;
      }
      .summary-actions-bar {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 1rem !important;
      }
      .summary-actions-bar .btn-group {
        display: flex !important;
        flex-direction: column !important;
        width: 100% !important;
        gap: 0.65rem !important;
      }
      .summary-actions-bar .btn-group button {
        width: 100% !important;
        min-height: 44px !important;
      }
    }

    @media (max-width: 767px) {
      #burgerBtn { display: inline-flex !important; }
      #navLinks { display: none !important; }
      #navLinks.open { display: flex !important; flex-direction: column !important; width: 100% !important; padding-top: 0.5rem !important; }
      main { display: block !important; width: 100% !important; padding: 0.75rem 0.5rem 2rem 0.5rem !important; }
      .quiz-grid, .diktat-grid { display: flex !important; flex-direction: column !important; gap: 1rem !important; width: 100% !important; }
      .quiz-card, .exp-card { width: 100% !important; padding: 1rem !important; box-sizing: border-box !important; }
    }

    /* Slim Navbar & Single-Line Truncated Brand Title */
    header { padding: 0.3rem 0.55rem !important; }
    .header-brand-row { padding: 0.25rem 0.65rem !important; max-width: calc(100% - 52px) !important; overflow: hidden !important; }
    #brandTitle { white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; font-size: 0.9rem !important; display: block !important; max-width: 100% !important; }

    @media (max-width: 767px) {
      #burgerBtn { display: inline-flex !important; flex-shrink: 0 !important; background: rgba(255,255,255,0.88) !important; color: var(--sora-navy) !important; border: 1px solid var(--sora-glow-bg) !important; }
    }

    /* Compact & Proportional sm (<= 767px) Margins, Question, Code/Image & Options */
    @media (max-width: 767px) {
      main { padding: 0.65rem 0.5rem 1.75rem 0.5rem !important; }
      .quiz-card, .exp-card { padding: 0.85rem 0.75rem !important; margin: 0 !important; border-radius: 14px !important; }
      .quiz-card h2 { font-size: 0.96rem !important; line-height: 1.45 !important; margin-bottom: 0.75rem !important; }
      .quiz-card pre { font-size: 0.74rem !important; padding: 0.65rem !important; margin: 0.5rem 0 0.85rem 0 !important; }
      .quiz-card img { max-width: 100% !important; height: auto !important; border-radius: 10px !important; }
      .quiz-option-btn { padding: 0.65rem 0.75rem !important; min-height: 42px !important; font-size: 0.84rem !important; gap: 0.5rem !important; border-radius: 10px !important; }
      .mobile-quiz-nav { margin-top: 0.85rem !important; gap: 0.5rem !important; }
      .mobile-quiz-nav button { padding: 0.55rem 0.75rem !important; min-height: 40px !important; font-size: 0.82rem !important; }
    }

    /* Authoritative QA Bugfixes: Header 1-Row & Anti-Overflow Quiz/Pre */
    @media (min-width: 768px) {
      .header-inner { display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; align-items: center !important; justify-content: space-between !important; gap: 1rem !important; width: 100% !important; }
      #navBrand, .header-brand-row { flex: 0 1 auto !important; min-width: 0 !important; max-width: 55% !important; }
      #navLinks { flex-shrink: 0 !important; flex-wrap: nowrap !important; }
    }
    @media (max-width: 767px) {
      .header-inner { display: flex !important; flex-direction: row !important; flex-wrap: wrap !important; align-items: center !important; justify-content: space-between !important; gap: 0.45rem !important; width: 100% !important; }
      #navBrand, .header-brand-row { flex: 1 1 auto !important; min-width: 0 !important; max-width: calc(100% - 50px) !important; width: auto !important; }
      #burgerBtn { display: inline-flex !important; flex-shrink: 0 !important; width: 38px !important; height: 38px !important; }
      #navLinks { display: none !important; width: 100% !important; flex-direction: column !important; gap: 0.4rem !important; padding-top: 0.45rem !important; }
      #navLinks.open { display: flex !important; }
      #navLinks button { width: 100% !important; justify-content: flex-start !important; }
      main { display: block !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; overflow-x: hidden !important; }
      .quiz-grid, .diktat-grid { display: flex !important; flex-direction: column !important; gap: 1rem !important; width: 100% !important; max-width: 100% !important; min-width: 0 !important; }
      .quiz-grid > div, .diktat-grid > div { min-width: 0 !important; max-width: 100% !important; width: 100% !important; box-sizing: border-box !important; }
      .quiz-card, .exp-card { width: 100% !important; max-width: 100% !important; min-width: 0 !important; box-sizing: border-box !important; overflow-x: hidden !important; }
      .quiz-card pre { display: block !important; width: 100% !important; max-width: 100% !important; overflow-x: auto !important; -webkit-overflow-scrolling: touch !important; box-sizing: border-box !important; }
    }

    /* ==================== LATIHAN UAP RESPONSIVE STYLES (sm / md / lg) ==================== */
    .uap-shell {
      width: 100%;
      max-width: 1180px;
      margin: 1.5rem auto 3rem auto;
      padding: 0 1.5rem;
      box-sizing: border-box;
    }
    .uap-card {
      background: var(--surface-card, #ffffff);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 1.75rem;
      margin-bottom: 1.25rem;
      box-sizing: border-box;
    }
    .uap-title {
      font-size: 1.5rem;
      font-weight: 700;
      line-height: 1.3;
      margin: 0.4rem 0 0.75rem 0;
      color: var(--text);
    }
    .uap-desc {
      font-size: 0.96rem;
      line-height: 1.65;
      color: var(--text);
      white-space: pre-wrap;
      margin: 0;
    }
    .uap-io-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
      margin-top: 1.15rem;
    }
    .uap-example-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.85rem;
      margin-top: 0.5rem;
    }
    .uap-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }
    .uap-pill {
      padding: 0.45rem 0.8rem;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text-muted);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .uap-pill.active {
      background: var(--text);
      color: #ffffff;
      border-color: var(--text);
    }
    .uap-pre {
      background: #0f172a;
      color: #e2e8f0;
      border: 1px solid #1e293b;
      border-radius: 10px;
      padding: 0.9rem 1rem;
      font-family: var(--font-mono);
      font-size: 0.83rem;
      line-height: 1.55;
      overflow-x: auto;
      max-width: 100%;
      box-sizing: border-box;
      margin: 0;
      white-space: pre;
    }
    .uap-editor {
      width: 100%;
      min-height: 300px;
      padding: 1rem;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: #0f172a;
      color: #f8fafc;
      font-family: var(--font-mono);
      font-size: 0.86rem;
      line-height: 1.55;
      resize: vertical;
      box-sizing: border-box;
    }
    .uap-upload-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.85rem 1rem;
      border: 1.5px dashed var(--border);
      border-radius: 12px;
      background: var(--surface);
      margin-bottom: 0.85rem;
    }
    .uap-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.65rem;
      margin-top: 0.9rem;
    }
    /* md: 768px - 1023px */
    @media (min-width: 768px) and (max-width: 1023px) {
      .uap-shell { max-width: 960px; padding: 0 1.25rem; margin: 1.25rem auto 2.5rem auto; }
      .uap-card { padding: 1.35rem; border-radius: 14px; }
      .uap-title { font-size: 1.3rem; }
      .uap-desc { font-size: 0.92rem; }
      .uap-pre { font-size: 0.8rem; padding: 0.8rem; }
      .uap-editor { min-height: 240px; font-size: 0.82rem; }
    }
    /* sm: <= 767px */
    @media (max-width: 767px) {
      .uap-shell { padding: 0 0.65rem; margin: 0.85rem auto 2rem auto; }
      .uap-card { padding: 1rem 0.9rem; border-radius: 12px; margin-bottom: 0.9rem; }
      .uap-title { font-size: 1.08rem; }
      .uap-desc { font-size: 0.84rem; line-height: 1.55; }
      .uap-io-grid, .uap-example-grid { grid-template-columns: 1fr; gap: 0.75rem; }
      .uap-pill { padding: 0.38rem 0.65rem; font-size: 0.74rem; }
      .uap-pre { font-size: 0.74rem; padding: 0.7rem; }
      .uap-editor { min-height: 190px; font-size: 0.76rem; padding: 0.75rem; }
      .uap-upload-row { padding: 0.75rem; }
      .uap-actions button { width: 100%; justify-content: center; }
    }
  </style>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
</head>
<body>
  <!-- Top Bar -->
  <header>
    <div class="header-inner">
      <div id="navBrand" class="header-brand-row" onclick="switchView('home')" style="display:flex; align-items:center; gap:0.6rem; cursor:pointer;">
        <div style="width:30px; height:30px; border:1.5px solid var(--border); border-radius:6px; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-family:var(--font-serif); font-weight:700; font-size:1rem; color:var(--text);">
          B
        </div>
        <span id="brandTitle" style="font-size:1rem; font-weight:700; letter-spacing:-0.01em;">
          Bank Soal
        </span>
      </div>

      <button id="burgerBtn" onclick="toggleMobileMenu()" aria-label="Menu" style="display:none; align-items:center; justify-content:center; width:40px; height:40px; border-radius:9999px; background:rgba(255,255,255,0.22); border:1px solid rgba(255,255,255,0.6); color:#ffffff; font-size:1.2rem; cursor:pointer;">☰</button>
      <div id="navLinks" style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
        <button onclick="switchView('home')" class="btn-ghost" style="padding:0.5rem 1.15rem; font-weight:600; font-size:0.85rem; white-space:nowrap;">Mata kuliah</button>
        <button onclick="switchView('uap')" class="btn-ghost" style="padding:0.5rem 1.15rem; font-weight:600; font-size:0.85rem; white-space:nowrap;">Latihan UAP</button>
        <button onclick="switchView('summary')" class="btn-ghost" style="padding:0.5rem 1.15rem; font-weight:500; font-size:0.85rem; white-space:nowrap;">Riwayat skor</button>
        <button onclick="switchView('diktat')" class="btn-ghost" style="padding:0.5rem 1.15rem; font-weight:500; font-size:0.85rem; white-space:nowrap;">Ringkasan materi</button>
      </div>
    </div>
  </header>

  <!-- Main View Container -->
  <div id="mainContainer" style="flex:1; display:flex; flex-direction:column; width:100%; min-width:0;"></div>

  <script>
    const COURSES = ${coursesDataJson};
    const UAP_SOAL = ${uapSoalJson};
    const COURSE_CODES = {
      pemdas: "Pemrograman Dasar",
      aok: "AOK",
      kalkulus: "Kalkulus",
      pkk: "PKK",
      rpl: "RPL",
      statprob: "Statistika",
      agama: "PAI"
    };
    const COURSE_MODULES = {
      pemdas: "8 modul · 160 soal",
      aok: "14 modul · 149 soal",
      kalkulus: "10 modul · 200 soal",
      pkk: "5 modul · 100 soal",
      rpl: "2 modul · 55 soal",
      statprob: "6 modul · 120 soal",
      agama: "4 modul · 80 soal"
    };

    let currentView = "home"; // 'home' | 'mode_select' | 'diktat' | 'quiz' | 'summary'
    let currentCourseIndex = 5; // default to STAT
    let currentModuleKey = "ukuran_pemusatan";
    let currentQuestionIndex = 0;
    let userAnswers = {};
    let activeUapId = "uap_easy_1";
    let uapShowSolution = false;
    let uapUploadedName = "";
    let uapEvalResult = null;
    let optionOrders = new Map();
    const OPTION_LETTERS = "ABCDE";

    function shuffleArray(items) {
      for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
      }
      return items;
    }

    function createOptionOrders(questions) {
      return questions.map(question => {
        const order = question.options.map((_, index) => index);
        const hasFixedLabels = /\\b(?:opsi|pilihan|jawaban)\\s+[a-e]\\b|^\\s*\\/\\/\\s*[a-e][.)]\\s/im
          .test(question.question + "\\n" + (question.code || "")) ||
          question.options.some(option => /^[a-e][.)]\\s/i.test(option));
        if (hasFixedLabels || order.length < 2) {
          return [question, order];
        }
        shuffleArray(order);
        return [question, order];
      });
    }

    function remapOptionReferences(explanation, order) {
      if (!explanation) return explanation;
      return explanation.replace(/\\b((?:opsi|pilihan|jawaban)\\s+)([a-e])\\b/gi, (reference, prefix, letter) => {
        const displayIndex = order.indexOf(OPTION_LETTERS.indexOf(letter.toUpperCase()));
        if (displayIndex < 0) return reference;
        const displayLetter = OPTION_LETTERS[displayIndex];
        return prefix + (letter === letter.toLowerCase() ? displayLetter.toLowerCase() : displayLetter);
      });
    }

    function buildOptionOrders() {
      optionOrders = new Map(COURSES.flatMap(course =>
        Object.values(course.bankSoal).flatMap(questions => createOptionOrders(questions))
      ));
    }

    function init() {
      buildOptionOrders();
      try {
        ["bank_soal_filkom_v3", "bank_soal_filkom_v2", "bank_soal_filkom_v1", "belajar_pemdas_answers"].forEach(k => {
          try { localStorage.removeItem(k); } catch (e) {}
        });
        const saved = localStorage.getItem("bank_soal_kuliah_v3");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.userAnswers) userAnswers = parsed.userAnswers;
          if (typeof parsed.activeCourseIndex === "number") currentCourseIndex = parsed.activeCourseIndex;
          if (parsed.activeModuleKey) currentModuleKey = parsed.activeModuleKey;
          if (typeof parsed.currentIndex === "number") currentQuestionIndex = parsed.currentIndex;
          if (parsed.currentView) currentView = parsed.currentView;
        }
      } catch (e) {}

      renderView();
    }

    function saveState() {
      try {
        localStorage.setItem("bank_soal_kuliah_v3", JSON.stringify({
          userAnswers,
          activeCourseIndex: currentCourseIndex,
          activeModuleKey: currentModuleKey,
          currentIndex: currentQuestionIndex,
          currentView
        }));
      } catch (e) {}
    }

    function toggleMobileMenu() {
      const nav = document.getElementById("navLinks");
      if (nav) nav.classList.toggle("open");
    }

    function switchView(view) {
      const nav = document.getElementById("navLinks");
      if (nav) nav.classList.remove("open");
      currentView = view;
      saveState();
      renderView();
      if (window.gsap) {
        gsap.fromTo("#mainContainer", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
        if (document.querySelectorAll(".kuis2-card").length) {
          gsap.fromTo(".kuis2-card", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power2.out", clearProps: "transform" });
        }
        if (document.querySelectorAll(".card-hover-fx").length) {
          gsap.fromTo(".card-hover-fx", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: "power2.out", clearProps: "transform" });
        }
        if (document.querySelectorAll(".quiz-option-btn").length) {
          gsap.fromTo(".quiz-option-btn", { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.04, ease: "power2.out", clearProps: "transform" });
        }
        if (document.querySelector(".exp-card")) {
          gsap.fromTo(".exp-card", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
        }
      }
    }

    function renderView() {
      const container = document.getElementById("mainContainer");
      const course = COURSES[currentCourseIndex] || COURSES[0];
      const code = COURSE_CODES[course.id] || course.id.toUpperCase();
      const questions = course.bankSoal[currentModuleKey] || Object.values(course.bankSoal)[0] || [];

      // Update Nav Brand
      const brandTitle = document.getElementById("brandTitle");
      if (currentView === "quiz") {
        brandTitle.innerHTML = \`\${code} <span style="color:var(--text-subtle)">/</span> <span style="color:var(--text-muted)">Modul \${currentQuestionIndex + 1} · \${course.moduleNames[currentModuleKey] || "Ukuran Pemusatan Data"}</span>\`;
      } else if (currentView === "uap") {
        const uapProb = UAP_SOAL.find(p => p.id === activeUapId) || UAP_SOAL[0];
        brandTitle.innerText = "Latihan UAP · Soal " + uapProb.number;
      } else {
        brandTitle.innerText = "Bank Soal";
      }

      if (currentView === "home") {
        renderHomeScreen(container);
      } else if (currentView === "mode_select") {
        renderModeSelectScreen(container, course, code);
      } else if (currentView === "diktat") {
        renderDiktatScreen(container, course, code);
      } else if (currentView === "quiz") {
        renderQuizScreen(container, course, code, questions);
      } else if (currentView === "cheatsheet_a4") {
        renderCheatsheetA4Screen(container);
      } else if (currentView === "uap") {
        renderUapScreen(container);
      } else if (currentView === "summary") {
        renderSummaryScreen(container, course, code, questions);
      }
    }

    function renderHomeScreen(container) {
      let gridHtml = "";
      COURSES.forEach((c, idx) => {
        const code = COURSE_CODES[c.id] || c.id.toUpperCase();
        const modCount = COURSE_MODULES[c.id] || "6 modul · 120 soal";
        const totalQ = Object.values(c.bankSoal).flat();
        const answered = totalQ.filter(q => userAnswers[q.id] !== undefined).length;
        const progress = totalQ.length > 0 ? Math.round((answered / totalQ.length) * 100) : 0;

        gridHtml += \`
          <div onclick="selectCourse(\${idx})" class="card-hover-fx" style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-lg); padding:1.5rem; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; min-height:165px;">
            <div>
              <div style="font-size:1.45rem; font-weight:700; font-family:var(--font-serif); color:var(--text); margin-bottom:0.25rem;">
                \${code}
              </div>
              <div style="font-size:0.82rem; color:var(--text-subtle);">
                \${modCount}
              </div>
            </div>

            <div style="margin-top:1.75rem;">
              <div style="width:100%; height:3px; background:var(--surface-card); border-radius:2px; overflow:hidden; margin-bottom:0.65rem;">
                <div style="height:100%; width:\${progress}%; background:var(--accent-gold);"></div>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:0.8rem; color:var(--text-muted);">
                  \${progress > 0 ? progress + "% selesai" : "Belum dimulai"}
                </span>
                <div style="width:28px; height:28px; border-radius:50%; border:1px solid var(--border); display:flex; align-items:center; justify-content:center; font-size:0.85rem; color:var(--text-muted);">
                  →
                </div>
              </div>
            </div>
          </div>
        \`;
      });

      container.innerHTML = \`
        <main style="max-width:1140px; margin:2.5rem auto 4rem auto; width:100%; padding:0 1.5rem;">
          <div class="hero-grid">
            <div>
              <div style="color:var(--accent-gold); font-family:var(--font-mono); font-size:0.75rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:0.75rem;">
                BANK SOAL KULIAH
              </div>
              <h1 class="hero-title" style="font-weight:600; line-height:1.15; margin-bottom:1.25rem; color:var(--text);">
                Pilih mata kuliah, lalu<br />mulai latihan.
              </h1>
              <p style="font-size:0.98rem; line-height:1.6; color:var(--text-muted); max-width:520px; margin-bottom:1.5rem;">
                Setiap jawaban dinilai saat kamu memilih opsi. Skor tersimpan di perangkatmu, dan tiap soal punya kotak pembahasan.
              </p>
              <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
                <div style="background:var(--surface-card); border:1px solid var(--border); padding:0.35rem 0.85rem; border-radius:9999px; font-size:0.82rem; color:var(--text-muted); display:flex; align-items:center; gap:0.4rem;">
                  <span style="color:var(--accent-gold);">✓</span> Opsi A sampai E
                </div>
                <div style="background:var(--surface-card); border:1px solid var(--border); padding:0.35rem 0.85rem; border-radius:9999px; font-size:0.82rem; color:var(--text-muted); display:flex; align-items:center; gap:0.4rem;">
                  <span style="color:var(--accent-gold);">✓</span> Satu soal per layar
                </div>
                <div style="background:var(--surface-card); border:1px solid var(--border); padding:0.35rem 0.85rem; border-radius:9999px; font-size:0.82rem; color:var(--text-muted); display:flex; align-items:center; gap:0.4rem;">
                  <span style="color:var(--accent-gold);">✓</span> Ringkasan materi
                </div>
              </div>
            </div>

            <!-- Lanjutkan Card -->
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-xl); padding:1.75rem 2rem; box-shadow:0 10px 30px rgba(0,0,0,0.3);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                <span style="font-family:var(--font-mono); font-size:0.75rem; font-weight:700; letter-spacing:0.08em; color:var(--text-subtle); text-transform:uppercase;">LANJUTKAN</span>
                <span style="background:var(--surface-hover); border:1px solid var(--border); padding:0.2rem 0.65rem; border-radius:9999px; font-size:0.75rem; color:var(--text-muted);">Modul 3</span>
              </div>
              <div style="font-size:2.2rem; font-weight:800; font-family:var(--font-serif); color:var(--text); line-height:1;">STAT</div>
              <div style="font-size:0.95rem; color:var(--text-muted); margin-top:0.35rem; margin-bottom:1.5rem;">Ukuran Pemusatan Data</div>
              <div style="display:flex; justify-content:space-between; font-size:0.85rem; color:var(--text-muted); border-top:1px solid var(--border); padding-top:0.85rem; margin-bottom:1.5rem;">
                <span>Soal 7 dari 20</span>
                <span>Akurasi 83%</span>
              </div>
              <button onclick="selectCourse(5); currentModuleKey='ukuran_pemusatan'; switchView('quiz');" class="btn-gold" style="width:100%; padding:0.85rem; border-radius:var(--radius-md); font-size:0.92rem;">
                Lanjutkan latihan →
              </button>
            </div>
          </div>

          <!-- SPECIAL DEDICATED SECTION: SIMULASI & PREDIKSI KUIS 2 (AOK & PEMDAS) -->
          <div style="margin-bottom:3.5rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.25rem;">
              <div style="display:flex; align-items:center; gap:0.6rem;">
                <span style="background:#fef3c7; color:#92400e; border:1px solid #fde68a; font-size:0.72rem; font-weight:800; letter-spacing:0.08em; text-transform:uppercase; padding:0.25rem 0.65rem; border-radius:9999px;">
                  ⚡ PERSIAPAN INTENSIF KUIS 2 BESOK
                </span>
                <span style="color:var(--text-muted); font-size:0.85rem;">
                  Dua Paket Drill Prediksi Ujian
                </span>
              </div>
              <span style="font-size:0.8rem; color:var(--text-subtle); font-family:var(--font-mono);">
                Total 80 Soal Prediksi (40 Soal / Matkul) · Pembahasan Instan Per Langkah
              </span>
            </div>

            <div class="kuis2-grid">
              <!-- CARD 1: PREDIKSI KUIS 2 AOK -->
              <div class="kuis2-card" style="background:linear-gradient(135deg, rgba(212, 175, 55, 0.08) 0%, rgba(18, 18, 22, 0.98) 100%); border:1.5px solid var(--accent-gold-border); border-radius:var(--radius-xl); padding:1.75rem; box-shadow:0 10px 35px rgba(0,0,0,0.3); display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                    <span style="color:var(--accent-gold); font-family:var(--font-mono); font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">
                      🖥️ AOK · SEMUA BAB
                    </span>
                    <span style="font-size:0.78rem; color:var(--text-subtle); font-family:var(--font-mono);">
                      40 Soal Studi Kasus
                    </span>
                  </div>

                  <h3 style="font-size:1.65rem; fontWeight:600; color:var(--text); margin-bottom:0.75rem; line-height:1.3;">
                    Prediksi Kuis 2 AOK
                  </h3>

                  <p style="font-size:0.9rem; line-height:1.6; color:var(--text-muted); margin-bottom:1.5rem;">
                    Mencakup Bab 1–10, 13–14 & Logika Digital. Soal perhitungan: <strong>Hukum Amdahl</strong>, <strong>IEEE 754 Floating Point</strong>, <strong>Algoritma Booth</strong>, <strong>Cache 4-Way</strong>, <strong>Hamming Code SEC-DED</strong>, <strong>TLB & EAT</strong>, <strong>Little-Endian</strong>, <strong>Pipeline Hazards</strong>, <strong>DMA</strong>, <strong>RAID 6</strong>, <strong>Komputer IAS</strong>, dan <strong>ARM ISA</strong>.
                  </p>
                </div>

                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
                  <button onclick="launchKuis2Drill('aok', 'quiz')" class="btn-gold" style="padding:0.75rem 1.4rem; border-radius:var(--radius-md); font-size:0.88rem; font-weight:700; display:flex; align-items:center; gap:0.45rem; cursor:pointer;">
                    <span>🚀</span> <span>Mulai</span>
                  </button>
                  <button onclick="launchKuis2Drill('aok', 'diktat')" class="btn-ghost" style="padding:0.75rem 1.15rem; border-radius:var(--radius-md); font-size:0.85rem; display:flex; align-items:center; gap:0.4rem; cursor:pointer;">
                    <span>📖</span> <span>Formula & Rumus</span>
                  </button>
                </div>
              </div>

              <!-- CARD 2: PREDIKSI KUIS 2 PEMDAS -->
              <div class="kuis2-card" style="background:linear-gradient(135deg, rgba(0, 169, 181, 0.08) 0%, rgba(18, 20, 24, 0.98) 100%); border:1.5px solid rgba(0, 169, 181, 0.35); border-radius:var(--radius-xl); padding:1.75rem; box-shadow:0 10px 35px rgba(0,0,0,0.3); display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                    <span style="color:#00d2df; font-family:var(--font-mono); font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">
                      💻 PEMDAS · POST-UTS & OOP
                    </span>
                    <span style="font-size:0.78rem; color:var(--text-subtle); font-family:var(--font-mono);">
                      40 Soal Studi Kasus
                    </span>
                  </div>

                  <h3 style="font-size:1.65rem; fontWeight:600; color:var(--text); margin-bottom:0.75rem; line-height:1.3;">
                    Prediksi Kuis 2 Pemdas (Java)
                  </h3>

                  <p style="font-size:0.9rem; line-height:1.6; color:var(--text-muted); margin-bottom:1.5rem;">
                    Mencakup materi pasca-UTS hingga OOP: <strong>Pass-by-Value & Heap Mutation</strong>, <strong>Call Stack Rekursi</strong>, <strong>String Pool (== vs .equals())</strong>, <strong>Ragged Array 2D</strong>, <strong>Binary Search</strong>, <strong>Bubble Sort Pass</strong>, <strong>Static vs Instance</strong>, <strong>Constructor this() & super()</strong>, <strong>Dynamic Dispatch</strong>, <strong>Array of Objects</strong>, dan <strong>Blok finally</strong>.
                  </p>
                </div>

                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
                  <button onclick="launchKuis2Drill('pemdas', 'quiz')" style="background:#00A9B5; color:#ffffff; border:none; padding:0.75rem 1.4rem; border-radius:var(--radius-md); font-size:0.88rem; font-weight:700; display:flex; align-items:center; gap:0.45rem; cursor:pointer;">
                    <span>🚀</span> <span>Mulai</span>
                  </button>
                  <button onclick="launchKuis2Drill('pemdas', 'diktat')" class="btn-ghost" style="padding:0.75rem 1.15rem; border-radius:var(--radius-md); font-size:0.85rem; display:flex; align-items:center; gap:0.4rem; cursor:pointer;">
                    <span>📖</span> <span>Cheat Sheet OOP</span>
                  </button>
                </div>
              </div>

              <!-- CARD 3: PREDIKSI BOCORAN UAS PEMDAS -->
              <div class="kuis2-card" style="background:linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(18, 18, 24, 0.98) 100%); border:1.5px solid rgba(139, 92, 246, 0.35); border-radius:var(--radius-xl); padding:1.75rem; box-shadow:0 10px 35px rgba(0,0,0,0.3); display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                    <span style="color:#a78bfa; font-family:var(--font-mono); font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">🎓 PEMDAS · UAS FINAL</span>
                    <span style="font-size:0.78rem; color:var(--text-subtle); font-family:var(--font-mono);">50 Soal Bocoran UAS</span>
                  </div>
                  <h3 style="font-size:1.65rem; font-weight:600; color:var(--text); margin-bottom:0.75rem; line-height:1.3;">Prediksi Bocoran UAS Pemdas (50 Soal)</h3>
                  <p style="font-size:0.9rem; line-height:1.6; color:var(--text-muted); margin-bottom:1.5rem;">Berdasarkan bocoran soal UAS: <strong>OOP & Class Design</strong>, <strong>Constructor & Overloading</strong>, <strong>Access Modifier</strong>, <strong>Method & Static</strong>, <strong>Rekursi</strong>, <strong>Inheritance & Polymorphism</strong>, <strong>Interface & Abstract</strong>. 50 soal pilihan ganda dengan pembahasan instan.</p>
                </div>
                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
                  <button onclick="launchUASDrill('quiz')" style="background:#8b5cf6; color:#ffffff; border:none; padding:0.75rem 1.4rem; border-radius:var(--radius-md); font-size:0.88rem; font-weight:700; display:flex; align-items:center; gap:0.45rem; cursor:pointer;"><span>🚀</span> <span>Mulai</span></button>
                  <button onclick="launchUASDrill('diktat')" class="btn-ghost" style="padding:0.75rem 1.15rem; border-radius:var(--radius-md); font-size:0.85rem; display:flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📖</span> <span>Diktat Materi UAS</span></button>
                </div>
              </div>

              <!-- CARD 4: PREDIKSI UAS PKK (50 SOAL) -->
              <div class="kuis2-card" style="background:linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(16, 24, 22, 0.98) 100%); border:1.5px solid rgba(16, 185, 129, 0.35); border-radius:var(--radius-xl); padding:1.75rem; box-shadow:0 10px 35px rgba(0,0,0,0.3); display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                    <span style="color:#34d399; font-family:var(--font-mono); font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">🌐 PKK · SESUAI KISI-KISI UAS</span>
                    <span style="font-size:0.78rem; color:var(--text-subtle); font-family:var(--font-mono);">50 Soal Pilihan Ganda</span>
                  </div>
                  <h3 style="font-size:1.65rem; font-weight:600; color:var(--text); margin-bottom:0.75rem; line-height:1.3;">Prediksi UAS PKK (50 Soal)</h3>
                  <p style="font-size:0.9rem; line-height:1.6; color:var(--text-muted); margin-bottom:1.5rem;">Disusun sesuai Rekap Kisi-Kisi UAS COM60016 (6 Sub-CPMK): <strong>Sistem Komputer</strong>, <strong>BoK & KKNI</strong>, <strong>Computational, System & Critical Thinking</strong>, <strong>Emerging Tech (AI, IoT, Big Data 3V, Blockchain)</strong>, <strong>Social Engineering & UU PDP</strong>, serta <strong>Career Planning</strong>.</p>
                </div>
                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
                  <button onclick="launchPkkUasDrill('quiz')" style="background:#10B981; color:#ffffff; border:none; padding:0.75rem 1.4rem; border-radius:var(--radius-md); font-size:0.88rem; font-weight:700; display:flex; align-items:center; gap:0.45rem; cursor:pointer;"><span>🚀</span> <span>Mulai</span></button>
                  <button onclick="launchPkkUasDrill('diktat')" class="btn-ghost" style="padding:0.75rem 1.15rem; border-radius:var(--radius-md); font-size:0.85rem; display:flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📖</span> <span>Diktat Materi PKK</span></button>
                </div>
              </div>

              <!-- CARD 5: PREDIKSI UAS STP -->
              <div class="kuis2-card" style="background:#ffffff; border:1px solid var(--sora-border); border-radius:var(--radius-xl); padding:1.15rem 1.25rem; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; gap:0.5rem; flex-wrap:wrap;">
                    <span style="color:var(--sora-primary); background:var(--sora-ice); font-family:var(--font-mono); font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; padding:0.32rem 0.8rem; border-radius:9999px;">📊 STP · OPEN 1 A4 + KALKULATOR</span>
                    <span style="font-size:0.78rem; color:var(--text-subtle); font-family:var(--font-mono);">5 Paket Essay × 5 Bab</span>
                  </div>
                  <h3 style="font-size:1.15rem; font-weight:600; color:var(--text); margin-bottom:0.45rem; line-height:1.3;">Prediksi UAS STP (25 Soal Essay)</h3>
                </div>
                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
                  <button onclick="launchStpUasDrill('quiz')" style="background:linear-gradient(135deg, var(--sora-primary), var(--sora-electric)); color:#ffffff; border:none; padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; font-weight:700; display:inline-flex; align-items:center; gap:0.45rem; cursor:pointer;"><span>🚀</span> <span>Mulai</span></button>
                  <button onclick="launchStpEssayDrill()" class="btn-ghost" style="padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; font-weight:600; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📝</span> <span>5 Soal Essay</span></button>
                  <button onclick="switchView('cheatsheet_a4')" style="background:#FEE6B0; color:#00036E; border:1.5px solid #d4b85c; padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; font-weight:700; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📄</span> <span>Cheat Sheet A4</span></button>
                  <button onclick="launchStpUasDrill('diktat')" class="btn-ghost" style="padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📖</span> <span>Materi STP</span></button>
                </div>
              </div>

              <!-- CARD 6: PREDIKSI UAS RPL (50 SOAL) -->
              <div class="kuis2-card" style="background:#ffffff; border:1px solid var(--sora-border); border-radius:var(--radius-xl); padding:1.15rem 1.25rem; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; gap:0.5rem; flex-wrap:wrap;">
                    <span style="color:#b45309; background:#fef3c7; font-family:var(--font-mono); font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; padding:0.32rem 0.8rem; border-radius:9999px;">⚙️ RPL · PEKAN 9–11 (CIF61101)</span>
                    <span style="font-size:0.78rem; color:var(--text-subtle); font-family:var(--font-mono);">50 Soal Pilihan Ganda</span>
                  </div>
                  <h3 style="font-size:1.15rem; font-weight:600; color:var(--text); margin-bottom:0.45rem; line-height:1.3;">Prediksi UAS RPL (50 Soal)</h3>
                  <p style="font-size:0.9rem; line-height:1.6; color:var(--text-muted); margin-bottom:1.5rem;">Mencakup 5 materi slide kuliah: <strong>Implementasi (9a)</strong>, <strong>Konsep Pengujian (9b)</strong>, <strong>Equivalence Partitioning &amp; BVA (10a)</strong>, <strong>Deployment &amp; CI/CD (10b)</strong>, serta <strong>Evolusi &amp; Pemeliharaan (11a)</strong>.</p>
                </div>
                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
                  <button onclick="launchRplUasDrill('quiz')" style="background:#d97706; color:#ffffff; border:none; padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; font-weight:700; display:inline-flex; align-items:center; gap:0.45rem; cursor:pointer;"><span>🚀</span> <span>Mulai</span></button>
                  <button onclick="launchRplUasDrill('diktat')" class="btn-ghost" style="padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📖</span> <span>Diktat Materi RPL</span></button>
                </div>
              </div>

              <!-- CARD 7: PREDIKSI UAS AOK (50 SOAL) -->
              <div class="kuis2-card" style="background:#ffffff; border:1px solid var(--sora-border); border-radius:var(--radius-xl); padding:1.15rem 1.25rem; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; gap:0.5rem; flex-wrap:wrap;">
                    <span style="color:#1d4ed8; background:#dbeafe; font-family:var(--font-mono); font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; padding:0.32rem 0.8rem; border-radius:9999px;">🖥️ AOK · SEMUA BAB (1–14)</span>
                    <span style="font-size:0.78rem; color:var(--text-subtle); font-family:var(--font-mono);">50 Soal Pilihan Ganda</span>
                  </div>
                  <h3 style="font-size:1.15rem; font-weight:600; color:var(--text); margin-bottom:0.45rem; line-height:1.3;">Prediksi UAS AOK (50 Soal)</h3>
                  <p style="font-size:0.9rem; line-height:1.6; color:var(--text-muted); margin-bottom:1.5rem;">Mencakup seluruh bab: <strong>Addressing Modes</strong>, <strong>RISC vs CISC</strong>, <strong>Superscalar</strong>, <strong>ISA &amp; Endianness</strong>, <strong>DMA &amp; OS</strong>, <strong>Cache &amp; Hamming</strong>, <strong>RAID</strong>, serta <strong>Amdahl &amp; IEEE 754</strong>.</p>
                </div>
                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
                  <button onclick="launchAokUasDrill('quiz')" style="background:#2563eb; color:#ffffff; border:none; padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; font-weight:700; display:inline-flex; align-items:center; gap:0.45rem; cursor:pointer;"><span>🚀</span> <span>Mulai</span></button>
                  <button onclick="launchAokUasDrill('diktat')" class="btn-ghost" style="padding:0.55rem 1.1rem; border-radius:9999px; font-size:0.85rem; display:inline-flex; align-items:center; gap:0.4rem; cursor:pointer;"><span>📖</span> <span>Diktat Materi AOK</span></button>
                </div>
              </div>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem;">
            <h2 style="font-size:1.5rem; font-weight:600; color:var(--text);">Mata kuliah</h2>
            <span style="font-size:0.85rem; color:var(--text-subtle);">7 tersedia</span>
          </div>

          <div class="courses-grid">
            \${gridHtml}
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border); padding-top:1.5rem; font-size:0.82rem; color:var(--text-subtle);">
            <span>Skor tersimpan di LocalStorage perangkat ini.</span>
            <button onclick="resetAll();" style="background:transparent; border:none; color:var(--text-subtle); cursor:pointer; text-decoration:underline;">
              Hapus data browser untuk mengulang dari nol.
            </button>
          </div>
        </main>
      \`;
    }

    function selectCourse(idx) {
      currentCourseIndex = idx;
      const c = COURSES[idx];
      currentModuleKey = Object.keys(c.bankSoal)[0] || "modul1";
      currentQuestionIndex = 0;
      switchView("mode_select");
    }

    function launchStpEssayDrill() {
      const targetIdx = COURSES.findIndex(c => c.id === "statprob");
      if (targetIdx !== -1) {
        currentCourseIndex = targetIdx;
        currentModuleKey = "uas_stp_essay";
        currentQuestionIndex = 0;
        switchView("quiz");
      }
    }

    function launchStpUasDrill(targetView = "quiz") {
      const targetIdx = COURSES.findIndex(c => c.id === "statprob");
      if (targetIdx !== -1) {
        currentCourseIndex = targetIdx;
        currentModuleKey = "uas_stp";
        currentQuestionIndex = 0;
        switchView(targetView);
      }
    }

    function launchPkkUasDrill(targetView = "quiz") {
      const targetIdx = COURSES.findIndex(c => c.id === "pkk");
      if (targetIdx !== -1) {
        currentCourseIndex = targetIdx;
        currentModuleKey = "uas_pkk";
        currentQuestionIndex = 0;
        switchView(targetView);
      }
    }

    function launchRplUasDrill(targetView = "quiz") {
      const targetIdx = COURSES.findIndex(c => c.id === "rpl");
      if (targetIdx !== -1) {
        currentCourseIndex = targetIdx;
        currentModuleKey = "uas_rpl";
        currentQuestionIndex = 0;
        switchView(targetView);
      }
    }

    function launchAokUasDrill(targetView = "quiz") {
      const targetIdx = COURSES.findIndex(c => c.id === "aok");
      if (targetIdx !== -1) {
        currentCourseIndex = targetIdx;
        currentModuleKey = "uas_aok";
        currentQuestionIndex = 0;
        switchView(targetView);
      }
    }

    function launchUASDrill(targetView = "quiz") {
      const targetIdx = COURSES.findIndex(c => c.id === "pemdas");
      if (targetIdx !== -1) {
        currentCourseIndex = targetIdx;
        currentModuleKey = "uas";
        currentQuestionIndex = 0;
        switchView(targetView);
      }
    }

    function launchKuis2Drill(courseId = "aok", targetView = "quiz") {
      const targetIdx = COURSES.findIndex(c => c.id === courseId);
      if (targetIdx !== -1) {
        currentCourseIndex = targetIdx;
        currentModuleKey = courseId === "aok" ? "prediksi_kuis_2" : "kuis2";
        currentQuestionIndex = 0;
        switchView(targetView);
      }
    }

    function renderModeSelectScreen(container, course, code) {
      container.innerHTML = \`
        <main style="max-width:1040px; margin:3rem auto; width:100%; padding:0 1.5rem;">
          <button onclick="switchView('home')" style="background:transparent; border:none; color:var(--text-muted); font-size:0.88rem; display:flex; align-items:center; gap:0.4rem; cursor:pointer; margin-bottom:1.5rem;">
            ← Semua mata kuliah
          </button>

          <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:1rem; margin-bottom:2.5rem;">
            <div>
              <div style="color:var(--accent-gold); font-family:var(--font-mono); font-size:0.75rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:0.5rem;">
                \${code} · BANK SOAL DIMUAT
              </div>
              <h1 style="font-size:2.6rem; font-weight:600; color:var(--text);">
                Mau belajar dengan cara apa?
              </h1>
            </div>

            <div style="background:var(--surface); border:1px solid var(--border); padding:0.65rem 1.25rem; border-radius:var(--radius-md); display:flex; align-items:center; gap:0.75rem;">
              <span style="font-size:1.2rem;">🗄️</span>
              <div>
                <div style="font-size:0.88rem; font-weight:700; color:var(--text);">\${Object.values(course.bankSoal).flat().length} soal siap</div>
                <div style="font-size:0.75rem; color:var(--text-subtle);">\${Object.keys(course.bankSoal).length} modul · tercatat di perangkat</div>
              </div>
            </div>
          </div>

          <div class="mode-grid">
            <div onclick="switchView('diktat')" class="mode-card card-hover-fx" style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-xl); padding:1.75rem; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; min-height:240px;">
              <div>
                <div style="width:48px; height:48px; border-radius:12px; background:var(--surface-card); border:1px solid var(--border); display:flex; align-items:center; justify-content:center; font-size:1.3rem; margin-bottom:1.5rem;">
                  📖
                </div>
                <h3 style="font-size:1.65rem; font-weight:600; margin-bottom:0.75rem; color:var(--text);">
                  Ringkasan Materi
                </h3>
                <p style="font-size:0.92rem; line-height:1.6; color:var(--text-muted);">
                  Poin teori, format memori, dan rumus dalam satu halaman per modul. Baca dulu, lalu kembali ke latihan.
                </p>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border); padding-top:1.25rem; margin-top:1.5rem; font-size:0.88rem; color:var(--text-muted);">
                <span>6 modul</span>
                <span style="color:var(--text); font-weight:600;">Buka materi →</span>
              </div>
            </div>

            <div onclick="switchView('quiz')" class="mode-card card-hover-fx" style="background:var(--surface); border:1.5px solid var(--accent-gold-border); border-radius:var(--radius-xl); padding:1.75rem; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; min-height:240px; position:relative;">
              <div style="position:absolute; top:1.75rem; right:1.75rem; background:var(--accent-gold-subtle); color:var(--accent-gold); border:1px solid var(--accent-gold-border); font-size:0.72rem; font-weight:800; letter-spacing:0.06em; text-transform:uppercase; padding:0.25rem 0.65rem; border-radius:9999px;">
                Direkomendasikan
              </div>
              <div>
                <div style="width:48px; height:48px; border-radius:12px; background:var(--accent-gold-subtle); border:1px solid var(--accent-gold-border); display:flex; align-items:center; justify-content:center; font-size:1.3rem; margin-bottom:1.5rem;">
                  ✏️
                </div>
                <h3 style="font-size:1.65rem; font-weight:600; margin-bottom:0.75rem; color:var(--text);">
                  Latihan Soal
                </h3>
                <p style="font-size:0.92rem; line-height:1.6; color:var(--text-muted);">
                  Satu soal per layar dengan opsi A sampai E. Hijau untuk jawaban benar, merah untuk salah, lalu kotak pembahasan terbuka.
                </p>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border); padding-top:1.25rem; margin-top:1.5rem; font-size:0.88rem; color:var(--text-muted);">
                <span>Modul 3 · soal 7 dari 20</span>
                <span style="color:var(--accent-gold); font-weight:700;">Mulai latihan →</span>
              </div>
            </div>
          </div>
        </main>
      \`;
    }

    function renderDiktatScreen(container, course, code) {
      const modEntries = Object.entries(course.moduleNames || {});
      let moduleListHtml = "";
      modEntries.forEach(([key, name], i) => {
        const isActive = currentModuleKey === key;
        const num = String(i + 1).padStart(2, "0");
        moduleListHtml += \`
          <button onclick="currentModuleKey='\${key}'; renderView();" style="text-align:left; padding:0.6rem 0.85rem; border-radius:var(--radius-md); background:\${isActive ? 'var(--sora-ice)' : 'transparent'}; border:\${isActive ? '1px solid var(--sora-sky)' : '1px solid transparent'}; color:\${isActive ? 'var(--sora-navy)' : 'var(--text-muted)'}; font-size:0.85rem; font-weight:\${isActive ? 700 : 500}; cursor:pointer; display:flex; align-items:center; gap:0.65rem;">
            <span style="font-family:var(--font-mono); font-size:0.75rem; opacity:0.7;">\${num}</span>
            <span style="flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">\${name}</span>
          </button>
        \`;
      });

      const moduleTitle = (course.moduleNames && course.moduleNames[currentModuleKey]) || course.name || code;
      const diktatItems = Array.isArray(course.diktat) ? course.diktat : [];
      let diktatCardsHtml = "";
      if (diktatItems.length === 0) {
        diktatCardsHtml = '<div style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-lg); padding:1.5rem; color:var(--text-muted);">Ringkasan materi belum tersedia untuk mata kuliah ini.</div>';
      } else {
        diktatItems.forEach((sec) => {
          let innerHtml = "";
          if (Array.isArray(sec.poinTeori) && sec.poinTeori.length) {
            innerHtml += '<div style="margin-bottom:1rem;"><div style="font-family:var(--font-mono); font-size:0.72rem; font-weight:700; letter-spacing:0.08em; color:var(--sora-primary); text-transform:uppercase; margin-bottom:0.65rem;">POIN TEORI</div><div style="display:flex; flex-direction:column; gap:0.65rem;">';
            sec.poinTeori.forEach(pt => {
              innerHtml += '<div class="diktat-theory-row"><span style="font-weight:700; color:var(--sora-navy);">' + pt.term + '</span><span style="color:var(--text-muted);">' + pt.desc + '</span></div>';
            });
            innerHtml += '</div></div>';
          }
          if (Array.isArray(sec.rumus) && sec.rumus.length) {
            innerHtml += '<div style="margin-bottom:1rem;"><div style="font-family:var(--font-mono); font-size:0.72rem; font-weight:700; letter-spacing:0.08em; color:var(--sora-primary); text-transform:uppercase; margin-bottom:0.65rem;">RUMUS INTI</div><div class="diktat-formula-grid">';
            sec.rumus.forEach(r => {
              innerHtml += '<div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:var(--radius-md); padding:0.9rem;"><div style="font-size:0.75rem; color:var(--text-subtle); margin-bottom:0.25rem;">' + r.label + '</div><div style="font-size:0.92rem; font-family:var(--font-mono); font-weight:600; color:var(--sora-dark); word-break:break-word;">' + r.formula + '</div></div>';
            });
            innerHtml += '</div></div>';
          }
          if (Array.isArray(sec.points) && sec.points.length) {
            innerHtml += '<div style="display:flex; flex-direction:column; gap:0.55rem;">';
            sec.points.forEach(p => {
              innerHtml += '<div style="display:flex; align-items:flex-start; gap:0.55rem; font-size:0.92rem; line-height:1.55; color:var(--text-muted);"><span style="color:var(--sora-primary); font-weight:700;">✦</span><span style="flex:1; word-break:break-word;">' + p + '</span></div>';
            });
            innerHtml += '</div>';
          }
          diktatCardsHtml += \`
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-lg); padding:1.35rem; margin-bottom:1.15rem;">
              <h3 style="font-size:1.15rem; font-weight:700; color:var(--sora-navy); margin-bottom:0.9rem;">\${sec.title}</h3>
              \${innerHtml}
            </div>
          \`;
        });
      }

      container.innerHTML = \`
        <main style="max-width:1140px; margin:2rem auto 4rem auto; width:100%; padding:0 1.5rem;">
          <div class="diktat-grid">
            <div>
              <button onclick="switchView('mode_select')" style="background:transparent; border:none; color:var(--text-muted); font-size:0.85rem; cursor:pointer; display:flex; align-items:center; gap:0.4rem; margin-bottom:1rem;">← Mode belajar</button>
              <div style="font-size:1.8rem; font-weight:800; color:var(--sora-navy); line-height:1.15;">\${code}</div>
              <div style="font-size:0.82rem; color:var(--text-subtle); margin-top:0.25rem; margin-bottom:1rem;">\${modEntries.length} modul</div>
              <div class="diktat-module-list">\${moduleListHtml}</div>
            </div>
            <div>
              <div style="color:var(--sora-primary); font-family:var(--font-mono); font-size:0.75rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:0.4rem;">RINGKASAN MATERI · \${code}</div>
              <h1 style="font-size:1.85rem; font-weight:700; color:var(--sora-navy); margin-bottom:1.5rem;">\${moduleTitle}</h1>
              \${diktatCardsHtml}
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; border-top:1px solid var(--border); padding-top:1.25rem;">
                <button onclick="switchView('home')" class="btn-ghost" style="padding:0.55rem 1.2rem; font-size:0.85rem; font-weight:600;">← Kembali ke Beranda</button>
                <button onclick="switchView('quiz')" class="btn-gold" style="padding:0.55rem 1.3rem; font-size:0.85rem; font-weight:700;">Mulai Latihan Soal →</button>
              </div>
            </div>
          </div>
        </main>
      \`;
    }

    function renderQuizScreen(container, course, code, questions) {
      if (currentQuestionIndex >= questions.length) currentQuestionIndex = 0;
      const q = questions[currentQuestionIndex];
      const isAnswered = q && userAnswers[q.id] !== undefined;
      const isCorrect = isAnswered && userAnswers[q.id] === q.correct;

      // Calculate stats
      const answered = questions.filter(item => userAnswers[item.id] !== undefined).length;
      const correct = questions.filter(item => userAnswers[item.id] === item.correct).length;
      const wrong = answered - correct;
      const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;

      // Pills HTML
      let dataPillsHtml = "";
      if (q.dataPills) {
        dataPillsHtml = '<div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:1.5rem;">';
        q.dataPills.forEach(val => {
          dataPillsHtml += \`<div style="width:36px; height:36px; border-radius:var(--radius-sm); background:var(--surface-card); border:1px solid var(--border); display:flex; align-items:center; justify-content:center; font-family:var(--font-mono); font-size:0.92rem; font-weight:700; color:var(--text);">\${val}</div>\`;
        });
        dataPillsHtml += '</div>';
      }

      const currentOptionOrder = optionOrders.get(q) || q.options.map((_, idx) => idx);
      let essayMode = q.type === "essay";

      // Options HTML
      let optionsHtml = "";
      currentOptionOrder.forEach((optIdx, displayIndex) => {
        const opt = q.options[optIdx];
        let cardBg = "var(--surface-card)";
        let borderCol = "var(--border)";
        let textColor = "var(--text)";
        let letterBg = "var(--surface)";
        let letterColor = "var(--text-muted)";
        let letterBorder = "var(--border)";
        let iconHtml = "";

        if (isAnswered) {
          if (optIdx === q.correct) {
            cardBg = "var(--success-bg)";
            borderCol = "var(--success-border)";
            textColor = "var(--success)";
            letterBg = "var(--success)";
            letterColor = "#141006";
            letterBorder = "var(--success)";
            iconHtml = '<span style="color:var(--success); font-size:1.1rem; font-weight:800;">✓</span>';
          } else if (optIdx === userAnswers[q.id]) {
            cardBg = "var(--danger-bg)";
            borderCol = "var(--danger-border)";
            textColor = "var(--danger)";
            letterBg = "var(--danger)";
            letterColor = "#ffffff";
            letterBorder = "var(--danger)";
            iconHtml = '<span style="color:var(--danger); font-size:1.1rem; font-weight:800;">✕</span>';
          } else {
            cardBg = "transparent";
            textColor = "var(--text-subtle)";
          }
        }

        optionsHtml += \`
          <button class="quiz-option-btn" \${isAnswered ? "disabled" : ""} onclick="chooseAnswer('\${q.id}', \${optIdx})" style="text-align:left; padding:0.85rem 1.15rem; border-radius:var(--radius-md); background:\${cardBg}; border:1.5px solid \${borderCol}; color:\${textColor}; font-size:0.95rem; font-weight:\${isAnswered && optIdx === q.correct ? 700 : 500}; cursor:\${isAnswered ? 'default' : 'pointer'}; display:flex; align-items:center; gap:0.9rem; transition:all 0.15s ease;">
            <span style="width:28px; height:28px; border-radius:50%; background:\${letterBg}; border:1px solid \${letterBorder}; color:\${letterColor}; font-family:var(--font-mono); font-size:0.8rem; font-weight:800; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
              \${String.fromCharCode(65 + displayIndex)}
            </span>
            <span style="flex:1; line-height:1.5; white-space:pre-line; word-break:break-word;">\${opt}</span>
            \${iconHtml}
          </button>
        \`;
      });

      // Explanation Box
      let expHtml = "";
      if (isAnswered) {
        expHtml = \`
          <div class="exp-card" style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-xl); padding:1.75rem 2rem; margin-bottom:1.5rem; box-shadow:0 6px 20px rgba(0,0,0,0.2);">
            <div style="display:flex; align-items:flex-start; gap:1rem; margin-bottom:1.25rem;">
              <span style="font-size:1.6rem;">🏆</span>
              <div>
                <h3 style="font-size:1.2rem; font-weight:700; margin:0; color:var(--text);">Kotak Pembahasan</h3>
                <p style="font-size:0.88rem; color:\${isCorrect ? 'var(--success)' : 'var(--danger)'}; margin:0.2rem 0 0 0; font-weight:600;">
                  \${isCorrect ? "✓ Jawabanmu benar!" : "Jawabanmu belum tepat. Jawaban yang benar adalah " + String.fromCharCode(65 + currentOptionOrder.indexOf(q.correct)) + "."}
                </p>
              </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:1rem; border-top:1px solid var(--border); padding-top:1.25rem;">
              <div style="color:var(--text); font-size:0.95rem; line-height:1.65; word-break:break-word;">
                \${String(remapOptionReferences(q.explanation, currentOptionOrder) || "Pembahasan belum tersedia.").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\\n/g,"<br/>")}
              </div>
            </div>
          </div>
        \`;
      }

      // 5x4 Grid Nav
      let navGridHtml = "";
      questions.forEach((item, idx) => {
        const ans = userAnswers[item.id];
        const isCur = idx === currentQuestionIndex;
        let bg = "var(--surface-card)";
        let color = "var(--text-muted)";
        let border = isCur ? "1.5px solid var(--text)" : "1px solid var(--border)";

        if (ans !== undefined) {
          if (ans === item.correct) {
            bg = "var(--success-bg)"; color = "var(--success)"; border = "1px solid var(--success-border)";
          } else {
            bg = "var(--danger-bg)"; color = "var(--danger)"; border = "1px solid var(--danger-border)";
          }
        }

        navGridHtml += \`
          <button onclick="currentQuestionIndex=\${idx}; renderView();" style="height:38px; border-radius:var(--radius-sm); background:\${bg}; border:\${border}; color:\${color}; font-family:var(--font-mono); font-size:0.85rem; font-weight:\${isCur ? 800 : 600}; cursor:pointer; display:flex; align-items:center; justify-content:center;">
            \${idx + 1}
          </button>
        \`;
      });

      let essayDraftVal = "";
      if (essayMode) { try { essayDraftVal = localStorage.getItem(q.id) || ""; } catch (e) {} }
      const answerAreaHtml = essayMode
        ? '<div style="display:flex; flex-direction:column; gap:0.75rem; margin-top:0.5rem;">' +
          '<textarea data-qid="' + q.id + '" oninput="try{localStorage.setItem(this.dataset.qid, this.value)}catch(e){}" placeholder="Tulis coretan perhitungan kalkulator atau jawaban essay Anda di sini..." style="width:100%; min-height:120px; padding:0.85rem; border-radius:var(--radius-md); border:1px solid var(--border); background:var(--sora-mist); color:var(--text); font-size:0.9rem; line-height:1.55; resize:vertical; box-sizing:border-box;">' + essayDraftVal.replace(/</g, "&lt;") + '</textarea>' +
          '<button class="btn-gold" data-qid="' + q.id + '" ' + (isAnswered ? 'disabled ' : '') + 'onclick="chooseAnswer(this.dataset.qid, 0)" style="padding:0.75rem 1.25rem; border-radius:9999px; font-size:0.9rem; font-weight:700; cursor:' + (isAnswered ? 'default' : 'pointer') + '; opacity:' + (isAnswered ? 0.65 : 1) + '; align-self:flex-start;">' +
          (isAnswered ? '✓ Pembahasan Essay Terbuka' : '📝 Buka Kunci & Langkah Pembahasan Essay') +
          '</button></div>'
        : '<div style="display:grid; gap:0.65rem;">' + optionsHtml + '</div>';

      container.innerHTML = \`
        
        <main style="max-width:1140px; margin:2rem auto 4rem auto; width:100%; padding:0 1.5rem;">
          <div class="quiz-grid">
            <div>
              <div class="quiz-card" style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-xl); padding:1.75rem; box-shadow:0 8px 30px rgba(0,0,0,0.2); margin-bottom:1.5rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
                  <span style="font-family:var(--font-mono); font-size:0.75rem; font-weight:700; letter-spacing:0.08em; color:var(--accent-gold); text-transform:uppercase;">
                    SOAL \${currentQuestionIndex + 1} DARI \${questions.length}
                  </span>
                  <span style="font-size:0.8rem; color:var(--text-subtle);">Pilih satu jawaban</span>
                </div>
                <h2 style="font-size:1.45rem; font-weight:600; line-height:1.5; color:var(--text); margin-bottom:1.25rem; white-space:pre-line;">
                  \${q.question}
                </h2>
                \${q.code ? \`<pre><code>\${String(q.code).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</code></pre>\` : ""}
                \${dataPillsHtml}
                \${answerAreaHtml}
              </div>

              \${expHtml}

              <div class="mobile-quiz-nav">
                <button \${currentQuestionIndex === 0 ? "disabled" : ""} onclick="currentQuestionIndex--; renderView();" class="btn-ghost" style="padding:0.7rem 1.4rem; border-radius:var(--radius-md); font-size:0.88rem; opacity:\${currentQuestionIndex === 0 ? 0.35 : 1};">
                  ← Sebelumnya
                </button>
                <button onclick="nextOrFinish(\${questions.length});" class="btn-gold" style="padding:0.7rem 1.75rem; border-radius:var(--radius-md); font-size:0.92rem;">
                  \${currentQuestionIndex < questions.length - 1 ? "Berikutnya →" : "Lihat skor modul 🏁"}
                </button>
              </div>
            </div>

            <!-- Right Column -->
            <div>
              <div style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-xl); padding:1.5rem; margin-bottom:1.25rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; width:100%; margin-bottom:1rem;">
                  <span style="font-size:0.95rem; font-weight:700; color:var(--text);">Navigasi soal</span>
                  <span style="font-size:0.8rem; color:var(--text-subtle); font-family:var(--font-mono);">\${answered} dari \${questions.length}</span>
                </div>
                <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:0.45rem; margin-bottom:1.25rem;">
                  \${navGridHtml}
                </div>
                <div style="display:flex; gap:1rem; font-size:0.78rem; color:var(--text-subtle);">
                  <span style="display:flex; align-items:center; gap:0.35rem;"><span style="width:8px; height:8px; border-radius:50%; background:var(--success);"></span> Benar</span>
                  <span style="display:flex; align-items:center; gap:0.35rem;"><span style="width:8px; height:8px; border-radius:50%; background:var(--danger);"></span> Salah</span>
                  <span style="display:flex; align-items:center; gap:0.35rem;"><span style="width:8px; height:8px; border-radius:50%; border:1px solid var(--border);"></span> Belum</span>
                </div>
              </div>

              <div style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-xl); padding:1.5rem; margin-bottom:1.25rem;">
                <div style="font-size:0.82rem; color:var(--text-subtle); margin-bottom:0.4rem;">Skor sementara</div>
                <div style="font-size:2.6rem; font-family:var(--font-serif); font-weight:600; color:var(--text); margin-bottom:1rem;">
                  \${accuracy}% <span style="font-size:1rem; font-family:var(--font-sans); color:var(--text-muted);">akurasi</span>
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; margin-bottom:1rem;">
                  <div style="background:var(--surface-card); border:1px solid var(--border); border-radius:var(--radius-md); padding:0.75rem 1rem;">
                    <div style="font-size:1.3rem; font-weight:700; color:var(--success);">\${correct}</div>
                    <div style="font-size:0.75rem; color:var(--text-subtle);">Benar</div>
                  </div>
                  <div style="background:var(--surface-card); border:1px solid var(--border); border-radius:var(--radius-md); padding:0.75rem 1rem;">
                    <div style="font-size:1.3rem; font-weight:700; color:var(--danger);">\${wrong}</div>
                    <div style="font-size:0.75rem; color:var(--text-subtle);">Salah</div>
                  </div>
                </div>
                <div style="font-size:0.75rem; color:var(--text-subtle); display:flex; align-items:center; gap:0.35rem;">
                  <span>🗄️</span> Skor tersimpan di perangkat ini
                </div>
              </div>

              <div style="display:flex; flex-direction:column; gap:0.5rem;">
                <button onclick="switchView('summary')" class="btn-ghost" style="width:100%; padding:0.75rem; border-radius:var(--radius-md); font-size:0.88rem; font-weight:600;">
                  Lihat skor modul
                </button>
                <button onclick="resetModuleAnswers()" class="btn-ghost" style="width:100%; padding:0.75rem; border-radius:var(--radius-md); font-size:0.88rem;">
                  ↺ Ulangi modul
                </button>
              </div>
            </div>
          </div>
        <div style="margin-top:1.5rem; display:flex; justify-content:center;"><button onclick="switchView('home')" class="btn-ghost" style="padding:0.6rem 1.5rem; font-size:0.88rem; font-weight:600; display:inline-flex; align-items:center; gap:0.4rem;">← Kembali ke Beranda</button></div>
        </main>
      \`;
    }

    function chooseAnswer(qId, optIdx) {
      if (userAnswers[qId] !== undefined) return;
      userAnswers[qId] = optIdx;
      saveState();
      renderView();
    }

    function nextOrFinish(total) {
      if (currentQuestionIndex < total - 1) {
        currentQuestionIndex++;
        renderView();
      } else {
        switchView("summary");
      }
    }

    function resetModuleAnswers() {
      if (confirm("Kosongkan semua jawaban untuk modul ini?")) {
        const course = COURSES[currentCourseIndex];
        const questions = course.bankSoal[currentModuleKey] || [];
        questions.forEach(q => delete userAnswers[q.id]);
        currentQuestionIndex = 0;
        saveState();
        renderView();
      }
    }

    function renderCheatsheetA4Screen(container) {
      container.innerHTML = \`
        <main style="max-width:860px; margin:0 auto; width:100%; padding:1rem 0.75rem 3rem 0.75rem; box-sizing:border-box;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:1.25rem;">
            <button onclick="switchView('home')" class="btn-ghost" style="padding:0.5rem 1.1rem; font-size:0.85rem; font-weight:600;">← Kembali</button>
            <button onclick="window.print()" class="btn-gold" style="padding:0.5rem 1.15rem; font-size:0.85rem; font-weight:700;">🖨️ Cetak / Print A4</button>
          </div>

          <div class="quiz-card" style="background:#ffffff; border:1px solid var(--sora-border); border-radius:var(--radius-xl); padding:1.5rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; border-bottom:1px solid var(--sora-border); padding-bottom:1rem; margin-bottom:1.25rem;">
              <div>
                <span style="background:#FEE6B0; color:#00036E; border:1px solid #d4b85c; font-family:var(--font-mono); font-size:0.72rem; font-weight:700; padding:0.25rem 0.65rem; border-radius:9999px; display:inline-block;">OPEN 1 LEMBAR A4 · KALKULATOR</span>
                <h1 style="font-size:1.5rem; font-weight:700; color:var(--sora-navy); margin:0.5rem 0 0 0;">Cheat Sheet Ringkas UAS STP</h1>
              </div>
              <span style="font-size:0.8rem; color:var(--sora-muted); font-family:var(--font-mono);">5 Pokok Bahasan Inti</span>
            </div>

            <div style="display:grid; gap:0.9rem;">
              <div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:12px; padding:1rem;">
                <div style="font-weight:700; color:var(--sora-navy); margin-bottom:0.35rem;">1. Pencacahan & Kombinatorika</div>
                <div style="font-family:var(--font-mono); font-size:0.82rem; color:var(--sora-dark); line-height:1.6;">• Urutan penting (jabatan/kode): P(n,r) = n! / (n - r)!<br/>• Unsur sama: n! / (n₁! · n₂! · ...)<br/>• Duduk melingkar (siklis): (n - 1)!<br/>• Urutan bebas (tim/kelompok): C(n,r) = n! / [r! (n - r)!]</div>
              </div>

              <div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:12px; padding:1rem;">
                <div style="font-weight:700; color:var(--sora-navy); margin-bottom:0.35rem;">2. Teori Peluang</div>
                <div style="font-family:var(--font-mono); font-size:0.82rem; color:var(--sora-dark); line-height:1.6;">• P(A) = n(A) / n(S) &nbsp;|&nbsp; Komplemen: P(A') = 1 - P(A)<br/>• Gabungan: P(A ∪ B) = P(A) + P(B) - P(A ∩ B)<br/>• Saling bebas (independen): P(A ∩ B) = P(A) × P(B)<br/>• Bersyarat: P(A | B) = P(A ∩ B) / P(B)</div>
              </div>

              <div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:12px; padding:1rem;">
                <div style="font-weight:700; color:var(--sora-navy); margin-bottom:0.35rem;">3. Teorema Bayes</div>
                <div style="font-family:var(--font-mono); font-size:0.82rem; color:var(--sora-dark); line-height:1.6;">• P(Aᵢ | B) = [ P(Aᵢ) · P(B | Aᵢ) ] / P(B)<br/>• Peluang Total: P(B) = Σ [ P(Aⱼ) · P(B | Aⱼ) ]<br/>• Trik tulis: Kalikan tiap cabang dulu → jumlahkan semua jadi penyebut → bagi cabang yang ditanya.</div>
              </div>

              <div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:12px; padding:1rem;">
                <div style="font-weight:700; color:var(--sora-navy); margin-bottom:0.35rem;">4. Regresi Linier Sederhana (Ŷ = a + bX)</div>
                <div style="font-family:var(--font-mono); font-size:0.82rem; color:var(--sora-dark); line-height:1.6;">• b = [ n·ΣXY - (ΣX)(ΣY) ] / [ n·ΣX² - (ΣX)² ]<br/>• a = (ΣY - b·ΣX) / n &nbsp;atau&nbsp; a = Ȳ - b·X̄<br/>• Catatan: Buat tabel 5 kolom (X, Y, X², Y², XY) lalu jumlahkan ke bawah.</div>
              </div>

              <div style="background:var(--sora-mist); border:1px solid var(--sora-border); border-radius:12px; padding:1rem;">
                <div style="font-weight:700; color:var(--sora-navy); margin-bottom:0.35rem;">5. Korelasi & Koefisien Determinasi</div>
                <div style="font-family:var(--font-mono); font-size:0.82rem; color:var(--sora-dark); line-height:1.6;">• Pearson r = [ n·ΣXY - (ΣX)(ΣY) ] / √( [n·ΣX² - (ΣX)²] · [n·ΣY² - (ΣY)²] )<br/>• Rentang: -1 ≤ r ≤ +1 (tanda + searah, - berlawanan; |r| ≥ 0,8 sangat kuat)<br/>• Determinasi: R² = r² × 100% &nbsp;|&nbsp; Spearman: ρ = 1 - [ 6·Σdᵢ² ] / [ n(n² - 1) ]</div>
              </div>
            </div>
          </div>
        </main>
      \`;
    }

    function renderSummaryScreen(container, course, code, questions) {
      const answered = questions.filter(item => userAnswers[item.id] !== undefined).length;
      const correct = questions.filter(item => userAnswers[item.id] === item.correct).length;
      const wrong = answered - correct;
      const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
      const wrongIndices = questions.map((q, idx) => (userAnswers[q.id] !== undefined && userAnswers[q.id] !== q.correct ? idx + 1 : null)).filter(Boolean);

      let gridHtml = "";
      questions.forEach((item, idx) => {
        const ans = userAnswers[item.id];
        let bg = "var(--surface-card)";
        let color = "var(--text-muted)";
        let border = "1px solid var(--border)";
        if (ans !== undefined) {
          if (ans === item.correct) {
            bg = "var(--success-bg)"; color = "var(--success)"; border = "1px solid var(--success-border)";
          } else {
            bg = "var(--danger-bg)"; color = "var(--danger)"; border = "1px solid var(--danger-border)";
          }
        }
        gridHtml += \`
          <button onclick="currentQuestionIndex=\${idx}; switchView('quiz');" style="height:44px; border-radius:var(--radius-sm); background:\${bg}; border:\${border}; color:\${color}; font-family:var(--font-mono); font-size:0.88rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center;">
            \${idx + 1}
          </button>
        \`;
      });

      container.innerHTML = \`
        <main style="max-width:1040px; margin:3rem auto; width:100%; padding:0 1.5rem;">
          <div style="color:var(--accent-gold); font-family:var(--font-mono); font-size:0.75rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:0.5rem; display:flex; align-items:center; gap:0.4rem;">
            <span>⚑</span> \${code} · MODUL SELESAI
          </div>
          <h1 style="font-size:2.6rem; font-weight:600; color:var(--text); margin-bottom:2.5rem;">
            Hasil modul \${course.moduleNames[currentModuleKey] || "Ukuran Pemusatan Data"}
          </h1>

          <div class="summary-grid">
            <!-- Donut -->
            <div class="summary-donut-card" style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-xl); padding:2rem;">
              <div style="position:relative; width:160px; height:160px; flex-shrink:0;">
                <svg width="160" height="160" viewBox="0 0 160 160" style="transform:rotate(-90deg)">
                  <circle cx="80" cy="80" r="70" stroke="var(--surface-card)" stroke-width="12" fill="transparent" />
                  <circle cx="80" cy="80" r="70" stroke="var(--accent-gold)" stroke-width="12" fill="transparent" stroke-dasharray="\${2 * Math.PI * 70}" stroke-dashoffset="\${2 * Math.PI * 70 * (1 - accuracy/100)}" stroke-linecap="round" />
                </svg>
                <div style="position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center;">
                  <span style="font-size:2rem; font-weight:700; font-family:var(--font-serif); color:var(--text); line-height:1;">\${accuracy}%</span>
                  <span style="font-size:0.7rem; font-family:var(--font-mono); color:var(--text-subtle); letter-spacing:0.08em; margin-top:0.25rem;">AKURASI</span>
                </div>
              </div>
              <div style="display:flex; flex-direction:column; gap:0.85rem; flex:1;">
                <div style="background:var(--surface-card); border:1px solid var(--border); border-radius:var(--radius-md); padding:0.75rem 1.15rem; display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:0.85rem; color:var(--text-muted);">Jawaban benar</span>
                  <span style="font-size:1.2rem; font-weight:700; color:var(--success);">\${correct}</span>
                </div>
                <div style="background:var(--surface-card); border:1px solid var(--border); border-radius:var(--radius-md); padding:0.75rem 1.15rem; display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:0.85rem; color:var(--text-muted);">Jawaban salah</span>
                  <span style="font-size:1.2rem; font-weight:700; color:var(--danger);">\${wrong}</span>
                </div>
                <div style="background:var(--surface-card); border:1px solid var(--border); border-radius:var(--radius-md); padding:0.75rem 1.15rem; display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:0.85rem; color:var(--text-muted);">Total soal</span>
                  <span style="font-size:1.2rem; font-weight:700; color:var(--text);">\${questions.length}</span>
                </div>
              </div>
            </div>

            <!-- Per Soal -->
            <div style="background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-xl); padding:2rem;">
              <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:1.5rem;">
                <h3 style="font-size:1.3rem; font-weight:600; color:var(--text); margin:0;">Ringkasan per soal</h3>
                <span style="font-size:0.75rem; color:var(--danger);">
                  \${wrongIndices.length > 0 ? "Soal " + wrongIndices.join(", ") + " perlu diulang" : "Semua soal benar!"}
                </span>
              </div>
              <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:0.5rem; margin-bottom:1.25rem;">
                \${gridHtml}
              </div>
              <div style="display:flex; gap:1rem; font-size:0.8rem; color:var(--text-subtle);">
                <span style="display:flex; align-items:center; gap:0.35rem;"><span style="width:8px; height:8px; border-radius:50%; background:var(--success);"></span> Benar</span>
                <span style="display:flex; align-items:center; gap:0.35rem;"><span style="width:8px; height:8px; border-radius:50%; background:var(--danger);"></span> Salah</span>
              </div>
            </div>
          </div>

          <div class="summary-actions-bar">
            <span style="font-size:0.82rem; color:var(--text-subtle); display:flex; align-items:center; gap:0.4rem;">
              <span>🗄️</span> Hasil ini tersimpan di LocalStorage perangkatmu.
            </span>
            <div class="btn-group" style="display:flex; gap:0.75rem;">
              <button onclick="resetModuleAnswers()" class="btn-ghost" style="padding:0.75rem 1.4rem; border-radius:var(--radius-md); font-size:0.88rem;">
                ↺ Ulangi modul
              </button>
              <button onclick="switchView('home')" class="btn-gold" style="padding:0.75rem 1.6rem; border-radius:var(--radius-md); font-size:0.9rem;">
                Pilih mata kuliah →
              </button>
            </div>
          </div>
        </main>
      \`;
    }

    function escapeHtmlUap(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function evaluateUapSubmissionClient(problem, code) {
      const src = String(code || "").trim();
      if (!src) {
        return {
          score: 0,
          results: problem.rubric.map(r => ({ label: r.label, weight: r.weight, passed: false, tip: r.tip })),
          summary: "Belum ada kode yang diunggah atau ditulis. Upload file (.java / .txt) atau tempel kode Anda di editor."
        };
      }
      let totalScore = 0;
      const results = problem.rubric.map(r => {
        const checkList = r.rules || [];
        const passed = checkList.every(group =>
          group.some(([pattern, flags]) => new RegExp(pattern, flags || "").test(src))
        );
        if (passed) totalScore += r.weight;
        return { label: r.label, weight: r.weight, passed: passed, tip: r.tip };
      });
      const openBraces = (src.match(/\\{/g) || []).length;
      const closeBraces = (src.match(/\\}/g) || []).length;
      const braceBalanced = openBraces > 0 && openBraces === closeBraces;
      if (!braceBalanced && totalScore > 10) {
        totalScore = Math.max(0, totalScore - 10);
      }
      const summary = !braceBalanced
        ? "Perhatian: Jumlah kurung kurawal '{' dan '}' tidak seimbang (potensi error kompilasi, penalti -10)."
        : totalScore >= 85
          ? "Sangat baik! Struktur logika, aturan soal, dan format output sudah sesuai kriteria utama."
          : totalScore >= 60
            ? "Cukup baik, namun masih ada beberapa syarat/aturan soal yang perlu dilengkapi di bawah."
            : "Perlu perbaikan signifikan. Periksa poin evaluasi yang bertanda silang dan bandingkan dengan kode referensi.";
      return { score: Math.min(100, totalScore), results: results, summary: summary, braceBalanced: braceBalanced };
    }

    function selectUapProblem(id) {
      activeUapId = id;
      uapShowSolution = false;
      uapUploadedName = "";
      uapEvalResult = null;
      renderView();
    }

    function handleUapFileUpload(evt) {
      const file = evt.target.files && evt.target.files[0];
      if (!file) return;
      uapUploadedName = file.name;
      const reader = new FileReader();
      reader.onload = function(e) {
        const text = String(e.target.result || "");
        try { localStorage.setItem("uap_draft_" + activeUapId, text); } catch (err) {}
        const ed = document.getElementById("uapCodeEditor");
        if (ed) ed.value = text;
        gradeCurrentUapCode();
      };
      reader.readAsText(file);
    }

    function saveUapDraft(val) {
      try { localStorage.setItem("uap_draft_" + activeUapId, val); } catch (e) {}
    }

    function gradeCurrentUapCode() {
      const problem = UAP_SOAL.find(p => p.id === activeUapId) || UAP_SOAL[0];
      const ed = document.getElementById("uapCodeEditor");
      const code = ed ? ed.value : "";
      saveUapDraft(code);
      uapEvalResult = evaluateUapSubmissionClient(problem, code);
      renderView();
    }

    function clearUapCode() {
      try { localStorage.removeItem("uap_draft_" + activeUapId); } catch (e) {}
      uapUploadedName = "";
      uapEvalResult = null;
      renderView();
    }

    function toggleUapSolution() {
      uapShowSolution = !uapShowSolution;
      renderView();
    }

    function copyUapSolution() {
      const problem = UAP_SOAL.find(p => p.id === activeUapId) || UAP_SOAL[0];
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(problem.solutionJava);
        const btn = document.getElementById("uapCopyBtn");
        if (btn) { btn.innerText = "✓ Tersalin!"; setTimeout(() => { btn.innerText = "📋 Salin Kode"; }, 1800); }
      }
    }

    function renderUapScreen(container) {
      const problem = UAP_SOAL.find(p => p.id === activeUapId) || UAP_SOAL[0];
      let savedDraft = "";
      try { savedDraft = localStorage.getItem("uap_draft_" + problem.id) || ""; } catch (e) {}

      const easyPills = UAP_SOAL.filter(p => p.level === "Easy").map(p => {
        const cls = p.id === problem.id ? "uap-pill active" : "uap-pill";
        return "<button class='" + cls + "' onclick=\\"selectUapProblem('" + p.id + "')\\">Easy " + p.number + "</button>";
      }).join("");

      const medPills = UAP_SOAL.filter(p => p.level === "Medium").map(p => {
        const cls = p.id === problem.id ? "uap-pill active" : "uap-pill";
        const mNum = p.number - 7;
        return "<button class='" + cls + "' onclick=\\"selectUapProblem('" + p.id + "')\\">Med " + mNum + "</button>";
      }).join("");

      const examplesHtml = (problem.examples || []).map((ex, i) => {
        return "<div style='border:1px solid var(--border); border-radius:12px; padding:0.85rem; background:var(--surface);'>" +
          "<div style='font-size:0.75rem; font-weight:700; color:var(--text-muted); margin-bottom:0.5rem;'>Contoh Uji " + (i + 1) + "</div>" +
          "<div class='uap-example-grid'>" +
            "<div><div style='font-size:0.72rem; font-weight:600; color:var(--text-subtle); margin-bottom:0.25rem;'>Input</div><pre class='uap-pre'>" + escapeHtmlUap(ex.input) + "</pre></div>" +
            "<div><div style='font-size:0.72rem; font-weight:600; color:var(--text-subtle); margin-bottom:0.25rem;'>Output</div><pre class='uap-pre'>" + escapeHtmlUap(ex.output) + "</pre></div>" +
          "</div>" +
          (ex.explanation ? "<div style='margin-top:0.55rem; font-size:0.8rem; color:var(--text-muted);'>💡 " + escapeHtmlUap(ex.explanation) + "</div>" : "") +
        "</div>";
      }).join("");

      let evalHtml = "";
      if (uapEvalResult) {
        const s = uapEvalResult.score;
        const scoreColor = s >= 85 ? "var(--success, #16a34a)" : (s >= 60 ? "#d97706" : "var(--danger, #dc2626)");
        const checklistHtml = uapEvalResult.results.map(r => {
          const icon = r.passed ? "✅" : "❌";
          const tipHtml = r.passed ? "" : "<div style='font-size:0.78rem; color:var(--text-muted); margin-top:0.2rem;'>Saran: " + escapeHtmlUap(r.tip) + "</div>";
          return "<div style='padding:0.6rem 0.75rem; border-radius:10px; border:1px solid var(--border); background:var(--surface); display:flex; align-items:flex-start; justify-content:space-between; gap:0.65rem;'>" +
            "<div style='display:flex; gap:0.5rem; align-items:flex-start;'><span>" + icon + "</span><div><div style='font-size:0.84rem; font-weight:600; color:var(--text);'>" + escapeHtmlUap(r.label) + "</div>" + tipHtml + "</div></div>" +
            "<span style='font-family:var(--font-mono); font-size:0.75rem; font-weight:700; color:" + (r.passed ? scoreColor : "var(--text-subtle)") + "; white-space:nowrap;'>+" + (r.passed ? r.weight : 0) + "/" + r.weight + "</span>" +
          "</div>";
        }).join("");

        evalHtml = "<div class='uap-card' style='border-left:4px solid " + scoreColor + ";'>" +
          "<div style='display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem; margin-bottom:0.75rem;'>" +
            "<div>" +
              "<div style='font-size:0.74rem; font-family:var(--font-mono); font-weight:700; color:var(--text-subtle); text-transform:uppercase;'>Hasil Evaluasi Otomatis (Rubrik Statis)</div>" +
              "<div style='font-size:0.9rem; color:var(--text); margin-top:0.25rem;'>" + escapeHtmlUap(uapEvalResult.summary) + "</div>" +
            "</div>" +
            "<div style='font-size:2rem; font-weight:800; font-family:var(--font-mono); color:" + scoreColor + ";'>" + s + "<span style='font-size:0.95rem; color:var(--text-subtle);'>/100</span></div>" +
          "</div>" +
          "<div style='width:100%; height:8px; background:var(--surface); border-radius:999px; overflow:hidden; margin-bottom:0.95rem; border:1px solid var(--border);'>" +
            "<div style='width:" + s + "%; height:100%; background:" + scoreColor + "; transition:width 0.35s ease;'></div>" +
          "</div>" +
          "<div style='display:flex; flex-direction:column; gap:0.5rem;'>" + checklistHtml + "</div>" +
          "<div style='margin-top:0.75rem; font-size:0.75rem; color:var(--text-subtle);'>ℹ️ Catatan: Penilaian menggunakan analisis rubrik statis di browser (tanpa eksekusi JVM). Pastikan juga Anda menguji test case di compiler Java lokal/online.</div>" +
        "</div>";
      }

      const solHtml = uapShowSolution
        ? "<div style='margin-top:1rem;'><div style='display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem;'>" +
            "<span style='font-size:0.84rem; font-weight:700; color:var(--text);'>💻 Kode Referensi Java (Versi Engineer)</span>" +
            "<button id='uapCopyBtn' onclick='copyUapSolution()' class='btn-ghost' style='padding:0.4rem 0.85rem; font-size:0.78rem; border:1px solid var(--border); border-radius:8px; cursor:pointer;'>📋 Salin Kode</button>" +
          "</div><pre class='uap-pre'>" + escapeHtmlUap(problem.solutionJava) + "</pre></div>"
        : "";

      const levelColor = problem.level === "Easy" ? "#16a34a" : "#d97706";

      container.innerHTML =
        "<div class='uap-shell'>" +
          "<div style='display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem; margin-bottom:1rem;'>" +
            "<div>" +
              "<div style='font-size:0.75rem; font-family:var(--font-mono); font-weight:700; color:var(--text-subtle); text-transform:uppercase;'>Latihan UAP Pemrograman · 13 Soal</div>" +
              "<h1 style='margin:0.2rem 0 0 0; font-size:1.45rem; font-weight:700; color:var(--text);'>Bank Soal Coding &amp; Auto-Evaluator</h1>" +
            "</div>" +
            "<button onclick=\\"switchView('home')\\" class='btn-ghost' style='padding:0.45rem 0.9rem; font-size:0.82rem; border:1px solid var(--border); border-radius:10px; cursor:pointer;'>← Mata Kuliah</button>" +
          "</div>" +

          "<div class='uap-card' style='padding:1rem 1.25rem;'>" +
            "<div style='font-size:0.74rem; font-weight:700; color:var(--text-muted); margin-bottom:0.45rem;'>BAGIAN EASY (7 SOAL)</div>" +
            "<div class='uap-pills' style='margin-bottom:0.75rem;'>" + easyPills + "</div>" +
            "<div style='font-size:0.74rem; font-weight:700; color:var(--text-muted); margin-bottom:0.45rem;'>BAGIAN MEDIUM (6 SOAL)</div>" +
            "<div class='uap-pills'>" + medPills + "</div>" +
          "</div>" +

          "<div class='uap-card'>" +
            "<div style='display:flex; flex-wrap:wrap; align-items:center; gap:0.5rem;'>" +
              "<span style='padding:0.2rem 0.65rem; border-radius:999px; font-size:0.72rem; font-weight:700; background:rgba(0,0,0,0.05); color:" + levelColor + "; border:1px solid currentColor;'>" + problem.level + "</span>" +
              "<span style='font-size:0.78rem; font-family:var(--font-mono); color:var(--text-subtle);'>Soal #" + problem.number + " dari 13</span>" +
            "</div>" +
            "<h2 class='uap-title'>" + escapeHtmlUap(problem.title) + "</h2>" +
            "<p class='uap-desc'>" + escapeHtmlUap(problem.description) + "</p>" +
            "<div class='uap-io-grid'>" +
              "<div style='background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:0.85rem;'>" +
                "<div style='font-size:0.74rem; font-weight:700; color:var(--text-subtle); text-transform:uppercase; margin-bottom:0.3rem;'>Format Input</div>" +
                "<div style='font-size:0.84rem; color:var(--text); white-space:pre-wrap;'>" + escapeHtmlUap(problem.inputFormat) + "</div>" +
              "</div>" +
              "<div style='background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:0.85rem;'>" +
                "<div style='font-size:0.74rem; font-weight:700; color:var(--text-subtle); text-transform:uppercase; margin-bottom:0.3rem;'>Format Output &amp; Batasan</div>" +
                "<div style='font-size:0.84rem; color:var(--text); white-space:pre-wrap;'>" + escapeHtmlUap(problem.outputFormat) + "<br/><br/><strong>Batasan:</strong> " + escapeHtmlUap(problem.constraints) + "</div>" +
              "</div>" +
            "</div>" +
            "<div style='margin-top:1.15rem; display:flex; flex-direction:column; gap:0.75rem;'>" + examplesHtml + "</div>" +
          "</div>" +

          "<div class='uap-card'>" +
            "<div style='font-size:0.98rem; font-weight:700; color:var(--text); margin-bottom:0.65rem;'>📤 Upload / Tulis Solusi Anda</div>" +
            "<div class='uap-upload-row'>" +
              "<div>" +
                "<div style='font-size:0.84rem; font-weight:600; color:var(--text);'>" + (uapUploadedName ? "📄 File dimuat: " + escapeHtmlUap(uapUploadedName) : "Pilih file coding (.java, .txt, .py, .cpp)") + "</div>" +
                "<div style='font-size:0.75rem; color:var(--text-subtle);'>Atau langsung tulis/tempel kode di editor bawah (tersimpan otomatis per soal).</div>" +
              "</div>" +
              "<input type='file' accept='.java,.txt,.py,.cpp,.c,.js' onchange='handleUapFileUpload(event)' style='font-size:0.8rem; max-width:100%;' />" +
            "</div>" +
            "<textarea id='uapCodeEditor' class='uap-editor' spellcheck='false' oninput='saveUapDraft(this.value)' placeholder='// Tempel atau tulis kode Java solusi Anda di sini...'>" + escapeHtmlUap(savedDraft) + "</textarea>" +
            "<div class='uap-actions'>" +
              "<button onclick='gradeCurrentUapCode()' class='btn-gold' style='padding:0.65rem 1.2rem; border-radius:10px; font-size:0.86rem; font-weight:700; cursor:pointer;'>⚡ Nilai &amp; Evaluasi (0-100)</button>" +
              "<button onclick='toggleUapSolution()' class='btn-ghost' style='padding:0.65rem 1.1rem; border:1px solid var(--border); border-radius:10px; font-size:0.84rem; font-weight:600; cursor:pointer;'>" + (uapShowSolution ? "🙈 Sembunyikan Kode Referensi" : "💻 Lihat Kode Referensi Kamu") + "</button>" +
              "<button onclick='clearUapCode()' class='btn-ghost' style='padding:0.65rem 1rem; border:1px solid var(--border); border-radius:10px; font-size:0.82rem; color:var(--text-muted); cursor:pointer;'>🗑 Bersihkan</button>" +
            "</div>" +
            solHtml +
          "</div>" +

          evalHtml +
        "</div>";
    }

    function resetAll() {
      if (confirm("Reset seluruh data dan progres belajar?")) {
        userAnswers = {};
        buildOptionOrders();
        currentQuestionIndex = 0;
        currentView = "home";
        saveState();
        renderView();
      }
    }

    init();
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, "../index.html"), htmlTemplate, "utf8");
console.log("Successfully generated index.html with dark luxury design & GSAP animations!");
