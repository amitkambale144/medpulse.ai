# MedPulse AI - Apple-Like Glassmorphism Design System

## 1. Aesthetic Philosophy
MedPulse AI follows a premium, minimal, Apple-inspired human interface philosophy. Key principles include:
- **Depth & Subtlety**: Multi-layered backdrop blurs (`backdrop-blur-xl`), translucent white/dark panels, and soft border highlights (`border-white/20`, `border-white/10`).
- **Vibrant Color Accents**: Curated medical color palette using Emerald (`#10B981`), Cyan (`#06B6D4`), Royal Blue (`#3B82F6`), Amber (`#F59E0B`), and Rose/Crimson (`#F43F5E`, `#DC2626`).
- **Typography**: Clean, highly readable sans-serif system fonts (`Inter`, `-apple-system`, `SF Pro Display`).
- **Micro-Animations**: Fluid hover transformations (`scale-[1.02]`), gentle glow pulses (`animate-pulse`), and smooth modal spring transitions.

---

## 2. Color Palette & Dark/Light Mode Matrix

| Element | Light Mode | Dark Mode |
| :--- | :--- | :--- |
| **Page Background** | Soft Slate Gradient (`#F8FAFC` → `#F1F5F9`) | Deep Space Cyan (`#0F172A` → `#020617`) |
| **Glass Card Background** | `rgba(255, 255, 255, 0.75)` | `rgba(15, 23, 42, 0.65)` |
| **Glass Backdrop Blur** | `backdrop-blur-xl` (16px blur) | `backdrop-blur-xl` (20px blur) |
| **Border Highlight** | `rgba(255, 255, 255, 0.6)` / `rgba(226, 232, 240, 0.8)` | `rgba(255, 255, 255, 0.1)` |
| **Primary Text** | `#0F172A` (Slate 900) | `#F8FAFC` (Slate 50) |
| **Muted Text** | `#64748B` (Slate 500) | `#94A3B8` (Slate 400) |

---

## 3. Risk Level Color Coding

| Level | Base Color | Light Badge | Dark Badge |
| :--- | :--- | :--- | :--- |
| 🟢 **Green (Low)** | `#10B981` | Emerald-100 / Text Emerald-800 | Emerald-950/40 / Text Emerald-300 |
| 🟡 **Yellow (Moderate)** | `#F59E0B` | Amber-100 / Text Amber-800 | Amber-950/40 / Text Amber-300 |
| 🟠 **Orange (Elevated)** | `#F97316` | Orange-100 / Text Orange-800 | Orange-950/40 / Text Orange-300 |
| 🔴 **Red (High)** | `#EF4444` | Red-100 / Text Red-800 | Red-950/40 / Text Red-300 |
| 🚨 **Critical (Emergency)** | `#DC2626` | Rose-600 / Text White (Pulsing) | Rose-600 / Text White (Pulsing) |
