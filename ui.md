# UI-First Plan — AI Model Showcase Studio

## 1. Product Direction

Build a **web-based AI Model Showcase Studio** focused on turning a reference image into polished fashion/model showcase content.

The core experience is **preset-driven**:

> **Choose Showcase → Add Reference → Choose Style → Generate Image → Review → Animate → Export**

The user should not need to understand which AI model is being used.

### Core principle

**Showcase preset first. AI model selection happens automatically.**

---

# 2. Primary User Journey

```text
Landing / Dashboard
        ↓
Choose Showcase
        ↓
Upload Reference
        ↓
Choose Style
        ↓
Configure Output
        ↓
Generate Image
        ↓
Review Result
        ↓
Animate Image
        ↓
Generate Video
        ↓
Final Result
        ↓
Export / Save
```

---

# 3. MVP Showcase Presets

The first version should have only a small number of presets.

### 01 — Outfit Showcase

Purpose:

* Highlight the clothing
* Full-body presentation
* Clean fashion composition
* Maintain outfit appearance

### 02 — Fashion Editorial

Purpose:

* Magazine-style photography
* Premium fashion presentation
* Dramatic compositions

### 03 — Product Modeling

Purpose:

* Model wearing/showing a specific product
* Commercial presentation
* Product-focused composition

### 04 — Lifestyle Fashion

Purpose:

* Model in realistic environments
* Casual/social-media style
* Natural poses

### 05 — Fashion Reel

Purpose:

* Generate an image designed specifically for short video
* 9:16 vertical composition
* Motion-ready poses

---

# 4. Page Structure

## Page 01 — Dashboard

Purpose: Entry point.

```text
┌──────────────────────────────────────────────┐
│ Logo                         Credits   User │
├──────────────────────────────────────────────┤
│                                              │
│ Create a Showcase                            │
│ Turn your reference into AI fashion content │
│                                              │
│ [ + New Showcase ]                           │
│                                              │
│ Recent Projects                              │
│                                              │
│ [Project] [Project] [Project] [Project]      │
│                                              │
└──────────────────────────────────────────────┘
```

### Dashboard elements

* Logo
* Credits
* New Showcase button
* Recent projects
* Project thumbnails
* Project status
* User menu

---

# 5. Page 02 — Showcase Selection

This is the **most important UI screen**.

The user chooses the desired result before uploading anything.

```text
Choose your showcase

What do you want to create?

┌────────────────┐ ┌────────────────┐
│ Outfit         │ │ Fashion        │
│ Showcase       │ │ Editorial      │
│                │ │                │
│ Highlight the  │ │ Premium fashion│
│ outfit         │ │ photography    │
└────────────────┘ └────────────────┘

┌────────────────┐ ┌────────────────┐
│ Product        │ │ Lifestyle      │
│ Modeling       │ │ Fashion        │
│                │ │                │
│ Commercial     │ │ Natural scene  │
│ presentation   │ │                │
└────────────────┘ └────────────────┘

┌────────────────┐
│ Fashion Reel   │
│                │
│ Image designed │
│ for short video│
└────────────────┘
```

### UI rule

Each preset should display:

* Thumbnail
* Name
* One-line description
* Recommended output
* Optional "Best for" label

Do **not** expose technical model names here.

---

# 6. Page 03 — Reference Upload

After selecting a showcase:

```text
Outfit Showcase

Add your reference

┌──────────────────────────────┐
│                              │
│          +                   │
│                              │
│       Upload Image           │
│                              │
│     JPG / PNG / WEBP         │
│                              │
└──────────────────────────────┘

Recommended:
Full-body image
Clear clothing
Good lighting

[ Continue ]
```

### Future support

Reference types can eventually include:

* Model
* Outfit
* Product
* Shoes
* Accessories
* Brand/logo

But MVP should keep this simple.

---

# 7. Page 04 — Reference Preview

Show the uploaded image and AI interpretation.

```text
Reference

┌──────────────────┐
│                  │
│     IMAGE        │
│                  │
└──────────────────┘

AI detected

✓ Model
✓ Outfit
✓ Clothing details
✓ Body position

Reference consistency
●●●●●

[ Replace Image ]     [ Continue ]
```

### Purpose

Give the user confidence that the system understood the reference before generation.

---

# 8. Page 05 — Style Selection

The showcase determines **what** is being created.

The style determines **how it looks**.

```text
Choose your visual style

┌──────────────┐ ┌──────────────┐
│ Studio       │ │ Street       │
│ Clean        │ │ Urban        │
└──────────────┘ └──────────────┘

┌──────────────┐ ┌──────────────┐
│ Luxury       │ │ Lifestyle    │
│ Premium      │ │ Natural      │
└──────────────┘ └──────────────┘

┌──────────────┐
│ Editorial    │
│ Magazine     │
└──────────────┘
```

### Style options

MVP:

* Studio
* Street
* Luxury
* Lifestyle
* Editorial

---

# 9. Page 06 — Output Configuration

Keep configuration minimal.

```text
Output

Content

○ Image
● Image + Video

Aspect Ratio

● 9:16
○ 1:1
○ 16:9

Image Variations

[ 1 ] [ 2 ] [ 4 ]

Video

Duration
[ 5s ] [ 8s ] [ 10s ]

[ Generate ]
```

### Important

The interface should **automatically choose the AI model**.

Show:

> **AI workflow: Automatic**

Optional advanced mode can come later.

---

# 10. Page 07 — Generation

Full-screen/simple generation state.

```text
Creating your showcase...

Reference analyzed          ✓
Showcase prepared            ✓
Visual generated             ●
Checking consistency         ○
Preparing output             ○

          [ Cancel ]
```

### UI requirements

* Progress indicator
* Current generation stage
* Estimated status
* Cancel option
* No technical API information

---

# 11. Page 08 — Image Review

This is a critical interaction.

```text
Your Showcase

┌──────────────────────┐
│                      │
│     GENERATED        │
│       IMAGE          │
│                      │
└──────────────────────┘

[ ← Previous ]  [ Next → ]

Reference Match
█████████░ 90%

[ Regenerate ]
[ Use This Image ]

──────────────

Create Video

[ Animate This Image → ]
```

### Actions

* Regenerate
* Save
* Download
* Use image
* Animate
* Compare with reference

---

# 12. Page 09 — Animation

The selected image becomes the video reference.

```text
Animate Showcase

┌──────────────────┐
│                  │
│     IMAGE        │
│                  │
└──────────────────┘

Choose Motion

┌─────────────────┐
│ Subtle Movement │
└─────────────────┘

┌─────────────────┐
│ Walking         │
└─────────────────┘

┌─────────────────┐
│ Outfit Movement │
└─────────────────┘

┌─────────────────┐
│ Camera Movement │
└─────────────────┘

Duration
[ 5s ] [ 8s ] [ 10s ]

Format
[ 9:16 ]

[ Generate Video ]
```

---

# 13. Page 10 — Final Result

```text
Your Showcase

┌──────────────────────┐
│                      │
│       VIDEO          │
│         ▶            │
│                      │
└──────────────────────┘

Outfit Showcase
Studio Style
9:16 · 8 seconds

[ Download ]
[ Create Another ]
[ Save Project ]

──────────────

Reference
[ Original ]

Generated Image
[ Image ]

Generated Video
[ Video ]
```

---

# 14. Project History

Each project stores the entire generation journey.

```text
Projects

┌─────────┐ ┌─────────┐ ┌─────────┐
│ Preview │ │ Preview │ │ Preview │
│         │ │         │ │         │
│ Outfit  │ │ Fashion │ │ Product │
│ Showcase│ │ Editorial│ │ Model  │
└─────────┘ └─────────┘ └─────────┘
```

Project contains:

```text
Project
├── Showcase preset
├── Reference image
├── Style
├── Generated images
├── Selected image
├── Generated videos
└── Output settings
```

---

# 15. Navigation

Keep navigation extremely small.

```text
┌──────────────────────┐
│ ✦ Showcase AI        │
│                      │
│ + New Showcase       │
│                      │
│ Projects             │
│ Templates            │
│                      │
│ Credits              │
│                      │
│ Settings             │
└──────────────────────┘
```

### MVP navigation

Only:

* New Showcase
* Projects
* Templates
* Credits
* Settings

---

# 16. Template System

Templates should eventually become the platform's main content library.

Example:

```text
Fashion Templates

[ Studio Model ]
[ Streetwear ]
[ Luxury Campaign ]
[ E-commerce ]
[ Instagram Fashion ]
[ TikTok Fashion ]
[ Runway ]
[ Casual Lifestyle ]
```

Each template contains:

```text
Template
├── Showcase type
├── Recommended reference
├── Image prompt
├── Style configuration
├── Video motion
├── Video duration
├── Aspect ratio
└── AI model routing
```

This makes the UI scalable.

---

# 17. AI Model Architecture Behind the UI

The frontend should **not** directly care which model is used.

```text
USER
 │
 ▼
SHOWCASE PRESET
 │
 ▼
WORKFLOW CONFIGURATION
 │
 ├── Image Model
 ├── Prompt Template
 ├── Reference Strategy
 ├── Image Settings
 │
 ▼
GENERATED IMAGE
 │
 ▼
VIDEO WORKFLOW
 │
 ├── Video Model
 ├── Motion Prompt
 ├── Duration
 └── Aspect Ratio
 │
 ▼
FINAL VIDEO
```

Example:

```text
Outfit Showcase
      ↓
Fashion Image Workflow
      ↓
Reference Image
      ↓
Image Generation
      ↓
Fashion Motion Workflow
      ↓
Veo
      ↓
9:16 Video
```

The user only sees:

> **Outfit Showcase**

not:

> Gemini/Nano Banana/Veo/etc.

---

# 18. Design Direction

I recommend a **premium creative studio UI**, rather than a typical SaaS dashboard.

### Visual characteristics

* Dark/neutral background
* Large image previews
* Minimal cards
* Strong typography
* Large rounded upload areas
* Subtle borders
* Minimal icons
* Full-screen generation states
* Gallery-style project history
* 9:16 video previews

The **generated content should dominate the UI**.

Avoid making the dashboard feel like an accounting/business application.

---

# 19. MVP Development Order

### Phase 1 — UI only

Build:

1. Dashboard
2. Showcase selection
3. Reference upload
4. Reference preview
5. Style selection
6. Output configuration
7. Generation state
8. Image review
9. Animation configuration
10. Final result
11. Projects
12. Settings

Use **mock images and fake generation states** initially.

### Phase 2 — AI integration

Connect:

```text
Reference
   ↓
Gemini image workflow
   ↓
Generated image
```

### Phase 3 — Video

```text
Generated image
   ↓
Veo workflow
   ↓
Short video
```

### Phase 4 — Monetization

Add:

* Credits
* Usage tracking
* Generation history
* Subscription
* Payment
* Download limits

### Phase 5 — Affiliate

Finally add:

* Product/affiliate URL
* CTA
* Caption generation
* Affiliate metadata
* Share/export tools

---

# 20. The MVP in One Sentence

> **A preset-driven AI studio where users choose how they want a model/outfit showcased, provide a reference image, and generate consistent fashion images and short videos without needing to understand AI models or prompting.**

The **UI should be built around the journey**, while the AI/model-selection logic stays behind the scenes.
