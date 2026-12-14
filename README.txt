ANTONETTE LEE D. CASTILLO — PORTFOLIO

OPEN LOCALLY
1. Extract the entire antonette-portfolio folder.
2. Keep index.html, css/, js/, images/, fonts/, and the resume PDF together.
3. Double-click index.html, or open the folder in VS Code and use Live Server.

PROJECT FILES
- index.html: page content and sections
- css/style.css: main visual design and theme styles
- css/responsive.css: laptop, tablet, phone, accessibility, and layout refinements
- js/app.js: theme toggle, EN/TL switch, navigation + scroll-spy, trait card swipe, resume preview, copy buttons, form validation, and small interactions
- images/: portfolio pictures and preview images
- fonts/: local display and text fonts

EDITING
- Change text and section content in index.html.
- Change main colors, typography, and component styling in css/style.css.
- Change responsive sizing and mobile layouts in css/responsive.css.
- Change interactions in js/app.js.

CONTACT FORM
The form uses FormSubmit and needs an internet connection. The first time the form is used, FormSubmit may send an activation email to castilloantonettelee@gmail.com. Confirm that email once. If the form service is unavailable, the visitor's email app will be opened as a fallback.

RESUME
The preview and download buttons use Antonette-Castillo-Resume.pdf in the project folder. Replace that file with an updated PDF using the same filename.

IMPORTANT
Upload the whole antonette-portfolio folder to GitHub Pages, Netlify, or another static host. Do not upload index.html by itself because it uses the css/, js/, images/, and fonts/ folders.

WHAT CHANGED IN THIS VERSION
Animations
- Reveal-on-scroll, hover lift and card tilt no longer fight each other (hover used to snap and tilt never worked).
- Background waves are two GPU layers instead of a full-screen SVG repainted every frame.
- Hero portrait entrance uses translate/opacity instead of animating margin (was forcing layout every frame).
- Giant outlined name loop is half the size (same seamless loop). Hero, ticker and waves pause when off screen.
- Theme switch cross-fades smoothly in browsers that support it. All motion respects "reduce motion".
Fixes
- EN/TL button: "TL" no longer spills out of the button.
- Phone hero: "SCROLL DOWN" no longer sits on top of the portrait.
- Closed resume dialog can no longer be tabbed into; background is locked (inert) while it is open.
- Font preload errors on file:// removed (preloads are added only on http/https).
- If app.js fails to load, content is shown instead of staying hidden.
New / improved features
- Scroll-spy highlights the current section; reading-progress bar; back-to-top button.
- Trait cards: tap, swipe/drag, arrow keys, counter and screen-reader announcement.
- Phone, email and address are real links (tel:, mailto:, maps) and still have copy buttons.
- Form: per-field errors with focus on the first problem, offline fallback, Tagalog messages.
- Resume: preloads on hover/touch, Back button on phones closes it, falls back to the PDF if the image fails.
- Subtle cursor glow, hero parallax and card tilt on desktop only (never on phones).
- Tagalog now also covers screen-reader labels and the page title.
- Print stylesheet.

TIP FOR SOCIAL PREVIEWS
After you pick your domain, change og:image in index.html to the full address, for example https://yourname.github.io/antonette-portfolio/images/og.jpg

WHAT CHANGED IN THE UI/UX POLISH VERSION
- New palette from the resume (teal-blue + warm coral), tinted hero gradient, matching dark mode (css/polish.css)
- Typing headings now actually work; hero has "Open to opportunities" badge + Hire Me / View Resume buttons
- New animations: floating portrait, pulsing status dot, gradient name, shine on buttons, gradient card borders, alternating reveals
- Motion button (lightning icon) in the nav turns animations on/off. Animations are ON by default even if the OS has "reduce motion".
