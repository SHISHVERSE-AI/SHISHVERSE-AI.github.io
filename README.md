# SHISHVERSE AI Technologies

Official static website for SHISHVERSE AI Technologies.

Website: https://shishverse-ai.github.io/

## 1. Website Overview

SHISHVERSE AI Technologies works across AI data operations, software engineering, intelligent automation, research and digital products.

This repository contains the public company website. It is a static, multi-page website built with HTML, CSS and vanilla JavaScript and hosted through GitHub Pages.

The website communicates service areas, company information, project directions and business enquiry channels.

It does not represent a claim that every listed capability is commercially launched or available for immediate delivery.

## 2. Technology

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages
- Web3Forms for project enquiry processing

The website has no application backend or public user-account system.

## 3. Repository Structure

| Path | Purpose |
|---|---|
| index.html | Main homepage |
| services.html | Service catalogue |
| solutions.html | Business solutions |
| ai-data-annotation-services.html | AI data labeling and annotation service guide |
| llm-dataset-preparation.html | LLM dataset preparation service guide |
| custom-software-development.html | Custom software development service guide |
| ai-business-automation-services.html | AI business automation service guide |
| portfolio.html | Project portfolio |
| technology.html | Technology overview |
| about.html | Company information |
| contact.html | Project enquiry form |
| privacy.html | Website privacy notice |
| 404.html | Custom not-found page |
| styles.css | Shared styles and responsive layout |
| script.js | Navigation and enquiry form behaviour |
| favicon.svg | Website favicon |
| robots.txt | Search crawler instructions |
| sitemap.xml | Search engine sitemap |
| projects/ | Individual project overview pages |
| google1303021215230331.html | Google Search Console verification file |

Preserve the existing Google verification file and its contents.

## 4. Project Portfolio and Status

The project pages communicate development status explicitly.

Current project classifications:

| Project | Published status |
|---|---|
| AI Research Data Studio | In Development |
| AI Business Automation Platform | In Development |
| Study Engine | In Development |
| ExamPulse AI | MVP Planning |
| Physical Intelligence Platform | Research |

Status definitions:

- In Development: Engineering work is underway.
- MVP Planning: Initial release scope is being planned.
- Research: Exploratory research and technical investigation.

These statuses must be updated only when supported by actual project progress.

Do not claim commercial launch, production availability, customer deployment or guaranteed delivery without evidence.

## 5. Project Enquiry Workflow

The Contact page contains the SHISHVERSE Project Enquiry Form.

Form identifier:

`project-enquiry-form`

Submission endpoint:

`https://api.web3forms.com/submit`

The form uses JavaScript Fetch API and FormData to submit enquiries without opening the visitor's email application.

### Form fields

- Full name
- Email address
- Company / Organisation
- Phone / WhatsApp
- Service of interest
- Expected timeline
- Preferred reply method
- Project details
- Consent to contact
- Enquiry source page (internal SHISHVERSE page path)

### Service-specific entry points

The four specialist service pages pass a fixed `service` query value to `/contact.html`. The contact page preselects the matching service, sets a service-specific email subject and records the originating internal page path in `enquiry_source_page`. Unknown query values are ignored; visitors can change the service selection before submitting.

Service query values:

- `ai-data-annotation`
- `llm-dataset-preparation`
- `custom-software-development`
- `ai-business-automation`

### Submission processing

1. Browser validates required fields.
2. JavaScript prepares FormData.
3. Request is submitted to Web3Forms.
4. API response is checked.
5. Successful responses produce a confirmation message.
6. Failed responses produce an error message.
7. If no response arrives within 25 seconds, the browser stops waiting and preserves the entered data. The visitor is told that submission status is uncertain and given the direct email address.
8. The visitor's form is reset only after a confirmed successful provider response.

Email routing is configured through the Web3Forms account.

Published direct contact address:

`shishverse.info@gmail.com`

The actual Web3Forms delivery recipient is configured against the Access Key in the Web3Forms account. Public HTML source does not prove which mailbox is configured for that key. The owner must verify the recipient in the provider account before relying on delivery.
The Web3Forms Access Key is a frontend integration identifier. Never expose unrelated account credentials, private API tokens or service secrets in website source code.

### Email delivery verification

An API success response confirms provider-side acceptance, not guaranteed mailbox delivery.

Operational checks must include:

- Web3Forms submission history
- Configured recipient address
- Recipient Inbox and Spam folders
- Actual end-to-end delivery tests

The Contact form and email delivery have been tested successfully by the website owner.

## 6. Privacy and Data Handling

The website does not provide user accounts or file uploads.

The enquiry form collects business contact information and project requirements.

The submitted information is processed through Web3Forms and routed to the configured SHISHVERSE enquiry mailbox.

Do not request or encourage visitors to submit:

- Passwords
- API keys
- Financial account credentials
- Confidential client datasets
- Sensitive personal information

The Privacy page must remain consistent with the actual website features and third-party processing arrangements.

Privacy policy:

`/privacy.html`

Web3Forms privacy reference:

`https://web3forms.com/privacy`

Do not introduce analytics, advertising trackers, cookies or other data collection without updating the Privacy Notice appropriately.

## 7. GitHub Pages Deployment

Repository:

`SHISHVERSE-AI/SHISHVERSE-AI.github.io`

Production branch:

`main`

Publishing directory:

`/`

Website URL:

`https://shishverse-ai.github.io/`

Pages configuration currently uses branch-based publishing.

### Deployment verification

Check Pages build status:

```powershell
gh api repos/SHISHVERSE-AI/SHISHVERSE-AI.github.io/pages
```

Check latest build:

```powershell
gh api repos/SHISHVERSE-AI/SHISHVERSE-AI.github.io/pages/builds/latest
```

A build status of `built` indicates that GitHub Pages completed the build. Verify the live website separately.

If Pages becomes stuck, an authorized manual build request can be made:

```powershell
gh api --method POST repos/SHISHVERSE-AI/SHISHVERSE-AI.github.io/pages/builds
```

Do not repeatedly submit deployment requests.

## 8. SEO

The website includes:

- Canonical URLs
- Page titles and descriptions
- robots.txt
- sitemap.xml
- Google Search Console verification file
- Individual project URLs

Sitemap:

`https://shishverse-ai.github.io/sitemap.xml`

Whenever a new public HTML page is added:

1. Add relevant navigation links.
2. Add a canonical URL.
3. Add an appropriate title and description.
4. Add the URL to sitemap.xml.
5. Verify the page is accessible on the live website.

Do not claim that a page is indexed by Google merely because it exists in sitemap.xml.

## 9. Engineering and Security Rules

- Preserve the existing static architecture unless a justified requirement demands a change.
- Do not introduce unnecessary dependencies.
- Do not commit private credentials or confidential customer information.
- Validate external links and third-party integrations.
- Preserve existing working functionality.
- Keep privacy documentation aligned with actual data processing.
- Avoid false production-readiness or commercial-availability claims.
- Review changes before committing.
- Keep the repository deployable through its configured GitHub Pages process.

## 10. Local Development

The website is static and does not require a backend server.

From the repository root:

```powershell
Set-Location F:\SHISHVERSE_AI_WEBSITE

git status -sb
git diff --check
```

Optional local preview:

```powershell
py -m http.server 8000
```

Open:

`http://localhost:8000/`

Stop the local server with Ctrl+C.

## 11. Change and Release Procedure

Before committing:

```powershell
git status --short
git diff --check
git diff -- README.md
```

Review all changes.

Only after review:

```powershell
git add README.md
git commit -m "Update SHISHVERSE website documentation"
git push origin main
```

After pushing:

1. Verify the new commit on GitHub.
2. Inspect GitHub Pages deployment.
3. Confirm successful build.
4. Verify affected live pages.
5. Test relevant functionality when applicable.

## 12. Documentation Maintenance

README.md, website pages and Privacy Notice must describe the same current system.

Documentation must be updated whenever a material feature, integration, deployment configuration or data-processing behaviour changes.

Keep the public documentation factual, technically accurate and aligned with the actual implementation.

---

SHISHVERSE AI Technologies

People first. Technology with purpose.
