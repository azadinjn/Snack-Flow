# SnackFlow — Project Specification

**Version:** 1.0  
**Project Type:** Reusable Frontend Website Template  
**Status:** Requirements Approved

## 1. Project Overview

SnackFlow is a reusable, customizable React template designed to create independent, modern websites for snack restaurants and small food businesses.

Each snack receives its own website, branding, menu, products, configuration, and deployment.

The project aims to simplify the creation of professional food ordering websites without requiring a backend.

## 2. Project Objectives

- Build a reusable website template.
- Provide a modern and responsive user experience.
- Allow advanced customization of website layouts and sections.
- Display products, categories, and product details.
- Support shopping cart functionality.
- Allow customers to submit orders through WhatsApp.
- Support French and Arabic languages.
- Make each website independently deployable.

## 3. Project Scope

### Included Features

- Responsive homepage.
- Customizable website branding.
- Customizable layouts and homepage sections.
- French and Arabic language support.
- RTL and LTR layouts.
- Menu and category management through configuration.
- Product details pages.
- Product extras and customization.
- Shopping cart.
- LocalStorage cart persistence.
- Checkout form and validation.
- Delivery and takeaway options.
- WhatsApp order message generation.
- Basic SEO and accessibility.
- Independent deployment for each snack.

### Excluded Features (Version 1)

- Backend and database.
- Admin dashboard.
- Online payments.
- Customer accounts and authentication.
- Real-time order tracking.
- Automatic WhatsApp message sending.
- Real-time inventory management.

## 4. Website Pages

| Page | Route | Purpose |
|---|---|---|
| Home | / | Main landing page |
| Menu | /menu | Browse food products |
| Product Details | /menu/:id | View and customize products |
| Cart | /cart | Manage selected products |
| Checkout | /checkout | Enter customer and order details |
| Not Found | * | Handle unknown routes |

About and Contact content can initially be implemented as homepage sections.

## 5. Functional Requirements

- FR01: Browse products.
- FR02: Search products.
- FR03: Filter products by category.
- FR04: View product details.
- FR05: Customize products with extras and available options.
- FR06: Add products to cart.
- FR07: Update product quantities.
- FR08: Remove products from cart.
- FR09: Calculate subtotal, delivery fee, and total.
- FR10: Persist cart data using LocalStorage.
- FR11: Validate checkout information.
- FR12: Select delivery or takeaway.
- FR13: Generate a structured WhatsApp order message.
- FR14: Open WhatsApp with the prepared message.
- FR15: Customize website branding and content.
- FR16: Customize homepage layouts and sections.
- FR17: Support French and Arabic content and layouts.

## 6. Customization System

Each snack website must support independent configuration.

### Branding
- Business name.
- Logo.
- Colors.
- Typography.
- Contact information.
- WhatsApp number.
- Address and opening hours.

### Content
- Categories.
- Products.
- Product descriptions.
- Prices.
- Product images.
- Extras and options.

### Layout
- Homepage section visibility.
- Homepage section ordering.
- Available layout presets.
- Hero section variants.
- Product display variants.

Customization must not require rewriting core business logic.

## 7. Languages

Supported languages:
- French (FR).
- Arabic (AR).

Requirements:
- Language switching.
- RTL support for Arabic.
- LTR support for French.
- Translatable navigation, buttons, labels, and messages.
- Localized product and category content.

## 8. Ordering System

Supported order types:
- Delivery.
- Takeaway.

Checkout information:
- Customer name.
- Phone number.
- Order type.
- Delivery address when applicable.
- Optional order notes.
- Order summary.

WhatsApp integration:
- Generate an order summary.
- Include customer details and selected products.
- Include prices and total.
- Open the configured snack WhatsApp number.

The customer must manually send the prepared message.

## 9. Technical Stack

- React.
- Vite.
- Tailwind CSS v4.
- React Router.
- Context API.
- LocalStorage.
- Lucide React.
- GSAP (optional animations).

No backend or database is required for Version 1.

## 10. Deployment Strategy

Each snack website must be independently deployable.

Each deployment will have:
- Its own configuration.
- Its own branding and assets.
- Its own product data.
- Its own WhatsApp number.
- Its own environment configuration when required.
- Its own hosting and domain.

The template source will be maintained in a central GitHub repository.

## 11. Quality Requirements

- Responsive design.
- Reusable components.
- Maintainable code.
- Clear separation of configuration and business logic.
- Accessible interface.
- SEO fundamentals.
- Reliable cart calculations.
- Checkout validation.
- No exposure of sensitive information.

## 12. Development Roadmap

1. Requirements and project planning.
2. Git and repository setup.
3. Design system.
4. Project architecture.
5. Homepage and layout.
6. Menu and product details.
7. Product customization.
8. Shopping cart.
9. Checkout and validation.
10. WhatsApp integration.
11. Localization and RTL.
12. Testing and optimization.
13. Deployment and documentation.

## 13. Git Workflow

- Main branch: stable code.
- Feature branches: isolated development tasks.
- Pull Requests: review changes before merging.
- Conventional Commits: consistent commit messages.
- Every feature must be tested before merging.

## 14. Project Success Criteria

SnackFlow is considered ready when a new snack website can be created by configuring branding, content, layout, products, and WhatsApp details without rewriting the shared application logic.