 
# SnackFlow

<p align="center">
  <img src="public/images/logo.png" alt="SnackFlow Logo" width="150" />
</p>

<h3 align="center">A Customizable Restaurant & Snack Website Template</h3>

<p align="center">
  Build a modern food website, showcase your menu, customize products, and receive orders through WhatsApp.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-Fast-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/GSAP-Animations-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP" />
  <img src="https://img.shields.io/badge/Status-In_Development-orange?style=for-the-badge" alt="Project Status" />
</p>

---

## Overview

**SnackFlow** is a customizable React website template designed for snack shops, restaurants, fast-food businesses, and small food businesses.

The main goal is to provide a complete, modern, and responsive website that allows a food business to present its identity, display its menu, offer product customization, manage a shopping cart, and receive customer orders through WhatsApp.

Instead of building a website from scratch for every restaurant, SnackFlow provides a reusable foundation that can be adapted to different businesses through a centralized configuration file.

**BUNZA** is the demonstration brand used to showcase SnackFlow in a realistic restaurant environment.
## Live Demo

Explore the live version of **SnackFlow – BUNZA**:

[**Visit SnackFlow – BUNZA →**]([https://YOUR-VERCEL-URL.vercel.app](https://bunza.vercel.app/))


## Project Goals

- Provide a reusable website template for food businesses.
- Make branding and website customization simple.
- Display products and categories in an attractive way.
- Allow customers to customize their food orders.
- Provide a complete shopping cart and checkout experience.
- Support French and Arabic languages.
- Support both LTR and RTL layouts.
- Simplify order submission through WhatsApp.
- Deliver a responsive experience across desktop, tablet, and mobile devices.
- Keep the project architecture organized and easy to maintain.

---

## Screenshots

> Replace the image placeholders below with screenshots from your actual website.

### Homepage

<p align="center">
  <img src="docs/homepage.png" alt="SnackFlow Homepage" width="100%" />
</p>

### Menu & Categories

<p align="center">
  <img src="docs/menu.png" alt="Menu Page" width="100%" />
</p>

### Product Details & Customization

<p align="center">
  <img src="docs/product-details.png" alt="Product Details" width="100%" />
</p>

### Shopping Cart

<p align="center">
  <img src="docs/cart.png" alt="Shopping Cart" width="100%" />
</p>

### Checkout

<p align="center">
  <img src="docs/checkout.png" alt="Checkout Page" width="100%" />
</p>

---

## Features

### 1. Homepage

A customizable homepage designed to introduce the business and highlight its products.

- Brand identity and hero section.
- Customizable hero layouts.
- Categories section.
- Featured products.
- About section.
- Contact information.
- Responsive navigation bar.
- Footer with social media and contact links.
- Smooth scrolling and entrance animations.

### 2. Menu & Product Discovery

A complete menu page that helps customers find the products they want.

- Product search.
- Category filtering.
- Minimum and maximum price filters.
- Product sorting.
- Multiple product display options.
- Load More functionality.
- Responsive filter sidebar.
- Product cards with images, descriptions, and prices.

### 3. Product Details & Customization

Customers can open a product page and customize their order before adding it to the cart.

Supported customization options include:

- Single selection.
- Multiple selection.
- Required customization groups.
- Optional customization groups.
- Minimum selection limits.
- Maximum selection limits.
- Additional option prices.
- Quantity selection.
- Dynamic product price calculation.
- Customization validation.

Example:

A customer orders a burger and can choose:
- Regular or double size.
- Extra cheese.
- Extra sauce.
- Additional toppings.

The total price updates according to the selected options and quantity.

### 4. Shopping Cart

A cart system that allows customers to review and manage their orders.

- Add products to the cart.
- Remove products.
- Increase or decrease quantities.
- Display selected customizations.
- Calculate item prices.
- Calculate subtotal.
- Display the delivery fee when applicable.
- Calculate the final total.
- Clear the cart.
- Persist cart data using localStorage.
- Display the cart item count in the navigation bar.

### 5. Checkout

A checkout page for collecting customer information and preparing the order.

- Customer name.
- Phone number.
- Delivery or takeaway selection.
- Delivery address when required.
- Additional order notes.
- Customer information validation.
- Moroccan phone number validation.
- Minimum order validation for delivery.
- Dynamic delivery fee calculation.
- Order summary before submission.

### 6. WhatsApp Ordering

SnackFlow uses WhatsApp as its order handoff method.

When the customer confirms an order:

1. The website validates the checkout information.
2. It generates a formatted order message.
3. It includes customer details, products, customizations, quantities, and prices.
4. It generates a WhatsApp URL.
5. It opens WhatsApp with the message prefilled.
6. The customer reviews and sends the message manually.

**Important:** SnackFlow does not automatically send WhatsApp messages. The customer must press the Send button inside WhatsApp.


### 7. Multilingual Support

The template supports two languages:

- French (FR)
- Arabic (AR)

Features include:

- Centralized translation files.
- Localized product names and descriptions.
- Localized categories.
- Localized interface text.
- Language switching.
- Automatic text direction.
- LTR layout for French.
- RTL layout for Arabic.

The default language can be configured.

### 8. Animations

GSAP is used to create smooth and controlled animations.

- Navbar entrance animations.
- Hero section animations.
- Scroll-triggered animations.
- Product animations.
- Category animations.
- Section reveal animations.
- RTL-aware animation behavior.
- Reduced-motion consideration.

Animations are designed to improve the experience without distracting from the content.

### 9. Responsive Design

The interface is designed to work on:

- Desktop computers.
- Laptops.
- Tablets.
- Mobile phones.

Layouts, navigation, product grids, filters, cart, and checkout adapt to different screen sizes.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React | UI development |
| Vite | Development server and build tool |
| Tailwind CSS v4 | Styling and responsive layouts |
| React Router | Client-side navigation |
| GSAP | Animations |
| @gsap/react | React integration for GSAP |
| React Icons | Icon library |
| Lucide React | Interface icons |
| JavaScript | Application logic |
| localStorage | Cart persistence |

---

## Project Architecture

The project follows a modular structure to keep components, configuration, data, and business logic separated.

```text
images/
├── hero.png
└── logo.png

src/
├── animations
│   └── gsap.js
├── components
│   ├── common
│   │   ├── LanguageSwitcher.jsx
│   │   └── QuantitySelector.jsx
│   ├── home
│   │   ├── hero
│   │   │   ├── CenteredHero.jsx
│   │   │   ├── FullImageHero.jsx
│   │   │   └── SplitHero.jsx
│   │   ├── About.jsx
│   │   ├── Categories.jsx
│   │   ├── Contact.jsx
│   │   ├── FeaturedProducts.jsx
│   │   ├── Hero.jsx
│   │   └── HomepageRenderer.jsx
│   ├── layout
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── menu
│   └── product
│       ├── ProductGrid.jsx
│       ├── ProductList.jsx
│       └── ProductShowcase.jsx
├── config
│   └── snack.config.js
├── context
│   └── CartContext.jsx
├── data
│   ├── categories
│   │   ├── ar.js
│   │   └── fr.js
│   └── products
│       ├── ar.js
│       └── fr.js
├── localization
│   ├── translations
│   │   ├── ar.js
│   │   └── fr.js
│   ├── index.js
│   └── LanguageContext.jsx
├── pages
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── Home.jsx
│   ├── Menu.jsx
│   ├── NotFound.jsx
│   └── ProductDetails.jsx
├── themes
│   ├── applyTheme.js
│   └── presets.js
├── utils
│   ├── calculations.js
│   ├── customization.js
│   ├── layout.js
│   ├── validation.js
│   └── whatsapp.js
├── App.css
├── App.jsx
└── main.jsx
```

---

## Centralized Configuration

One of the main advantages of SnackFlow is its centralized configuration system.

Most business-specific settings are managed through:

`src/config/snack.config.js`

This makes it possible to customize the website without changing the main application architecture.

### 1. Business Identity

Controls the business name and general information.

```js
identity: {
  name: "BUNZA",
  slogan: "Du goût, de la bonne humeur.",
  description: "Fresh food, made with love.",
}
```

Available settings:

| Property | Description |
|---|---|
| name | Business name |
| slogan | Brand slogan |
| description | Business description |

### 2. Branding

Controls the visual identity of the website.

```js
branding: {
  logo: "/images/logo.png",

  colors: {
    primary: "#D2562D",
    secondary: "#A84524",
    background: "#F4F3F0",
    surface: "#FFFFFF",
    text: "#291A12",
    muted: "#746B58",
    border: "#E9E7E2",
  },

  font: "Plus Jakarta Sans, sans-serif",
}
```

Available customization:

- Logo.
- Primary color.
- Secondary color.
- Background color.
- Surface color.
- Text color.
- Muted text color.
- Border color.
- Font family.

### 3. Localization

Controls the languages available on the website.

```js
localization: {
  defaultLanguage: "ar",
  availableLanguages: ["fr", "ar"],
}
```

Available choices:

| Setting | Options |
|---|---|
| Default language | `fr`, `ar` |
| Available languages | `["fr"]`, `["ar"]`, `["fr", "ar"]` |

The selected language controls both interface translations and the localized product/category data.

### 4. Contact Information

Controls business contact details.

```js
contact: {
  phone: "212100000000",
  whatsapp: "212600000000",
  email: "contact@example.com",
  address: "Your Business Address",

  instagram: "https://www.instagram.com/your_account/",
  facebook: "https://www.facebook.com/your_page/",
}
```

Available settings:

- Phone number.
- WhatsApp number.
- Email address.
- Business address.
- Instagram URL.
- Facebook URL.

Replace all example values with the actual business information before deployment.

### 5. Ordering Configuration

Controls the available order methods and delivery rules.

```js
ordering: {
  delivery: {
    enabled: true,
    fee: 10,
    minimumOrder: 30,
  },

  takeaway: {
    enabled: true,
  },
}
```

Available options:

| Setting | Description |
|---|---|
| delivery.enabled | Enable or disable delivery |
| delivery.fee | Delivery fee |
| delivery.minimumOrder | Minimum order amount for delivery |
| takeaway.enabled | Enable or disable takeaway |

Example configurations:

**Delivery only**
- Delivery: enabled.
- Takeaway: disabled.

**Takeaway only**
- Delivery: disabled.
- Takeaway: enabled.

**Both methods**
- Delivery: enabled.
- Takeaway: enabled.

### 6. Layout Configuration

Controls the appearance and arrangement of homepage sections.

```js
layout: {
  preset: "modern",

  hero: "split",
  categories: "horizontal",
  products: "grid",
  about: "split",
  contact: "split",

  sections: {
    order: [
      "hero",
      "categories",
      "featuredProducts",
      "about",
      "contact",
    ],

    visibility: {
      hero: true,
      categories: true,
      featuredProducts: true,
      about: true,
      contact: true,
    },
  },
}
```

Available layout choices:

| Section | Available variants |
|---|---|
| Theme preset | `modern`, `bold`, `minimal` |
| Hero | `split`, `centered`, `full-image` |
| Categories | `horizontal`, `grid` |
| Products | `grid`, `showcase`, `list` |
| About | `split` , `centered`|
| Contact | `split` , `centered`|


The section order can be changed, and sections can be enabled or disabled through their visibility settings.

### 7. Features

Controls optional website features.

```js
features: {
  search: true,
  productFilters: true,
  productExtras: true,
  whatsappOrdering: true,
}
```

Available settings:

| Feature | Description |
|---|---|
| search | Product search |
| productFilters | Menu filtering |
| productExtras | Product customization |
| whatsappOrdering | WhatsApp order handoff |

**Note:** The configuration controls features that are already implemented. Adding a new configuration value does not automatically create a new feature or layout variant.

---

## Product & Category Data

Products and categories are stored separately from the UI components.

This makes it easier to update the menu and maintain translations.

### Product Data

```text
src/data/products/
├── fr.js
└── ar.js
```

Each product contains information such as:

- ID.
- Name.
- Description.
- Image.
- Price.
- Category ID.
- Featured status.
- Customization groups.

Example:

```js
{
  id: 1,
  name: "Classic Burger",
  description: "A delicious burger...",
  image: "/images/products/classic-burger.jpg",
  price: 45,
  categoryId: 1,
  featured: true,

  customization: {
    enabled: true,
    groups: [
      {
        id: "size",
        name: "Choose your size",
        type: "single",
        required: true,
        minSelections: 1,
        maxSelections: 1,

        options: [
          {
            id: "regular",
            name: "Regular",
            price: 0,
          },
          {
            id: "double",
            name: "Double",
            price: 15,
          },
        ],
      },
    ],
  },
}
```

**Important:** Product IDs, category IDs, customization group IDs, and option IDs must remain consistent between French and Arabic files. Only translated text should change.

### Category Data

```text
src/data/categories/
├── fr.js
└── ar.js
```

Each category includes:

- ID.
- Name.
- Image.

The category IDs must match the `categoryId` values used by products.

---

## Installation & Setup

### Requirements

- Node.js.
- npm.
- Git.

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Open the project

```bash
cd snackflow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 5. Create a production build

```bash
npm run build
```

### 6. Preview the production build

```bash
npm run preview
```

---

## Customization Guide

To adapt SnackFlow to another restaurant:

1. Update the business identity in `snack.config.js`.
2. Replace the logo.
3. Update the branding colors and fonts.
4. Configure the available languages.
5. Add the business contact information.
6. Configure delivery and takeaway.
7. Choose supported layout variants.
8. Update the French and Arabic translations.
9. Add the business categories.
10. Add products and their customization options.
11. Replace demonstration images with real business images.
12. Test the complete ordering flow.
13. Build and deploy the website.

Each business deployment should use its own configuration and business data.

---

## Current Scope & Limitations

SnackFlow focuses on the customer-facing website and WhatsApp ordering workflow.

The current version does not include:

- Admin dashboard.
- Authentication or customer accounts.
- Backend API.
- Online payment gateway.
- Automatic WhatsApp message sending.
- Real-time order tracking.
- Inventory management.
- Database-based order storage.

The cart is stored locally in the customer's browser. Orders are handed off to WhatsApp and must be confirmed by the business.

---

## Development Roadmap

| Phase | Description | Status |
|---|---|---|
| 01 | Requirements & Planning | Completed |
| 02 | Project Architecture | Completed |
| 03 | Configuration & Localization | Completed |
| 04 | Theme & Layout System | Completed |
| 05 | Homepage Development | Completed |
| 06 | Menu & Product Details | Completed |
| 07 | Product Customization | Completed |
| 08 | Shopping Cart | Completed |
| 09 | Checkout | Completed |
| 10 | WhatsApp Integration | Implemented |
| 11 | Bilingual & RTL Support | Implemented |
| 12 | Testing & Optimization | In Progress |
| 13 | Final Documentation & Deployment | Planned |

---

## Design Philosophy

SnackFlow follows a simple design philosophy:

- Clean and modern interfaces.
- Food-focused visual presentation.
- Warm and customizable branding.
- Consistent design tokens.
- Clear navigation.
- Responsive layouts.
- Smooth animations.
- Accessible and understandable interactions.
- Reusable components and maintainable code.

The goal is not simply to create a beautiful restaurant website, but to provide a practical foundation that can be adapted to different food businesses.

---

## Demonstration Project: BUNZA

**BUNZA** is the demonstration restaurant used to showcase the SnackFlow template.

It provides realistic sample content, including:

- Restaurant branding.
- Logo and visual identity.
- French and Arabic content.
- Product categories.
- Food products and images.
- Product customization.
- Cart and checkout.
- WhatsApp ordering.

BUNZA demonstrates how a real snack business could use SnackFlow without changing the core architecture.

---

## License

This project is currently under development.

Add your chosen license before publishing or distributing the template.

---

<p align="center">
  <strong>SnackFlow</strong>
  <br />
  <sub>From menu to message — a simpler way to order.</sub>
</p>
