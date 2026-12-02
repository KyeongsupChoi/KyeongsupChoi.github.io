# Kyeongsup Choi -- Portfolio Site

Personal portfolio for Kyeongsup Choi: AI/ML Engineer, speaker, and community leader. Features a full-screen image carousel as the main view with an expandable sidebar for page navigation.

## Setup

No build tools required. Open `index.html` in a browser, or serve with any static file server:

```bash
python -m http.server 8000
```

## Usage

- Click the hamburger button (top-left) to expand the sidebar navigation.
- Use arrow keys or swipe to navigate the carousel on the home page.
- Replace placeholder images in `src/images/` with real photos (slide1.jpg through slide5.jpg).
- Update social links, email addresses, and GitHub/Meetup/Discord URLs in `index.html`.

## Structure

```
portfolio-site/
  index.html              # Entry point
  README.md
  src/
    css/
      style.css           # All styles (dark theme, red accent)
    js/
      main.js             # Sidebar, carousel, page routing, and form logic
    images/               # Drop carousel images here (slide1.jpg - slide5.jpg)
```

## Pages

- **Home**: Full-screen carousel showcasing LLM governance, speaking, freeCodeCamp Korea, smart factory AI, and data pipelines.
- **About**: Bio, summary, stats, and language skills.
- **AI / ML Engineering**: Core competencies (LLM governance, ontology, pipelines), signature projects, and full skills inventory.
- **Speaking**: Dev Korea 2026 talks with dates, descriptions, and topic tags.
- **Community**: freeCodeCamp Korea (2018-present), sub-chapters, Dev Korea, CodeSeoul.
- **Experience**: Timeline from eMoldino (current) through early career, plus certifications.
- **Contact**: Contact form and connection info.

## Customization

- **Colors**: Edit CSS custom properties in `:root` at the top of `src/css/style.css`.
- **Slides**: Add/remove `.carousel-slide` blocks in `index.html`. Indicators auto-generate.
- **Pages**: Each `<section class="page">` is a page. Add new ones and corresponding nav links with matching `data-page` attributes.
