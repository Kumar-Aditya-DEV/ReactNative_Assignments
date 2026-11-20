<div align="center">
  <img src="./assets/images/icon.png" alt="Smart Field Survey Logo" width="120" />
  <h1>Smart Field Survey App</h1>

  <p>
    <img src="https://img.shields.io/badge/Expo-1C1E24?style=for-the-badge&logo=expo&logoColor=white" />
    <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
    <img src="https://img.shields.io/badge/iOS_|_Android-A6C6A0?style=for-the-badge" />
  </p>
</div>

The **Smart Field Survey App** is a purpose-built mobile application designed to streamline the workflow of field agents, inspectors, and surveyors. It completely eliminates the need for paper-based data collection by allowing professionals to quickly log site details, capture photographic evidence, record highly accurate GPS coordinates, and attach local contacts—all within a single, unified interface.

---

## Features

- **Smart Dashboard:** Personalized greeting (`Aditya Kumar`), avatar quick-profile badge, live completion overview card (`Total Logged`, `Pending Review`, `Completion %`), quick action cards, and interactive recent survey cards.
- **Dynamic Survey Creation & Editing:** Form validation, priority assignment (`Low`, `Normal`, `High`), survey status selection (`Pending`, `Completed`), attachment shortcuts, and full edit mode for existing surveys.
- **Analytics & Reporting:** Dedicated **Analytics** tab with live completion rate progress bar, priority distribution bars, field evidence coverage counts, and one-tap **Export** to copy a formatted summary report to the clipboard.
- **Hardware Integration:** Native Camera support for capturing on-site evidence, and GPS Location tracking with precision coordinates.
- **Device Utilities:** Fetch local contacts, read/write to the system clipboard seamlessly.
- **Survey Management:** Searchable and filterable history view (by priority and `Completed` / `Pending` status) with one-tap status toggles, preview, detail inspection, editing, and deletion capabilities.

---

## Tech Stack

- **Framework:** [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
- **Routing:** [Expo Router](https://docs.expo.dev/router/introduction/) (File-based Drawer + Tab navigation)
- **Native Modules:** 
  - `expo-camera` (Image capturing)
  - `expo-location` (GPS tracking)
  - `expo-contacts` (Device contacts integration)
  - `expo-clipboard` (Clipboard utilities)
  - `react-native-maps` (Map visualization on iOS/Android with web fallback)
- **Styling:** Centralized `Palette` and `CardShadow` theme in [`constants/theme.ts`](./constants/theme.ts) featuring a **Modern Ocean Teal & Crisp Slate** design system.

---

## Data Architecture

The core data structure powering the application's survey context.

```mermaid
erDiagram
    SURVEY ||--o{ PHOTO : captures
    SURVEY ||--o{ LOCATION : records
    SURVEY ||--o{ CONTACT : references
    
    SURVEY {
        string id PK
        string siteName
        string clientName
        string description
        string priority
        string date
        string notes
    }
    
    PHOTO {
        string uri
        string captureTime
    }
    
    LOCATION {
        float latitude
        float longitude
        float accuracy
    }
    
    CONTACT {
        string name
        string number
    }
    
    USER {
        string id PK
        string name
        string email
        string status
        int completedSurveys
    }
```

---

## Application Workflow

A high-level view of how a user interacts with the app to complete a survey lifecycle.

```mermaid
flowchart TD
    A([App Launch]) --> B{Dashboard}
    
    B -->|Create Survey| C[New Survey Form]
    B -->|View History| G[Survey History List]
    
    C --> D[Capture Evidence: Camera & Location]
    D --> E[Select Contact / Add Notes]
    E --> F([Save Survey to Context])
    
    F --> B
    
    G --> H[Preview Survey Details]
    H --> I{Actions}
    
    I -->|Edit| C
    I -->|Delete| J([Remove from Context])
    I -->|Back| G
```

---

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npx expo start
   ```

3. **Run on your device**
   Use the Expo Go app to scan the generated QR code, or press `a` for Android Emulator / `i` for iOS Simulator.
