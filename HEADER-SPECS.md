# Header/Navigation Design Specifications
**Axtra Platform Navigation System**

---

## HTML Structure

```html
<nav class="nav">
    <div class="nav-container">
        <!-- Logo (Left Side) -->
        <div class="nav-logo">
            <a href="index.html">
                <img src="assets/LOGO 3.png" alt="Axtra">
            </a>
        </div>
        
        <!-- Hamburger Menu Button (Mobile Only, Right Side) -->
        <button class="hamburger" aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
        </button>
        
        <!-- Navigation Links (Right Side on Desktop) -->
        <ul class="nav-links">
            <li><a href="index.html" class="active">Services</a></li>
            <li><a href="browse.html">Browse</a></li>
            <li><a href="tools.html">Tools</a></li>
            <li><a href="account/my-library.html">Library</a></li>
        </ul>
    </div>
</nav>
```

---

## Desktop Navigation (> 768px)

### `.nav` - Main Navigation Container
```css
position: sticky;              /* Sticks to top when scrolling */
top: 0;
background: rgba(255, 255, 255, 0.95);  /* 95% white opacity */
backdrop-filter: blur(10px);   /* Blur effect behind header */
border-bottom: 1px solid var(--border);
z-index: 1000;                 /* Above most content */
```

**Height:** Auto (determined by content padding)
**Estimated Height:** ~65px (with default padding)

### `.nav-container` - Inner Container
```css
display: flex;
justify-content: space-between;  /* Logo left, links right */
align-items: center;
padding: var(--space-md) var(--space-md);  /* 24px vertical, 24px horizontal */
max-width: var(--max-width);     /* 1200px */
margin: 0 auto;                  /* Centered */
```

**Max Width:** 1200px
**Padding:** 24px top/bottom, 24px left/right
**Layout:** Flexbox with space-between

---

## Logo Specifications

### `.nav-logo` - Logo Container
```css
font-size: 1.25rem;            /* 20px (not used for image logo) */
font-weight: 600;
letter-spacing: -0.01em;
```

### `.nav-logo a` - Logo Link
```css
display: flex;
align-items: center;
transition: var(--transition);  /* 200ms ease-out */
```

**Hover State:**
```css
opacity: 0.85;                 /* 85% opacity on hover */
```

### `.nav-logo img` - Logo Image
```css
height: 32px;                  /* Fixed height */
width: auto;                   /* Maintains aspect ratio */
display: block;
```

**Logo File:** `assets/LOGO 3.png` (color version for light backgrounds)
**Logo Height:** 32px
**Logo Width:** Auto (maintains aspect ratio)
**Position:** Left side of header

---

## Navigation Links (Desktop)

### `.nav-links` - Links Container
```css
display: flex;
gap: var(--space-lg);          /* 40px between links */
list-style: none;
```

**Layout:** Horizontal flexbox
**Spacing Between Links:** 40px
**Position:** Right side of header

### `.nav-links a` - Individual Links
```css
font-size: 0.9375rem;          /* 15px */
font-weight: 500;              /* Medium weight */
padding: var(--space-xs) 0;    /* 8px vertical, 0 horizontal */
border-bottom: 2px solid transparent;
color: var(--text-primary);
```

**Font Size:** 15px
**Font Weight:** 500 (medium)
**Vertical Padding:** 8px
**Bottom Border:** 2px (transparent by default)

### Link States

**Hover State:**
```css
border-bottom-color: var(--accent);  /* Blue underline */
color: var(--text-primary);
```

**Active/Current Page:**
```css
border-bottom-color: var(--accent);  /* Blue underline */
color: var(--text-primary);
```

---

## Hamburger Menu Button (Mobile Only)

### `.hamburger` - Button Container
```css
display: none;                 /* Hidden on desktop */
flex-direction: column;
gap: 5px;                      /* 5px between bars */
background: none;
border: none;
cursor: pointer;
padding: 8px;
z-index: 1001;                 /* Above nav */
```

**Display:** Hidden by default (shown on mobile)
**Position:** Right side (between logo and nav-links)
**Padding:** 8px

### `.hamburger span` - Menu Bars
```css
display: block;
width: 24px;                   /* Bar width */
height: 2px;                   /* Bar thickness */
background: var(--text-primary);
transition: var(--transition); /* 200ms ease-out */
border-radius: 2px;
```

**Bar Dimensions:** 24px × 2px
**Bar Count:** 3 bars
**Gap Between Bars:** 5px
**Border Radius:** 2px (slightly rounded)

### Active/Open State Animation
```css
/* Top bar rotates 45deg and moves down */
.hamburger.active span:nth-child(1) {
  transform: rotate(45deg) translate(7px, 7px);
}

/* Middle bar fades out */
.hamburger.active span:nth-child(2) {
  opacity: 0;
}

/* Bottom bar rotates -45deg and moves up */
.hamburger.active span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -7px);
}
```

---

## Mobile Navigation (≤ 768px)

### Breakpoint Trigger
```css
@media (max-width: 768px) { ... }
```

### Mobile Hamburger
```css
.hamburger {
  display: flex;               /* Show hamburger button */
}
```

### Mobile Dropdown Menu
```css
.nav-links {
  position: fixed;
  top: 65px;                   /* Below header */
  right: -100%;                /* Hidden off-screen */
  width: 280px;                /* Dropdown width */
  height: calc(100vh - 65px);  /* Full viewport minus header */
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px);
  flex-direction: column;      /* Vertical stacking */
  gap: 0;
  padding: var(--space-lg);    /* 40px padding */
  border-left: 1px solid var(--border);
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
  transition: right 0.3s ease; /* Slide animation */
  overflow-y: auto;            /* Scrollable if needed */
}
```

**Position:** Fixed, slides in from right
**Width:** 280px
**Top Position:** 65px (below header)
**Animation:** Slides from right (-100% to 0)
**Duration:** 300ms

### Mobile Menu Open State
```css
.nav-links.active {
  right: 0;                    /* Slides into view */
}
```

### Mobile Link Items
```css
.nav-links li {
  width: 100%;                 /* Full width */
}

.nav-links a {
  display: block;
  padding: var(--space-md) 0;  /* 24px vertical */
  border-bottom: 1px solid var(--border);
  font-size: 1rem;             /* 16px (larger on mobile) */
}
```

**Width:** Full width of dropdown
**Padding:** 24px vertical
**Font Size:** 16px (larger than desktop)
**Border:** Bottom border between items

---

## Smaller Mobile (≤ 480px)

```css
@media (max-width: 480px) {
  .nav-links {
    width: 240px;              /* Narrower dropdown */
  }
}
```

**Dropdown Width:** 240px (instead of 280px)

---

## Layout Measurements Summary

### Desktop Header
- **Total Height:** ~65px
- **Container Max Width:** 1200px
- **Container Padding:** 24px (all sides)
- **Logo Height:** 32px
- **Logo Position:** Left
- **Links Position:** Right
- **Link Spacing:** 40px between items
- **Link Font Size:** 15px

### Mobile Header
- **Total Height:** ~65px (same as desktop)
- **Hamburger Position:** Right (next to logo)
- **Hamburger Size:** 24px × 24px (touch area with 8px padding)
- **Dropdown Width:** 280px (tablet), 240px (phone)
- **Dropdown Height:** Full viewport minus header
- **Dropdown Position:** Slides from right
- **Link Font Size:** 16px

---

## Behavior & Interactions

### Desktop
1. **Sticky Positioning:** Header sticks to top when scrolling
2. **Hover Effect:** Links show blue underline on hover
3. **Active State:** Current page link has blue underline
4. **Logo Hover:** Logo fades to 85% opacity

### Mobile
1. **Hamburger Click:** Opens/closes slide-in menu
2. **Menu Animation:** Slides in from right (300ms)
3. **Hamburger Animation:** Transforms to X icon
4. **Click Outside:** Closes menu
5. **Click Link:** Closes menu and navigates
6. **Overlay:** Menu covers content, blurred backdrop

---

## Accessibility Features

- **Semantic HTML:** Uses `<nav>` element
- **ARIA Label:** Hamburger button has `aria-label="Menu"`
- **Keyboard Accessible:** All links focusable via keyboard
- **Focus States:** Visual feedback on focus
- **List Structure:** Links in proper `<ul>` structure

---

## Z-Index Hierarchy

```
Header: 1000
Hamburger Button: 1001 (when active)
Dropdown Menu: Inherits from nav-links
```

---

## JavaScript Functionality

Located in: `js/main.js`

**Features:**
- Toggle hamburger and menu classes (`.active`)
- Close menu when clicking outside
- Close menu when clicking any link
- Smooth menu slide animation

---

## Design Principles

✓ **Minimal & Clean:** No heavy graphics or decorative elements
✓ **Sticky Navigation:** Always accessible while scrolling
✓ **Responsive:** Seamless mobile experience with hamburger menu
✓ **Backdrop Blur:** Modern glassmorphism effect
✓ **Smooth Animations:** 200-300ms transitions
✓ **High Contrast:** Good readability on light background
✓ **Touch-Friendly:** Large touch targets on mobile (44px+)
