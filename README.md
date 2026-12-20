# Estate360 — Property Showcase Website

## About Me

**Name:** M. Daud Khan Babar  
**Roll Number:** 2603012  
**Section:** BSCSevF26IA  
**Course:** CS-181 — Application of ICT  
**Assignment:** Assignment 3

## My Project

**Project Name:** Estate360 — Property Showcase Website

I developed Estate360 as a responsive property showcase website featuring illustrative residential properties in Islamabad and Rawalpindi.

My goal was to create a website where visitors can explore different property collections, compare property details, search listings and interact with a demonstration contact form.

I designed the website around a clean, modern real-estate theme using forest green, cream and neutral colours.

## Website Links

- **GitHub Repository:** https://github.com/2603012-Daud/cs181-website-2603012
- **Live Website:** [Add my verified GitHub Pages link]

## Technologies I Used

- HTML5
- CSS3
- JavaScript
- JSON
- Git and GitHub
- Google Fonts
- Visual Studio Code

## Website Pages

### 1. Home — index.html

I designed the homepage to introduce Estate360 and provide quick access to the main features.

It includes:
- A hero section with an architectural photograph.
- A property search form.
- Three featured property cards.
- Property descriptions and illustrative prices.
- Navigation to the other website pages.

### 2. About — about.html

I created the About page to explain the concept and purpose of Estate360.

It includes:
- Project introduction.
- Website purpose and features.
- A three-step property exploration process.
- A website overview table.
- A project disclaimer.

### 3. Properties — gallery.html

I developed the Properties page to let visitors explore the available demonstration listings.

It includes:
- A property comparison table.
- Six dynamically generated sample listings loaded from JSON.
- Property search and category filtering.
- Three detailed property photo galleries.
- Navigation links to individual property collections.

### 4. Contact — contact.html

I created the Contact page to demonstrate a basic inquiry form with client-side validation.

It includes:
- Contact introduction.
- Full name and email fields.
- Inquiry type selection.
- Subject and message fields.
- JavaScript form validation.
- Inline validation and success messages.
- A disclaimer explaining that no actual message is transmitted.

## Features I Implemented

- Four interconnected HTML5 pages.
- Semantic HTML structure.
- Consistent navigation across all pages.
- Responsive navigation using CSS Flexbox.
- Responsive property layouts using CSS Grid.
- Sticky website header.
- Mobile navigation menu using JavaScript.
- Dark mode with localStorage persistence.
- Dynamic property listings loaded from JSON.
- Property search and category filtering without page reload.
- Contact form validation using JavaScript events.
- DOM manipulation using createElement, textContent and append.
- Automatically updated footer year.
- Responsive image layouts.
- Descriptive image alternative text.
- Keyboard accessibility and focus styling.
- CSS variables and mobile-first media queries.

## My Project Structure

```text
cs181-website-2603012/
│
├── index.html
├── about.html
├── gallery.html
├── contact.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── app.js
│
├── data/
│   └── items.json
│
├── images/
│   ├── contemporary-stone-house/
│   ├── luxury-family-residence/
│   └── modern-city-apartment/
│
└── screenshots/
    ├── homepage-desktop.png
    ├── homepage-mobile.png
    ├── gallery.png
    └── html-validation.png
```

## Course Concepts I Applied

| Feature | Course Concept | Lecture Week |
|---|---|---|
| Four interconnected pages | HTML5 and hyperlinks | To be confirmed |
| Contact inquiry form | HTML forms | To be confirmed |
| Navigation and layout | CSS Flexbox | To be confirmed |
| Property card layouts | CSS Grid | To be confirmed |
| Responsive website | CSS media queries | To be confirmed |
| Styling and typography | CSS selectors and box model | To be confirmed |
| Contact form validation | JavaScript events | To be confirmed |
| Property filtering | JavaScript array methods | To be confirmed |
| Dynamic property cards | DOM manipulation | To be confirmed |
| Property data loading | JSON, Fetch API and async/await | To be confirmed |
| Mobile menu | JavaScript classList | To be confirmed |
| Theme persistence | localStorage | To be confirmed |
| Automatic footer year | Browser Object Model | To be confirmed |

## Image Credits and Permissions

I used architectural photographs from the following sources as visual references for my fictional property collections.

I received permission from the original creators for public display of the photographs on my university project website. I did not record the exact dates when permission was granted.

The photographs are used as illustrative architectural references. They do not represent verified properties in Islamabad or Rawalpindi.

| Property Collection | Source / Credit | Original Source |
|---|---|---|
| Contemporary Stone House | Ammar Builders | [Instagram post — image 14](https://www.instagram.com/p/DSSewuTE-y2/?img_index=14) |
| Luxury Family Residence | A360 Architects; photography credited to Sanjith Seetharam | [The Architects Diary article](https://thearchitectsdiary.com/this-luxurious-house-is-an-exquisite-reflection-of-a360s-signature-style-a360-architects/) |
| Modern City Apartment | Primepro Realtors | [Instagram post — image 3](https://www.instagram.com/p/DYNdIWiiHqm/?img_index=3) |

### Homepage Hero Photograph

I used an architectural photograph hosted on Unsplash for the homepage hero section.

- **Platform:** Unsplash
- **Image ID:** photo-1600607687939-ce8a6c25118c
- **Image source:** [View photograph](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85)
- **Licence information:** [Unsplash License](https://unsplash.com/license)
- **Photographer:** Not independently identified.


## Screenshots

### Desktop Homepage
![Desktop Homepage](screenshots/homepage-desktop.png)

### Mobile Homepage
![Mobile Homepage](screenshots/homepage-mobile.png)

### Property Gallery
![Property Gallery](screenshots/gallery.png)

### HTML Validation
![HTML Validation](screenshots/validation-index.png)

Additional validation screenshots:
- [About validation](screenshots/validation-about.png)
- [Gallery validation](screenshots/validation-gallery.png)
- [Contact validation](screenshots/validation-contact.png)

## Website Testing

I used Playwright with Chromium 161 for automated browser testing on December 20, 2026.

The testing report included:

- Desktop viewport: 1280 × 800.
- Mobile viewport: 390 × 844.
- Homepage navigation and property cards.
- Dynamic property listings and search filters.
- Mobile menu and dark mode.
- Contact form validation.

The initial automated test used a copy of the project without my original property photographs. Therefore, its missing-image results do not establish that the photographs are missing from my actual project.

I also need to complete final Firefox testing, verify all image paths and capture the W3C HTML validation results before submission.

## Project Disclaimer

I developed Estate360 as a fictional university demonstration website for CS-181 Application of ICT.

All property names, descriptions, locations, sizes and prices are illustrative. They do not represent verified real-estate listings or actual offers for sale.

The contact form demonstrates HTML forms and JavaScript validation only. It does not transmit messages to a real estate agency, and no actual property viewings can be arranged through this website.
