# InAmigos Foundation — Social-Impact Web Experience

A modern, responsive, accessible single-page NGO awareness website built for **InAmigos Foundation** (`https://inamigosfoundation.org.in/`), a Section 8 registered non-profit founded in September 2020 in Chhattisgarh, India.

## Features

- **Official Brand System**: Built around the official InAmigos Foundation palette (`#2D5A43` Forest Green, `#234735` Deep Forest, `#D97706` Amber Accent, `#1F2421` Charcoal Ink, `#FAF9F6` Warm Canvas, `#EFECE6` Stone Surface) paired with `Fraunces` (editorial display serif) and `Plus Jakarta Sans` (UI & metrics).
- **Sticky Glassmorphic Navbar & Top Reading Progress Bar**: Scroll progress indicator, active section highlighting, magnetic hover CTA, and a frosted-glass mobile slide-out drawer.
- **Asymmetric Split Hero & Editorial Mission Ticker**: High-contrast mission statement, dual CTAs, trust strip, layered hero photography with impact badges, and an infinite editorial marquee.
- **About Bento Grid**: Modular storytelling covering **Who We Are**, **Our Vision**, and three core pillars (**Youth-Led Action**, **Sustainable Grassroots Models**, **Radical Transparency**).
- **Filterable 6-Project Showcase & Deep-Dive Modal**: Interactive category filtering (`All Initiatives`, `Education`, `Community & Care`, `Environment`, `Livelihood`) across **Project Bachpanshala**, **Project Seva**, **Project Udaan**, **Project Prakriti**, **Project Jeev**, and **Project Vikas**, each with an accessible detail modal (`Esc` to close, focus trap).
- **Social Impact & Interactive Impact Translator**: `IntersectionObserver`-animated counters, UN SDG alignment badges, and a live **Impact Calculator** (`One-Time` / `Monthly` toggle + range slider) that translates contributions into learning kits, Seva meals, and native saplings.
- **Voices from the Ground Carousel**: Responsive, touch-swipeable testimonial slider with indicator dots.
- **Multi-Tab "Get Involved" Action Hub**: Interactive **Volunteer / Intern**, **Support a Drive**, and **Partner With Us** forms with client-side validation, fund allocation transparency bar, and confirmation reference IDs.

## Tech Stack

- **HTML5**: Semantic landmarks, ARIA roles/attributes, accessible forms & modals.
- **CSS3**: CSS Grid, Flexbox, custom properties, fluid `clamp()` typography, glassmorphism (`backdrop-filter`), responsive breakpoints (`1440px+`, `1200px`, `992px`, `768px`, `600px`, `480px`, `360px`), and `prefers-reduced-motion` support.
- **Vanilla JavaScript (ES6+)**: Zero external frameworks or dependencies.

## Project Structure

```text
├── index.html   # Semantic HTML5 structure & content
├── styles.css   # Editorial design system & responsive styles
├── script.js    # Modular ES6+ interactivity
└── README.md    # Project documentation
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Sitanshudevop/InAmigo_Website_demo.git
   cd InAmigo_Website_demo
   ```
2. Open `index.html` directly in any modern browser, or serve it locally:
   ```bash
   npx serve .
   ```

## Official Links

- **Website**: [https://inamigosfoundation.org.in/](https://inamigosfoundation.org.in/)
- **LinkedIn**: [InAmigos](https://www.linkedin.com/company/inamigos/) | [InAmigos Foundation](https://www.linkedin.com/company/inamigos-foundation)
- **Instagram**: [@inamigosiaf](https://www.instagram.com/inamigosiaf) | [@theinamigos](https://www.instagram.com/theinamigos)
- **YouTube**: [@inamigosfoundation](https://youtube.com/@inamigosfoundation) | [@theinamigos](https://youtube.com/@theinamigos)
- **Email**: [support@inamigosfoundation.org.in](mailto:support@inamigosfoundation.org.in)
