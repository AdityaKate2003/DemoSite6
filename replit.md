# PhotoVault - Client Photo Gallery Platform

## Overview

PhotoVault is a professional photography gallery platform that allows photographers to securely deliver photos to their clients. The application provides a public-facing marketing site showcasing photography portfolios, and a private client area where authenticated users can access their personal photo galleries. The platform emphasizes elegant design, secure access control, and an intuitive user experience for viewing and browsing photography collections.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Static Site Structure**: The application uses a traditional multi-page HTML architecture with separate pages for different functionalities (home, portfolio, contact, login, gallery). This approach was chosen for simplicity, fast loading times, and easy maintenance without requiring a complex build process.

**Styling Approach**: CSS custom properties (CSS variables) are used for theming, with a cohesive dark elegant design system using charcoal (#333), black (#1a1a1a, #2a2a2a), white (#fff), silver (#c0c0c0), and pearl (#e8e8e8) colors. The design implements:
- Playfair Display font for headings (elegant, serif)
- Poppins font for body text (modern, sans-serif)
- Responsive grid layouts for photo galleries
- Smooth scroll behavior and intersection observers for animations

**Client-Side Routing**: Navigation between pages uses standard HTML anchor links. The application does NOT use a single-page application (SPA) framework, keeping the architecture simple and SEO-friendly.

**Interactive Components**:
- Responsive navigation with hamburger menu for mobile devices
- Preloader with camera shutter animation for initial page load
- Lightbox viewer for full-size image viewing with navigation controls
- Portfolio filtering system (weddings, events, portraits categories)
- Masonry grid layout for photo galleries

**Authentication State Management**: Uses client-side JavaScript to manage login state, storing authentication status in localStorage. The gallery page is protected and requires authentication, redirecting unauthorized users to the login page. This is a demo implementation - production use would require backend authentication.

### Image Management

**Gallery Display**: Photos are displayed in a responsive masonry grid layout that adapts to different screen sizes. The lightbox component allows users to view images full-screen with next/previous navigation and image metadata display.

**Portfolio Categorization**: Images are organized by category (weddings, events, portraits) with client-side filtering capabilities using a JavaScript array. Demo images are loaded from Picsum Photos API.

### Authentication & Authorization

**Login System**: The application implements a client-login flow through a dedicated login page (`login.html`). Users authenticate with email and password credentials. The architecture includes:
- Form validation with error message display
- Session management for authenticated users
- Logout functionality
- Protected routes (gallery page requires authentication)

**Access Control Pattern**: The application separates public pages (home, portfolio, contact) from protected pages (gallery). Client-side localStorage-based authentication protects gallery access - users must login with any valid email (6+ char password) to access the gallery page.

### Design Patterns

**Progressive Enhancement**: The site uses intersection observers for scroll-based animations, providing a graceful fallback for browsers without support.

**Mobile-First Responsive Design**: The CSS and layout structure suggests a mobile-first approach with responsive breakpoints for tablet and desktop views.

**Component-Based Styling**: CSS is organized with reusable component classes (buttons, cards, grids) following a consistent naming convention.

## External Dependencies

### Frontend Libraries

1. **Google Fonts**: Delivers custom typography (Playfair Display and Poppins fonts) for consistent cross-platform rendering.

2. **Font Awesome 6.4.0**: Provides icon library via CDN for UI elements (camera icons, navigation arrows, social media icons, contact information icons).

### Current Implementation Status

This is a **frontend-only demo** built with pure HTML, CSS, and JavaScript. For production use, the following backend services would be needed:

1. **Authentication Service**: Currently using client-side localStorage (demo only). Production requires server-side authentication with proper session management.

2. **Image Storage**: Currently using Picsum Photos API for demo images. Production requires cloud storage (AWS S3, Cloudinary, etc.) for client photos.

3. **Database**: Would be needed to store:
   - User credentials and authentication data
   - Gallery associations (which photos belong to which client)
   - Image metadata (titles, descriptions, categories)
   - Client information

4. **API Layer**: Would handle:
   - User authentication
   - Gallery image retrieval
   - Portfolio content loading
   - Contact form submission

### Asset Dependencies

The application relies on external image assets for:
- Hero background images
- Portfolio showcase images
- Gallery photos
- Floating decorative images on login page

These assets are likely stored in a content delivery network (CDN) or cloud storage service for optimized loading and scalability.