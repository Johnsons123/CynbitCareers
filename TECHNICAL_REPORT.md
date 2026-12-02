# Technical Report — Cynbit Careers Role Finder

**Candidate:** Johnson S.  
**Assessment:** Full Stack Developer Intern — Website Improvement Task  
**Prototype:** Careers Role Finder  
**Status:** Front-end working prototype; independent, non-production concept

## 1. Executive summary
I reviewed Cynbit's public website, focusing on the Careers page. The page communicates the company's culture and lists internship and full-time openings. A useful improvement is to make the opportunity list easier to navigate. I built a responsive role finder that lets visitors search roles, filter by department and location, inspect role details, and start an enquiry.

## 2. Problem statement
The careers page contains multiple openings across business, marketing/growth and technology, followed by full-time roles. A visitor who already knows their skill area or preferred work location must scan the list manually. This increases discovery effort, especially on mobile, and can make relevant openings harder to spot.

**User problem:** “I know my skills or preferred department, but I have to read through the whole list to find a suitable role.”

**Proposed outcome:** Reduce the effort required to discover relevant opportunities through search, filters, clear result counts and concise role details.

## 3. Website review
The review focused on the publicly accessible Cynbit careers page and the company's public descriptions of its services and products.

- Strengths: clear company positioning, culture information, role categories, remote/Jaipur location context and a contact email.
- Improvement opportunity: role discovery can be made more interactive with keyword search and filters.
- Scope decision: I chose a focused enhancement rather than redesigning the entire website, so the prototype addresses one identifiable user journey.

Reference: https://www.cynbit.in/careers

## 4. Proposed solution and user flow
1. Visitor opens the Careers Role Finder.
2. Visitor searches by role title or skill (for example, “Angular”, “backend” or “marketing”).
3. Visitor narrows results by department and location.
4. Visitor opens a role card to view a short description and role metadata.
5. Visitor selects “Apply / enquire” to open a prefilled email addressed to Cynbit's publicly listed opportunities inbox.

The interface also provides a result count, reset action and helpful empty state when no roles match.

## 5. Technical stack
| Technology | Purpose | Reason |
|---|---|---|
| HTML5 | Semantic page structure | Lightweight, accessible foundation |
| CSS3 | Responsive layout and visual design | No framework dependency; mobile-first adjustments |
| Vanilla JavaScript | Search, filters, modal and enquiry link | Fast client-side interaction with no build step |

No backend is required for this prototype because the improvement is a client-side discovery experience. No user data is collected or stored. The email action opens the visitor's mail client rather than silently transmitting information.

## 6. Implementation details
- A structured JavaScript array holds the role cards and their searchable metadata.
- A single filtering function combines keyword, department and location conditions.
- Rendering updates the card grid and live result count.
- Department chips provide quick filtering and stay synchronized with the dropdown state.
- Role details are shown in an accessible dialog-style modal.
- The enquiry CTA builds a `mailto:` URL with a role-specific subject and starter message.
- CSS media queries adapt the hero, filters, cards and footer for smaller screens.
- Escape key, close button and backdrop click dismiss the dialog.

## 7. Testing performed / validation checklist
The prototype is designed for the following manual checks:

| Test | Expected result |
|---|---|
| Load page | 20 sample roles are rendered |
| Search “full stack” | Matching full-stack roles are displayed |
| Select Technology | Only Tech department roles remain |
| Select Remote | Roles whose listed location includes Remote remain |
| Combine keyword and filters | All active conditions are applied together |
| Search unmatched text | Empty state and clear action appear |
| Reset filters | All roles return |
| Open role details | Correct role title, summary and metadata appear |
| Press Escape | Modal closes |
| Select enquiry | Mail client opens with role-specific subject and body |
| Resize to mobile | Layout changes to a single-column card list |

**Results:** The working prototype implements the interactions above in the browser. No production analytics or real-user conversion measurements have been collected; therefore, no quantified business uplift is claimed.

## 8. Results and expected impact
- Faster role discovery for candidates with a known skill or department.
- Less manual scanning of a long role list.
- Clearer next step from role discovery to enquiry.
- Better usability on mobile devices.
- Lightweight delivery with no additional runtime dependencies.

The expected impact is qualitative. A production release should be evaluated using search usage, filter usage, role-detail opens, enquiry clicks and application completion rate.

## 9. Limitations and production recommendations
- Listings are prototype data based on publicly visible role titles/categories, not a live feed. They must be verified and connected to the authoritative careers CMS or API before production.
- The email link is an enquiry path, not an application submission or ATS integration.
- The current prototype does not include authentication, server-side search, analytics or a database.
- For production, add automated unit/E2E tests, analytics with consent, a maintained jobs API, and server-side validation for any application form.
- Confirm current vacancies and exact requirements on Cynbit's official careers page.

## 10. Deployment
The project is static and can be hosted on GitHub Pages or Netlify:
- Build command: none
- Publish directory: repository root (`.`)
- Entry point: `index.html`

## 11. Conclusion
This prototype improves a specific part of Cynbit's candidate journey without changing the company's brand positioning or requiring a backend. It demonstrates practical front-end skills: data-driven rendering, combined filters, interaction design, responsive styling, accessible controls and deployment-ready static architecture.
