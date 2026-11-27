# Agentic AI Global — Complete multi-page website preview

## Pages included
- `index.html` — Homepage and positioning
- `about.html` — Company overview, principles and delivery approach
- `services.html` — Healthcare AI, software engineering, integration and automation capabilities
- `projects.html` — Portfolio focus areas (clearly marked as illustrative, not claimed client engagements)
- `contact.html` — Four team profiles, sample contact channels and enquiry form
- `trust.html` — Healthcare AI safety, privacy, security and governance principles (draft; no certification claims)
- `privacy.html` — Privacy notice draft for legal and operational review

## Contact profiles in this preview
- Deepak — Chief Executive Officer
- Vivek — Chief Technology Officer
- Shan — Head of Healthcare AI
- Nosaonemiye — Business Development

All team emails and phone numbers are dummy examples. Replace them with verified company details before publishing.

## Contact form behaviour
The form performs browser-side validation but does not transmit or store enquiries. The page displays an explicit configuration status instead of pretending an email was sent. Connect a vetted HTTPS form endpoint or backend, add anti-abuse controls and update the privacy notice before launch.

## Design and technical improvements
- Raised small typography and improved contrast for supporting text; self-hosted Inter and DejaVu Mono font files with licence notices.
- Added page-specific Open Graph and Twitter summary metadata.
- Added `sitemap.xml`; the domain is a reserved placeholder and must be replaced. `robots.txt` currently blocks indexing intentionally until launch.
- Added a healthcare-focused Trust, Safety & Governance page and clinically cautious service descriptions, including FHIR/HL7, EHR/EMR, PACS and ABDM references as possible integration contexts—not certifications or guaranteed delivery claims.
- Replaced the fake mailto recipient behaviour with an honest form configuration notice.

## Quality and accessibility pass
- Separate HTML pages with shared responsive styling and navigation.
- Added keyboard skip navigation, visible keyboard focus, primary-nav labels, menu control linkage, and current-page indication.
- Checked local page, stylesheet, script, and favicon references; no missing local references were found in the audit.
- This remains a preview, not a production launch: company address/legal details, verified contacts, approved project case studies, final brand assets, and a configured enquiry endpoint are not yet supplied.

## Preview
Extract the ZIP and open `index.html`. Keep the `assets` folder alongside the HTML files. For a local server, run `python -m http.server` from this directory.

## Deployment
This static site can be deployed to GitHub Pages, Netlify, Azure Static Web Apps, or standard web hosting. Test all pages and contact behaviour on the final host.

## Production checklist
1. Replace dummy emails and phone numbers; verify all four designations.
2. Add verified company address, registration/legal details and approved company logo if applicable.
3. Replace illustrative portfolio areas with approved case studies; do not publish confidential client information.
4. Configure a real form service/backend if enquiries must be submitted without the visitor's email app.
5. Review privacy/legal text, analytics, hosting and consent requirements for the actual deployment.
6. Replace every `YOUR-PRODUCTION-DOMAIN.example` in `sitemap.xml` and `robots.txt` with the verified domain; add canonical URLs and production OG URLs, then change `robots.txt` to allow indexing.
7. Configure a real secure enquiry endpoint and set its data-processing terms.
8. Review the Trust & Safety and Privacy drafts with qualified legal, clinical and security reviewers. These pages do not assert HIPAA, GDPR, DPDP, ISO 27001 or medical-device certification.

## Latest audit corrections (2026-11-25)
- Corrected Trust & Safety page title and cleaned duplicate/wrong social metadata.
- Added Trust & Safety to the primary navigation on Contact and Projects.
- Increased contrast and legibility of small team, hero and contact supporting text.
- The sitemap remains a launch template: replace the reserved example domain before publishing. The current robots policy intentionally blocks indexing until the domain and launch content are verified.
- Contact form remains a front-end demonstration only; no message is transmitted or stored. Connect a secure, approved endpoint before launch.
