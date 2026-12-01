/**
 * Centralized Blog Posts Data for We Make PDF.
 *
 * HOW TO ADD A NEW BLOG POST:
 * 1. Add a new object to the `BLOG_POSTS` array below (newest post first is recommended).
 * 2. Give it a unique `slug` (URL becomes `/blog/<slug>`).
 * 3. `site.config.mjs`, `/blog`, `/blog/<slug>`, and `sitemap.xml` update automatically.
 */

export const BLOG_POSTS = [
  {
    slug: 'aliveradar-website-uptime-monitoring-and-downtime-alerts',
    title: 'AliveRadar.com: Website Uptime Monitoring for Every Important Page',
    subtitle: 'An independent website uptime monitoring, SSL/DNS health, and public status page platform built to watch your critical URLs around the clock.',
    excerpt: 'Discover AliveRadar.com — a dedicated website monitoring platform (independent from We Make PDF) that tracks individual pages like your homepage, login, and checkout, measures response times, checks SSL/DNS, and sends instant downtime alerts.',
    category: 'Web Platforms',
    badge: 'PLATFORM SPOTLIGHT',
    publishedAt: '2026-12-01',
    publishedLabel: 'December 1, 2026',
    readTime: '4 min read',
    author: 'We Make PDF Editorial',
    featured: false,
    tags: [
      'AliveRadar',
      'Uptime Monitoring',
      'Downtime Alerts',
      'Status Page',
      'SSL & DNS Checker',
      'Website Health',
    ],
    highlights: [
      {
        label: 'Monitoring Scope',
        value: 'Per-Page URLs',
        detail: 'Track homepage, login, checkout & API independently',
      },
      {
        label: 'Alerting',
        value: 'Outage & Recovery',
        detail: 'Instant email notifications with failed page name',
      },
      {
        label: 'Transparency',
        value: 'Public Status',
        detail: 'Shareable status pages without exposing private URLs',
      },
    ],
    sections: [
      {
        id: 'what-is-aliveradar',
        heading: 'What Is AliveRadar.com?',
        paragraphs: [
          'AliveRadar (aliveradar.com) is an independent website uptime monitoring and downtime alerting platform — please note that AliveRadar is not made by We Make PDF, and is featured here as a useful third-party web service for site owners, developers, and SaaS teams.',
          'Instead of checking only a single root domain, AliveRadar lets you add your website and monitor individual, business-critical URLs independently — from your homepage and login flow to your checkout page, API endpoints, and help center.',
        ],
        callout: {
          title: 'Independent Platform Note',
          text: 'AliveRadar.com is an external website uptime monitoring service and is not developed or operated by We Make PDF.',
        },
      },
      {
        id: 'page-by-page-monitoring',
        heading: '1. Every Important Page Tracked Independently',
        paragraphs: [
          'A website’s homepage can look online while its checkout page or login endpoint is silently failing. AliveRadar solves this by grouping your URLs under one website and giving each page a clear name and independent background check.',
        ],
        bullets: [
          'Granular Status States: View UP, DEGRADED, or DOWN status for your website, along with the exact page names affected during an incident.',
          'Always-On Background Checks: Monitoring continues in the background even when you close your browser.',
          'Honest Uptime Math: Uptime is calculated strictly from successful observed checks — periods without checks stay marked as unknown rather than inflated.',
        ],
      },
      {
        id: 'downtime-and-recovery-alerts',
        heading: '2. Instant Outage & Recovery Email Alerts',
        paragraphs: [
          'When something breaks, speed matters. AliveRadar lets you enable email alerts for your website so you are notified both when a page suffers a confirmed outage and when it recovers.',
          'Each alert includes the exact page name and URL that failed, saving valuable debugging time instead of forcing you to guess which route went down.',
        ],
      },
      {
        id: 'ssl-and-dns-checks',
        heading: '3. Built-in SSL Certificate & DNS Health Monitoring',
        paragraphs: [
          'Expired SSL certificates and DNS misconfigurations are among the most common causes of unexpected downtime. AliveRadar verifies that every monitored hostname resolves to a public address and validates HTTPS certificates automatically.',
        ],
        bullets: [
          'Expiry Warnings: Alerts before your HTTPS/SSL certificate expires.',
          'Free SSL & DNS Checker: Includes a one-time free SSL and DNS Checker tool right on the platform for quick diagnostics.',
        ],
      },
      {
        id: 'public-status-pages',
        heading: '4. Shareable Public Status Pages for Visitors',
        paragraphs: [
          'Transparency builds trust during an outage. AliveRadar allows you to publish a clean public status page backed by real monitor observations so visitors and customers can see service availability and incident history.',
        ],
        bullets: [
          'Choose What Goes Public: Select exactly which monitors appear on your public status page.',
          'Keep Private URLs Private: Visitors see service names, uptime, and incident history while internal monitor URLs and account details remain hidden.',
        ],
      },
      {
        id: 'how-it-works',
        heading: 'How to Get Started on AliveRadar',
        paragraphs: [
          'Getting started takes three straightforward steps: add your website and name your key URLs, let AliveRadar run independent background checks on response times and availability, and enable email alerts or publish a status page to keep both your team and your visitors informed.',
        ],
      },
    ],
    cta: {
      primaryLabel: 'Visit AliveRadar.com',
      primaryTo: 'https://aliveradar.com',
      secondaryLabel: 'Explore We Make PDF Tools',
      secondaryTo: '/tools',
    },
  },
  {
    slug: 'scanify-cards-and-receipt-scanner-application',
    title: 'Scanify: Cards and Receipt Scanner Application',
    subtitle: 'An offline-first Android scanner for visiting cards, receipts, ID cards, QR codes, and product labels — built with 100% on-device privacy.',
    excerpt: 'Meet Scanify by We Make PDF: scan business cards, parse paper receipts, merge front-and-back ID cards into A4 PDFs, create custom QR codes, and keep your contacts in an encrypted local vault without cloud uploads.',
    category: 'Mobile Apps',
    badge: 'OUR ANDROID APP',
    publishedAt: '2026-12-01',
    publishedLabel: 'December 1, 2026',
    readTime: '5 min read',
    author: 'We Make PDF Team',
    featured: true,
    tags: [
      'Scanify',
      'Business Card Scanner',
      'Receipt Scanner',
      'On-Device OCR',
      'ID Card to PDF',
      'Custom QR Studio',
      'Offline Privacy',
    ],
    highlights: [
      {
        label: 'Processing',
        value: '100% On-Device',
        detail: 'Powered by Google ML Kit locally on your phone',
      },
      {
        label: 'Cloud Uploads',
        value: 'Zero',
        detail: 'Works completely offline with no account required',
      },
      {
        label: 'Core Modules',
        value: '6+ Tools',
        detail: 'Cards, Receipts, IDs, QR Studio, Labels & Vault',
      },
    ],
    sections: [
      {
        id: 'what-is-scanify',
        heading: 'What Is Scanify?',
        paragraphs: [
          'Scanify (Android package: com.wemakepdf.scanify — official site: scanify.wemakepdf.com) is an offline-first scanning and productivity application built by the We Make PDF Team. Just like our browser tools at wemakepdf.com, Scanify is designed around one core promise: your documents, business cards, receipts, and personal IDs should never have to be uploaded to a remote server just to extract text or generate a PDF.',
          'Whether you are returning from a conference with a stack of visiting cards, organizing GST receipts for monthly expenses, or combining the front and back of an Aadhaar or PAN card onto a clean A4 PDF sheet, Scanify handles everything directly in your phone’s local memory.',
        ],
      },
      {
        id: 'visiting-card-scanner',
        heading: '1. Visiting Card Scanner & Encrypted Contacts Vault',
        paragraphs: [
          'Networking events leave you with dozens of paper business cards that are easy to lose and tedious to type into your phone. Scanify’s Visiting Card Scanner and Multi-Card Batch Scanner capture both front and back sides of business cards and extract names, job titles, phone numbers, email addresses, websites, and company details automatically.',
        ],
        bullets: [
          'Batch Scanning: Scan multiple visiting cards back-to-back without waiting for slow server queues.',
          'Encrypted Local Vault: Save extracted contacts inside a private, sandboxed local database on your device.',
          '1-Tap Quick Actions: Call, send an email, or start a WhatsApp chat directly from any saved card.',
          'Instant Exports: Export your saved contacts to Microsoft Excel (.xlsx) or CSV spreadsheets whenever you need them.',
        ],
      },
      {
        id: 'receipt-scanner',
        heading: '2. Smart Receipt & Invoice Scanner',
        paragraphs: [
          'Thermal paper receipts fade quickly, making reimbursements and tax tracking stressful. Scanify includes a dedicated Receipt & Invoice Scanner that reads paper bills locally using on-device OCR and structures the key accounting details for you.',
        ],
        bullets: [
          'Extracts merchant names, billing dates, tax/GST numbers, and total amounts.',
          'Keeps financial receipts strictly on your device — no third-party cloud bookkeeping servers.',
          'Ideal for freelancers, small business owners, and everyday personal expense tracking.',
        ],
      },
      {
        id: 'id-card-pdf-merger',
        heading: '3. ID Card to PDF Merger',
        paragraphs: [
          'Need to submit an Aadhaar card, PAN card, driving license, or Voter ID with both sides neatly aligned on a single page? Scanify’s ID Card to PDF Merger lets you snap or pick the front and back images and merges them into a clean, print-ready A4 PDF file in seconds.',
        ],
      },
      {
        id: 'qr-barcode-studio',
        heading: '4. QR & Barcode Suite + Custom QR Code Studio',
        paragraphs: [
          'Beyond cards and receipts, Scanify doubles as a complete QR and barcode toolkit. Scan product barcodes (EAN-13, UPC, Code 128), UPI payment codes, Wi-Fi QR codes, vCards, and web links with instant local decoding.',
          'When you want to share your own details, the Custom QR Code Studio lets you generate branded QR codes for links, text, UPI IDs, Wi-Fi networks, vCards, and WhatsApp — complete with custom colors, gradients, logos, and background images.',
        ],
      },
      {
        id: 'food-label-scanner',
        heading: '5. Behind The Label: Food & Product Impact Scanner',
        paragraphs: [
          'Scanify also includes Food & Body Impact / Behind The Label scanners. Simply point your camera at packaged food ingredient lists or nutrition labels to highlight sugar, sodium, additives, and safety insights locally using built-in on-device rule tables.',
        ],
      },
      {
        id: 'privacy-architecture',
        heading: 'Why 100% On-Device Privacy Matters',
        paragraphs: [
          'Most mobile scanner apps require sign-ups, upload your photos to cloud AI servers, or bundle advertising trackers. Scanify takes the opposite approach:',
        ],
        bullets: [
          'On-Device ML Kit: Optical Character Recognition (OCR), barcode detection, and receipt parsing run locally using Google ML Kit.',
          'No Account Required: Open the app and start scanning immediately — no login, phone number, or email needed.',
          'Zero Ad Trackers: Scanify contains no behavioral tracking SDKs and never sells or shares your scanned data.',
          'Full Data Control: Delete individual records anytime in the Vault or clear app storage to wipe everything permanently.',
        ],
        callout: {
          title: 'Official Scanify Website & Privacy',
          text: 'Visit scanify.wemakepdf.com to learn more about the Scanify app. Built by the We Make PDF Team with the same privacy-first engineering philosophy as wemakepdf.com.',
        },
      },
    ],
    cta: {
      primaryLabel: 'Visit Scanify.wemakepdf.com',
      primaryTo: 'https://scanify.wemakepdf.com',
      secondaryLabel: 'Read Scanify Privacy Policy',
      secondaryTo: '/scanify-privacy',
    },
  },
];

export function getBlogPostBySlug(slug) {
  return BLOG_POSTS.find(post => post.slug === slug) || null;
}

export function getBlogCategories() {
  return ['All', ...new Set(BLOG_POSTS.map(post => post.category))];
}
