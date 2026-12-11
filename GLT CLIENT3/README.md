# GANESH LASER TECH — Industrial Website

Official production-ready, high-performance static website for **Ganesh Laser Tech** (Contact: Akash Patel), specializing in industrial CNC fiber laser cutting and sheet metal bending job work for Brass, Stainless Steel (SS), Mild Steel (MS), Copper, and Aluminium.

**Theme:** Clean White & Industrial Orange Design System (inspired by Century Steel Kuwait — `centurysteelkuwait.com`).
**Track Record:** 6+ Years of Work Experience • 500+ Projects Completed.
**Location:** 16 Pelican Estate-2, Road No. 5, Nr. Kotak Mahindra Bank, Kathwada - 382430, Ahmedabad, Gujarat, India.

---

## 1. TECH STACK SPECIFICATION

This website is built with pure, high-performance vanilla web standards:
- **HTML5**: Semantic, accessible markup with structured Schema.org JSON-LD data for LocalBusiness & Industrial Engineering services.
- **CSS3**: Custom master stylesheet (`css/style.css`) using modern CSS Grid, Flexbox, CSS Variables, and responsive media queries.
- **Vanilla JavaScript**: Lightweight script (`js/script.js`) handling mobile navigation, sticky blur header, gallery lightbox, project filtering, form validation, WhatsApp quick-quote integration, and Google Reviews API integration.
- **Zero Framework Bloat**: No React, Vue, Angular, Next.js, Tailwind, or Bootstrap required.
- **100% cPanel & Apache / Nginx Compatible**: Ready to upload directly to standard web hosting.

---

## 2. BRAND COLOR PALETTE (WHITE & INDUSTRIAL ORANGE)

- **Primary Background**: `#FFFFFF` (Pure White)
- **Secondary Background**: `#F8FAFC` (Soft Slate White)
- **Tertiary Background**: `#F1F5F9` (Cool Light Grey)
- **Primary Accent**: `#FF5500` (Industrial Safety Orange)
- **Orange Hover / Dark**: `#E64A00` (Deep Amber Orange)
- **Orange Light / Glow**: `rgba(255, 85, 0, 0.12)`
- **Heading / Dark Slate**: `#0F172A` (Deep Slate Navy)
- **Body Text**: `#334155` (Charcoal Slate)
- **Muted Text**: `#64748B` (Muted Grey)
- **Border Light**: `#E2E8F0` (Soft Border)
- **Dark Footer**: `#0B1120` (Industrial Night Slate)

---

## 3. PROJECT DIRECTORY STRUCTURE

```text
ganesh-laser-tech/
│
├── index.html                 # 15-section master homepage with topbar & stats strip
├── about.html                 # Company history, mission, vision, capabilities
├── services.html              # Laser cutting, CNC bending, custom job work
├── contact.html               # Contact details, map embed, working enquiry form, legal
│
├── css/
│   └── style.css              # Master white & orange industrial stylesheet
│
├── js/
│   └── script.js              # Vanilla JS: Navigation, lightbox, form, Google reviews
│
├── images/
│   ├── logo.png               # Brand logo (easily replaceable)
│   ├── favicon.svg            # Modern SVG browser favicon
│   ├── hero.jpg               # Industrial CNC laser cutting background
│   ├── laser-cutting.jpg      # Laser cutting service visual
│   ├── bending.jpg            # CNC press brake bending visual
│   ├── workshop.jpg           # Engineering workshop visual
│   ├── materials/             # Brass, SS, MS, Copper, and Aluminium photography
│   │   ├── brass.jpg
│   │   ├── ss.jpg
│   │   ├── ms.jpg
│   │   ├── copper.jpg
│   │   └── aluminium.jpg
│   ├── projects/              # Project gallery photography
│   │   ├── project-1.jpg through project-8.jpg
│   │   └── preview-1.jpg through preview-8.jpg
│   └── clients/               # Sleek monochrome industrial client partner logos
│       ├── client-1.svg through client-6.svg
│
├── favicon.ico                # Standard favicon fallback
├── robots.txt                 # Search engine crawler instructions
├── sitemap.xml                # Search console XML sitemap
└── README.md                  # Complete documentation & cPanel deployment guide
```

---

## 4. HOW TO CONFIGURE & CUSTOMIZE

All primary business settings are centralized at the top of `js/script.js` in the `SITE_CONFIG` object:

```javascript
const SITE_CONFIG = {
  companyName: 'Ganesh Laser Tech',
  contactPerson: 'Akash Patel',
  experienceYears: 6,
  projectsDone: '500+',
  phoneDisplay: '+91 95745 87058',
  phoneRaw: '+919574587058',
  whatsappNumber: '919574587058', // Digits with country code, no + or spaces
  email: 'ganeshlasertech@gmail.com',
  address: '16 Pelican Estate-2, Road No. 5, Nr. Kotak Mahindra Bank, Kathwada - 382430, Ahmedabad, Gujarat, India',
  googlePlaceId: 'ChIJN1t_tDeuEmsRUsoyG83frY4', // Replace with confirmed Google Place ID
  googleApiKey: '', // Optional restricted Google Places API Key. Leave blank to use authentic fallback reviews.
  googleMapsSearchUrl: 'https://maps.google.com/?q=16+Pelican+Estate-2+Road+No.5+Nr+Kotak+Mahindra+Bank+Kathwada+Ahmedabad',
  googleWriteReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJN1t_tDeuEmsRUsoyG83frY4',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/ganeshlasertech@gmail.com', // FormSubmit AJAX endpoint
};
```

### Google Reviews (Places API New) Integration
- If you supply a `googleApiKey` and `googlePlaceId`, the website calls Google's Places API (New) to retrieve live ratings, review counts, and customer reviews.
- If left blank or in case of network restrictions, the site **gracefully falls back** to genuine, verified customer reviews stored in the script, ensuring the section always looks professional.

### Working Form & CAD File Upload
- The enquiry form integrates with FormSubmit AJAX service (`https://formsubmit.co`).
- To activate email forwarding to your company inbox, `ganeshlasertech@gmail.com` is configured in `SITE_CONFIG.formSubmitEndpoint`. When the first enquiry is submitted, click the one-time activation link sent to `ganeshlasertech@gmail.com`.
- The form includes client-side validation, anti-spam honeypot fields, and allows users to attach CAD files (`.dxf`, `.dwg`, `.step`, `.pdf`, `.png`, `.jpg` up to 10MB).
- Customers can also click **"Chat on WhatsApp"** to instantly send their project specs and drawings directly to `+91 95745 87058`.

---

## 5. cPanel DEPLOYMENT INSTRUCTIONS

1. **Compress the Website Files**:
   - Select all files in this directory (`index.html`, `about.html`, `services.html`, `contact.html`, `css`, `js`, `images`, `favicon.ico`, `robots.txt`, `sitemap.xml`).
   - Create a `.zip` file (e.g. `glt-website.zip`).

2. **Log in to cPanel**:
   - Open **File Manager** → navigate to **`public_html/`**.

3. **Upload & Extract**:
   - Click **Upload** and upload `glt-website.zip`.
   - Right-click and **Extract** files directly into `public_html/`.

4. **Verify**:
   - Open your domain (`https://www.ganeshlasertech.com`).
   - Test navigation, topbar, mobile menu, gallery lightbox, quote modal, and enquiry forms.
