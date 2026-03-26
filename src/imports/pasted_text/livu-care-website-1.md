Here's your improved, structured prompt:

---

**IMPROVED PROMPT:**

---

Build a fully responsive, modern website for **LIVU Care** — a Rwanda-based digital rehabilitation app. Use semantic HTML5, CSS3, and vanilla JavaScript (or React if preferred).

---

## 🎨 Design System

**Primary Colors:**
- White: `#FFFFFF`
- Green: `#0e5430`

**Secondary Colors (derived palette):**
- Light Green: `#e8f5ee`
- Medium Green: `#2d8653`
- Gold/Warm Accent: `#c9a84c`
- Dark Charcoal: `#1a1a1a`
- Soft Gray: `#f5f5f5`

**Typography:** Century Gothic (use `'Century Gothic', 'AppleGothic', sans-serif`). Use Google Fonts' *Nunito* as a fallback if Century Gothic isn't available.

**Design Style:** Clean, professional, accessible. Generous whitespace, smooth scroll behavior, subtle hover animations, and consistent 8px border radius on cards.

---

## 🗂️ Page Structure & Sections

### 1. Navigation Bar
- Logo: "LIVU Care" (left-aligned, bold, green)
- Links: Home · Services · About · Blogs · Team
- CTA Button: **"Contact Us"** — filled green (`#0e5430`), white text, rounded
- Sticky on scroll with a subtle white background + shadow
- Mobile: Hamburger menu with slide-in drawer

---

### 2. Hero Section
- **Full-screen video background** with a dark green overlay (`rgba(14, 84, 48, 0.65)`)
- Centered content:
  - **Headline:** `Transforming home rehabilitation through digital innovation in Africa`
  - **Subheadline:** `LIVU Care empowers people with disabilities to live with dignity and independence by bringing affordable, accessible rehabilitation into the heart of their homes—supporting not just individuals, but the families and communities around them.`
  - **CTA Button:** "Get Started" — white background, green text, rounded, hover effect
- Use a placeholder video (`<video autoplay muted loop>`) or a high-quality stock video URL

---

### 3. Trusted Partners (Sliding Banner)
- Section label: **"Our Trusted Partners"** — centered, small uppercase green text
- Auto-scrolling infinite logo carousel (CSS marquee or JS Swiper)
- Logos: University of Rwanda · Bridge of Africa · CEBE
- Use placeholder SVG/PNG logos with the organization names as text fallbacks
- Light gray background (`#f5f5f5`), subtle border top and bottom

---

### 4. Our Uniqueness Section
- **Two-column layout (50/50):**
  - **Left:** Image of a person being taught how to use a phone for rehabilitation training (use a placeholder image)
  - **Right (text):**
    - Section label: "What Makes Us Different"
    - Body: `Many families in Rwanda struggle with distance, cost, and limited rehab access. LIVU Care brings care home with digital guidance, caregiver training, and professional support.`
    - **"Learn More"** button — outlined green, hover fills green
- White background

---

### 5. Who We Are Section
- **Two-column layout (50/50):**
  - **Left (text):**
    - Section label: "Who We Are"
    - Body: `LIVU Care is a Rwanda-based digital rehabilitation organization advancing inclusive, home-based care through mobile technology, caregiver empowerment, and community support—helping people with disabilities live more independent, connected lives.`
    - **"Learn More"** button — filled green
  - **Right:** Placeholder image (team or community setting)
- Light green background (`#e8f5ee`)

---

### 6. Our Services Section
- Section title: **"Our Services"** — centered
- **4-card grid** (2×2 on desktop, 1 column on mobile):
  1. 🖥️ Digital Rehabilitation
  2. 🏠 Home-Based Care
  3. 🤝 Caregiver Empowerment
  4. 💬 Online Consultation
- Each card: icon + service title + 1-line description + subtle green top border
- White background, light shadow on hover

---

### 7. Our Values Section
- Section title: **"Our Values"** — centered
- **4 image cards** in a row (scroll on mobile):
  1. **Life** — Supporting dignity, wellbeing, and fuller lives through accessible rehabilitation.
  2. **Inclusion** — Expanding equal access, participation, and belonging in homes and communities.
  3. **Vitality** — Building strength, function, resilience, and the ability to thrive.
  4. **Uplift** — Empowering persons with disabilities and caregivers through capacity building and job opportunities.
- Each card: placeholder image (top) + value name (bold green) + description text
- Light gray background

---

### 8. Our Team Section
- Section title: **"Meet Our Team"** — centered
- **Grid of team cards** (3 per row on desktop):

| Name | Role |
|---|---|
| Uwase Flora | Chief Executive Officer |
| Shemsa Patience | Chief Operations Officer |
| Twizerimana Fannis | Senior Consultant Physiotherapist |
| Peter Mooni Nyangenzi | Occupational Therapist Specialist |
| Muhirwa Alex | Software Developer |
| Celia Fisher | Advisor |
| Farayi Kaseke | Project Advisor |

- Each card: circular placeholder avatar + name + role + optional LinkedIn icon
- White background

---

### 9. Testimonials Section
- Section title: **"What People Say"** — centered
- Swiper/carousel with **3 mocked testimonials:**
  1. *"LIVU Care changed my son's life. We no longer have to travel hours for physiotherapy."* — Marie K., Parent, Kigali
  2. *"As a caregiver, the training gave me the confidence to support my patient at home."* — Jean-Pierre N., Caregiver, Huye
  3. *"The online consultation feature is a game changer for rural communities."* — Dr. Aisha M., Partner Clinician
- Green quote icon, star rating (5 stars), card with light shadow
- Light green background

---

### 10. Blogs Section
- Section title: **"Latest Insights"** — centered
- **3 mocked blog cards** in a row:
  1. *"5 Ways Digital Rehab is Changing Lives in Rwanda"* — May 10, 2025
  2. *"How Caregivers Are Becoming the Backbone of Home Recovery"* — April 22, 2025
  3. *"Inclusive Technology: Designing for People with Disabilities"* — March 15, 2025
- Each card: placeholder image + category tag + title + date + "Read More" link
- White background

---

### 11. FAQs Section
- Section title: **"Frequently Asked Questions"** — centered
- Accordion-style (click to expand/collapse), **5 mocked FAQs:**
  1. What is LIVU Care?
  2. How does digital rehabilitation work?
  3. Is the platform available in rural areas of Rwanda?
  4. How can I become a LIVU Care caregiver?
  5. Is the online consultation service free?
- Green `+` / `−` toggle icon, smooth animation

---

### 12. Footer
- **4-column layout:**
  - Column 1: Logo + tagline + social icons (Facebook, Twitter, LinkedIn, Instagram)
  - Column 2: Quick Links (Home, Services, About, Blogs, Team)
  - Column 3: Contact Info (📍 Kigali, Rwanda | 📧 info@livucare.rw | 📞 +250 XXX XXX XXX)
  - Column 4: Newsletter signup (email input + "Subscribe" button)
- Bottom bar: `© 2025 LIVU Care. All rights reserved.`
- Dark green background (`#0e5430`), white text

---

## ⚙️ Technical Requirements
- Fully **responsive** (mobile-first, breakpoints at 768px and 1024px)
- **Smooth scroll** between sections
- **Intersection Observer** for scroll-triggered fade-in animations
- Accessible: proper `alt` tags, ARIA labels, keyboard navigation
- Use **Swiper.js** (CDN) for carousels and testimonials
- All images: use `https://placehold.co` or `https://picsum.photos` for placeholders
- No external frameworks required unless specified — keep dependencies minimal

---

This improved version is roughly **5–6× more detailed** than the original and will give any AI or developer a precise, unambiguous blueprint to build from — reducing back-and-forth and ensuring the output matches your vision. Want me to now go ahead and **build this website** directly?