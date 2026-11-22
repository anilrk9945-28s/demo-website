# Smaran (स्मरण) — Voice-First Medication Adherence App for Elderly Patients

> **"The voice they love. The care they need."**
> A cinematic landing page and production-quality MVP for geriatric medication adherence, replacing sterile alarms with loved ones' voices in their native tongue and celebrating confirmed doses with AI-generated family memory videos.

---

## 1. Product Overview & Key Differentiators

Chronic medication non-adherence among elderly patients is often caused by loneliness, cognitive fatigue, and generic digital alarms that are routinely ignored or cause distress. **Smaran** bridges the emotional distance between adult children (guardians) living far away and their aging parents:

1. **Differentiator 1: Reminders in a Loved One’s Voice & Mother Tongue**
   - Guardians record personalized voice reminders directly in their web browser (via `MediaRecorder`) in **Hindi, Kannada, Tamil, Telugu, or English**.
   - If no custom voice clip is recorded yet, the platform provides an intelligent speech synthesis fallback (`SpeechSynthesisUtterance`) with slower, clearer cadence adapted for geriatric hearing.
2. **Differentiator 2: AI Emotional Video Delivered on Dose Confirmation**
   - When the patient taps the giant **"TAKEN"** button, an approved AI-generated family memory video (built from photos and memories uploaded by the guardian) plays within 3 seconds as an emotional reward.
   - Videos rotate across daily doses. On **"MISSED"**, celebration videos are **strictly withheld**, and empathetic reassurance is displayed instead.
3. **Geriatric-First Patient Mode (`/patient`)**
   - Ultra-large typography, high-contrast dark gold and warm cream palette, zero typing, and minimum **72px+ touch targets**.
   - Two giant icon-labelled buttons: **TAKEN (दवाई ले ली)** and **MISSED (नहीं ली)**.
4. **Caregiver Peace-of-Mind Escalation & Privacy Enforcement**
   - If a dose remains unconfirmed beyond a configurable window (default 30 minutes) or if the elder taps "MISSED", an escalation alert is dispatched to the guardian's dashboard and simulated SMS/push logs.
   - **Privacy Policy Guarantee**: Specific medication names and dosages are strictly sanitized from external SMS and push notifications to protect elder dignity.

---

## 2. Features Matrix (PRD Features F1 – F9)

| PRD Feature | Capability | Implementation Details |
|---|---|---|
| **F1** | Guardian Registration & Login | Simulated one-time passcode (OTP) verification with demo code autofill, relationship tagging, and explicit privacy consent gates. |
| **F2** | Patient Registration & Profile | Multi-patient management (name, mobile, optional email, date of birth, notes, and preferred native language). |
| **F3** | Medicine Management | Tablet name, purpose, dosage, instructions, start/end dates, and cycle duration. Edits apply to future doses; soft-delete preserves past adherence records. |
| **F4** | Medication Scheduling | Multiple daily dose times (e.g. 08:30 AM, 13:30 PM, 20:30 PM), meal associations (before, with, after meal, empty stomach), and day filters. |
| **F5** | Personalized Voice Reminders | Browser `MediaRecorder` audio recording with visualizer, preview, replace, and delete controls per language, with Web Speech Synthesis fallback. |
| **F6** | Taken/Missed Confirmation | Dedicated `/patient` screen with two giant icon-labelled buttons (96px+ touch target), zero typing, and single-tap confirmation. |
| **F7** | Caregiver Alerts & Logs | Configurable 30-minute escalation threshold, real-time dashboard alerts, and simulated SMS/push notification logs with privacy sanitation. |
| **F8** | AI Emotional Video Generation | Photo album uploader, background job simulation (5–10s progress tracking: queued → generating → ready), preview player, and guardian approval workflow. |
| **F9** | Post-Medication Video Delivery | Automatic video playback within 3s on dose confirmation, celebratory confetti (`canvas-confetti`), skip/close controls, and video rotation. |

---

## 3. Architecture & Tech Stack

```
demo website/
├── public/
│   └── landing-pages/
│       └── bestsellers-book-showcase.html   # Three.js 3D memory showcase runtime
├── src/
│   ├── components/
│   │   ├── Scene.tsx                        # 3D Hero Showcase (@designcodeio/threeui)
│   │   ├── AudioVoicePlayer.tsx             # Voice clip & TTS player with sound bars
│   │   ├── VideoPlayerModal.tsx             # Post-dose emotional video reward modal
│   │   └── AuthModal.tsx                    # Guardian OTP verification & consent
│   ├── pages/
│   │   ├── LandingPage.tsx                  # Cinematic 10-section marketing site
│   │   ├── PatientMode.tsx                  # High-contrast, large-type /patient mode
│   │   └── guardian/
│   │       ├── GuardianLayout.tsx           # Guardian dashboard navigation shell
│   │       ├── DashboardView.tsx            # Today's dose timeline & adherence rate
│   │       ├── PatientsView.tsx             # Patient registration (F2)
│   │       ├── MedicinesView.tsx            # Prescriptions & schedules (F3, F4)
│   │       ├── VoiceStudioView.tsx          # Browser MediaRecorder studio (F5)
│   │       ├── VideoVaultView.tsx           # AI video generator & approval (F8, F9)
│   │       ├── AlertsView.tsx               # Escalation rules & simulated SMS (F7)
│   │       └── HistoryView.tsx              # Dose audit logs
│   ├── services/
│   │   ├── authService.ts                   # Simulated OTP auth interface
│   │   ├── notificationService.ts           # Privacy-compliant alert dispatch interface
│   │   ├── videoGenerationService.ts        # Async AI video generation background job
│   │   ├── ttsService.ts                    # Multilingual Web Speech Synthesis service
│   │   └── storageService.ts                # LocalStorage data-access layer with seed data
│   ├── store/
│   │   └── useAppStore.ts                   # Zustand unified reactive state store
│   ├── i18n/
│   │   └── translations.ts                  # Multilingual support (EN, HI, KN, TA, TE)
│   ├── types/
│   │   └── index.ts                         # Strict TypeScript type definitions
│   ├── App.tsx                              # Route definitions (/, /app, /patient)
│   └── index.css                            # Warm editorial design system & Tailwind CSS
```

### Core Technologies
- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4 with custom editorial serif typography
- **3D Hero**: `@designcodeio/threeui` (`BestsellersBookShowcase`)
- **State Management**: Zustand v5
- **Icons & Visuals**: `lucide-react`, `canvas-confetti`
- **Routing**: `react-router-dom` v7

---

## 4. Production Plug-in Guide (Replacing Mock Services)

All external backend and AI integrations are isolated behind clean TypeScript service interfaces in `src/services/`. Here is where production providers plug in:

### 1. Authentication Service (`src/services/authService.ts`)
- **Current Mock**: Generates simulated 6-digit OTP (`482910`), verifies in local state.
- **Production Integration**:
  - **Twilio Verify API**: Dispatch carrier-grade SMS OTPs via `twilio.verify.v2.services('VAxxx').verifications.create({ to: phone, channel: 'sms' })`.
  - **Firebase Phone Auth**: `signInWithPhoneNumber(auth, phoneNumber, appVerifier)`.

### 2. Notification & Escalation Service (`src/services/notificationService.ts`)
- **Current Mock**: Appends sanitized alerts to `localStorage` and browser `Notification` API.
- **Production Integration**:
  - **Twilio Programmable SMS / WhatsApp Business API**: For urgent phone alerts to adult children.
  - **Firebase Cloud Messaging (FCM) / Apple APNs**: For native mobile push notifications.
  - **Courier / OneSignal**: For omnichannel notification failover (Push → SMS → Phone Call).

### 3. Generative Video Engine (`src/services/videoGenerationService.ts`)
- **Current Mock**: Simulates an asynchronous background job (5–8s progress loop: queued → 15% → 60% → 100% ready) using curated high-definition memory samples.
- **Production Integration**:
  - **Runway Gen-3 Alpha API / Luma Dream Machine API**: Direct text/image-to-video prompt synthesis.
  - **Remotion Cloud / AWS Lambda Serverless Rendering**: Programmatically pan, zoom (Ken Burns effect), render family photos, overlay mother-tongue subtitles, and composite warm Indian classical background instrumentation.
  - **Google DeepMind Veo / Imagen Video API**.

### 4. Text-To-Speech & Voice Cloning (`src/services/ttsService.ts`)
- **Current Mock**: Uses the browser's native `window.speechSynthesis` with BCP-47 language locale tagging (`hi-IN`, `kn-IN`, `ta-IN`, `te-IN`, `en-IN`).
- **Production Integration**:
  - **Google Cloud Text-to-Speech API**: Neural2 multilingual voices with rich SSML cadence control.
  - **ElevenLabs Voice Cloning API**: Generates realistic voice replicas from a 1-minute audio sample provided by the daughter or son.

---

## 5. Demo Walkthrough Instructions

To run the complete demonstration loop:

1. **Start the local server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

2. **Explore the Landing Page (`/`)**:
   - Interact with the 3D **Family Memory Vault** showcase in the hero section.
   - Click the language cards (Hindi, Kannada, Tamil, Telugu, English) to hear voice audio samples.
   - Review the problem statement, 4-step workflow, privacy guarantees, and medical disclaimer footer.

3. **Open Patient Mode (`/patient`)**:
   - Click the visible **"Simulate Dose Time"** button at the top to simulate an active dose without waiting.
   - Tap **"🔊 Listen to Voice Reminder"** to hear the personalized family audio in Hindi.
   - Tap the giant **"TAKEN"** button:
     - Confetti bursts across the screen.
     - An approved family celebration video opens within 3 seconds with heartwarming music.
     - Close the video modal.
   - Tap **"Simulate Dose Time"** again, then tap **"MISSED"**:
     - Gentle reassurance appears: *"It is okay. We have informed Priya. She will call you shortly."*
     - Celebratory video is **never played**.
     - An emergency call button to daughter Priya is provided.

4. **Review Guardian Dashboard (`/app`)**:
   - Check the **7-Day Adherence gauge** (92%) and today's dose schedule.
   - Click **Caregiver Alerts** tab to see the simulated SMS log for the missed dose (confirming medicine names are hidden).
   - Click **Voice Studio** tab to record a new voice message directly in your browser.
   - Click **Memories & AI Video** tab to view memory photos or trigger an AI video generation background job.

---

## 6. Regulatory & Medical Disclaimer

**Mandatory Notice**: Smaran is an assistive adherence tool designed to support medication routine consistency through voice reminders and memory reinforcement. Smaran does not provide clinical diagnoses, drug interaction analysis, or prescriptions. All medical treatments must be prescribed and monitored by a licensed medical professional.
