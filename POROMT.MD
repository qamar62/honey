Project Prompt: "HiveDirect" - Single Page Honey E-Store
I HAVE coolify on selfhosted server so this project will host on coolify

1. Objective:
Develop a modern, clean, and visually appealing single-page e-commerce website for a premium honey brand named "HiveDirect." The site must be fast, user-friendly, and have a sticky WhatsApp floating button for immediate customer contact. The entire application, including a simple backend API, will be built with Next.js.

2. Core Technical Stack:

Framework: Next.js 14+ (using the App Router)

Frontend: React, Tailwind CSS for styling.

Backend: Next.js API Routes (Server Actions or Route Handlers).

Database: Simple JSON file OR ANY LIGHTWEIGHT , EASY TO MIGRATE TO A PROPER DB LATER.

Icons: Lucide React or similar.

3. Single Page Layout & Sections (All on one page):

A. Hero Section:

Visual: High-quality, warm-toned image of honey dripping from a dipper or a beautiful hive in a sunny field.

Text: Large, bold headline: "Pure Nature's Gold." Subheadline: "Discover the raw, unfiltered goodness from our hives to your home."

CTA Button: "Explore Our Honey"

B. Featured Products Section:

Title: "Our Golden Collection"

Layout: A horizontal scrolling or grid (3-4 items) of product cards.

Product Card Content:

Product Image (e.g., jar of honey on a wooden background)

Honey Type (e.g., Manuka, Wildflower, Acacia)

Short Description (e.g., "Raw & Unfiltered")

Price (e.g., "$24.99")

"Add to Cart" Button (can be a simple + icon or a full button)

C. About Us / Why Choose Us Section:

Title: "Straight from the Hive"

Content: 3-4 icons with short, compelling points.

(Bee Icon) "100% Pure & Natural"

(Leaf Icon) "Sustainably Sourced"

(Truck Icon) "Free Shipping on Orders over $50"

D. Footer:

Simple footer with the brand name, a copyright notice, and a link to imaginary social media profiles (Instagram, Facebook).

E. Floating WhatsApp Icon:

A sticky, circular WhatsApp logo (green and white) fixed to the bottom-right corner of the viewport.

Hover Effect: Slightly scales up.

Functionality: Clicking it opens the user's WhatsApp app with a pre-filled message to the business number: https://wa.me/1234567890?text=Hi%20HiveDirect,%20I%20have%20a%20question%20about...

4. Backend & Functionality Requirements:

API Endpoint: Create a Next.js API Route (e.g., app/api/products/route.js) that serves the product data (honey kind, description, price, image path) from a JSON file or simple database.

Data Structure:

json
// products.json or database table
[
  {
    "id": 1,
    "name": "Manuka Gold",
    "description": "Rich, potent flavor with natural wellness benefits.",
    "price": 29.99,
    "image": "/images/manuka.jpg"
  },
  {
    "id": 2,
    "name": "Wildflower Blossom",
    "description": "A light and aromatic blend from local wildflowers.",
    "price": 19.99,
    "image": "/images/wildflower.jpg"
  }
]
Frontend Data Fetching: The single page will use React's useEffect or preferably Next.js's extended fetch inside the page component to get the product data from this API on the server side and render it.

5. Design & Theme (Honey-Themed):

Color Palette:

Primary: Rich amber and golden yellows (#D4A017, #B8860B).

Background: Off-whites and very light beige (#F5F5DC - beige, #FFF8DC - cornsilk).

Accent: Dark browns for text (#654321 - dark brown) and clean white (#FFFFFF).

Buttons: Amber with white text, or dark brown with amber text.

Typography: Clean, modern sans-serif fonts (e.g., Inter, Poppins from Google Fonts).

Imagery: High-quality photos of honey, bees, hives, and natural landscapes. Use warm filters.

6. Success Criteria:

The page loads quickly and is fully responsive on desktop, tablet, and mobile.

The product section dynamically pulls data from the backend API.

The WhatsApp button is always visible and functional.

The design is cohesive, using the honey-themed color palette effectively.

The code is clean, well-organized, and uses modern Next.js 14 conventions.

Next.js Project Structure Suggestion:

text
hivedirect-app/
├── app/
│   ├── api/
│   │   └── products/
│   │       └── route.js       # GET endpoint returns product JSON
│   ├── globals.css            # Tailwind imports & custom styles
│   └── page.js                # The single page component
├── data/
│   └── products.json          # Your product data
├── public/
│   └── images/                # Product & hero images
│       ├── manuka.jpg
│       ├── wildflower.jpg
│       └── hero-bg.jpg
└── package.json