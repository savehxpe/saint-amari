# SAINT AMARI | Official Artist Specification & Build Document

## 1. Creative Direction: "The Velvet Midnight"
*   **Aesthetic:** Intimate, emotional, cinematic, premium.
*   **Energy:** SZA's vulnerability meets Brent Faiyaz's late-night luxury and Snoh Aalegra's cinematic soul.
*   **Visual Language:** High-contrast lighting, soft-focus grain, silk textures, and elegant whitespace.
*   **Palette:**
    *   `#0A0A0A` (Midnight Black) - Primary Background
    *   `#4A0E0E` (Deep Burgundy) - Accents/Hover States
    *   `#F7E7CE` (Champagne) - Primary Typography
    *   `#FFF9F5` (Soft Cream) - Card Backgrounds/Secondary Text
    *   `#E8B4B8` (Muted Rose) - Interactive Highlights

---

## 2. Site Map
1.  **Home (`/`)**: Hero, 3D Interactive Scene, Core CTAs.
2.  **Music (`/music`)**: Full discography with storytelling.
3.  **Listening Room (`/vault`)**: Email-gated private preview area.
4.  **Journal (`/journal`)**: Behind-the-scenes letters and long-form content.
5.  **Tour (`/tour`)**: Intimate live dates and ticket links.
6.  **Store (`/shop`)**: Curated merch and lifestyle products.
7.  **Contact (`/booking`)**: Professional inquiry portal.
8.  **Admin (`/admin/*`)**: Full-stack management dashboard.

---

## 3. Tech Stack & Folder Structure
*   **Framework:** Next.js 14 (App Router)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS
*   **Animation:** Framer Motion
*   **Interactivity:** React Three Fiber (R3F)
*   **Backend/Auth:** Supabase
*   **SEO:** Metadata API + JSON-LD

### Folder Structure
```text
/src
  /app
    /(public)       # Publicly accessible routes
    /(auth)         # Login/Auth routes
    /admin          # Protected admin dashboard
    /api            # Serverless functions
  /components
    /ui             # Shadcn-inspired base components
    /blocks         # Layout-specific sections (Hero, Cards)
    /three          # R3F Scenes & Canvas components
  /lib
    /supabase       # Client/Server configs
    /utils          # Helper functions
    /hooks          # Custom hooks (useCursor, useScroll)
  /types            # Database & Prop interfaces
```

---

## 4. Supabase Schema (PostgreSQL)

### `releases`
| Field | Type | Description |
|---|---|---|
| id | uuid (PK) | Unique ID |
| title | text | Song/Album name |
| cover_url | text | URL to storage bucket |
| release_date | date | Release day |
| story | text | The "why" behind the song |
| spotify_url | text | Link |
| apple_url | text | Link |

### `fan_emails`
| Field | Type | Description |
|---|---|---|
| id | uuid (PK) | Unique ID |
| email | text (Unique)| Fan email address |
| source | text | e.g., "Listening Room", "Newsletter" |
| created_at | timestamp | Opt-in date |

---

## 5. 3D Interaction Plan: "The Glass Heart"
*   **Object:** A low-poly, refractive glass heart or a floating silk ribbon.
*   **Interaction:**
    *   **Mouse Move:** Subtle tilt/parallax based on cursor coordinates.
    *   **Scroll:** Rotation on the Y-axis. At specific scroll percentages, a lyric fragment fades in/out next to the object.
*   **Optimization:**
    *   `Canvas` wrapped in `Suspense`.
    *   `Environment` map uses low-res HDR.
    *   `MeshTransmissionMaterial` for the glass effect (optimized).
    *   `Stats` removed in production; `PerformanceMonitor` used to downscale on low-end devices.

---

## 6. Admin Dashboard Architecture
The `/admin` route is a protected layout featuring a sidebar navigation.
*   **Dashboard Stats:**
    *   `Total Fans` (count from `fan_emails`)
    *   `Upcoming Shows` (filtered `tour_dates` where date > today)
    *   `Active Vault Items` (count from `listening_room_items`)
*   **Features:**
    *   **Releases Manager:** CRUD with drag-and-drop image upload to Supabase Storage.
    *   **Booking Inbox:** Table view of inquiries with "Mark as Read" and "Export to CSV" functionality.

---

## 7. SEO & Example Copywriting
### Meta Example (Home)
*   **Title:** SAINT AMARI | Songs for the ones who still feel everything
*   **Description:** The official digital sanctuary of SAINT AMARI. Explore luxury R&B, intimate soul, and the private Listening Room.
*   **Keywords:** SAINT AMARI, Luxury R&B, Soul Artist, New R&B 2024, Intimate Live Music.

### JSON-LD (MusicGroup)
```json
{
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  "name": "SAINT AMARI",
  "genre": "R&B, Soul",
  "url": "https://saintamari.com",
  "logo": "https://saintamari.com/logo.png"
}
```

---

## 8. Step-by-Step Implementation Plan
1.  **Phase 1: Environment Setup.** Initialize Next.js, Tailwind, and Supabase project. Setup Auth middleware.
2.  **Phase 2: Core Frontend.** Build the Home hero with the R3F background and custom cursor.
3.  **Phase 3: Data Plumbing.** Create Supabase tables and Row Level Security (RLS) policies.
4.  **Phase 4: Artist Features.** Build the Music release grid, Tour list, and Journal.
5.  **Phase 5: The Vault.** Implement the Email-gate and private content logic for the Listening Room.
6.  **Phase 6: Admin Power.** Develop the dashboard CRUD interfaces and analytics.
7.  **Phase 7: Polish & SEO.** Add Framer Motion transitions, metadata, and JSON-LD scripts.