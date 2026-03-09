'use strict';

/* ================================================
   CSS READER — pull already-loaded stylesheet text
   from document.styleSheets (works on file:// too)
   ================================================ */

function getSectionCss(section) {
    const target = `css/${section}.css`;
    const sheet = Array.from(document.styleSheets).find(
        s => s.href && s.href.includes(target)
    );
    if (!sheet) return null;
    try {
        return Array.from(sheet.cssRules)
            .map(r => r.cssText)
            .join('\n\n');
    } catch {
        return null;
    }
}


/* ================================================
   COMPONENT DATA
   ================================================ */

const HEADER_INNER = `
    <div class="logo">Logo</div>
    <nav class="main-nav">
        <a href="">Home</a>
        <a href="">About</a>
        <a href="">Services</a>
        <a href="">Contact</a>
    </nav>
    <menu class="utility-nav">
        <a href="">Login</a>
        <a href="">Sign Up</a>
    </menu>
    <button class="search-btn">Search</button>`;

const components = {

    headers: [
        {
            label: 'Header 1 — Full Spread',
            desc: 'All elements distributed with space-between across the full width.',
            html: `<header class="factory l0">${HEADER_INNER}
</header>`,
            preview: 'flush',
        },
        {
            label: 'Header 2 — Logo Left Anchor',
            desc: 'Logo is left-anchored, all other elements group to the right.',
            html: `<header class="factory l1">${HEADER_INNER}
</header>`,
            preview: 'flush',
        },
        {
            label: 'Header 3 — Logo Left, No Utility Nav',
            desc: 'Logo left, main nav, and search only. Utility nav links hidden.',
            html: `<header class="factory l2">${HEADER_INNER}
</header>`,
            preview: 'flush',
        },
        {
            label: 'Header 4 — Minimal, Logo + Nav Only',
            desc: 'Clean minimal header: logo and navigation, nothing else.',
            html: `<header class="factory l3">${HEADER_INNER}
</header>`,
            preview: 'flush',
        },
        {
            label: 'Header 5 — Nav Anchors Left',
            desc: 'Logo and nav on the left, utility links and search on the right.',
            html: `<header class="factory l4">${HEADER_INNER}
</header>`,
            preview: 'flush',
        },
        {
            label: 'Header 6 — Two-Row (Logo Bar + Nav Bar)',
            desc: 'Stacked header: branding and utilities on top, full navigation below.',
            html: `<header class="factory l5">
    <div class="header-top">
        <div class="logo">Logo</div>
        <menu class="utility-nav">
            <a href="">Login</a>
            <a href="">Sign Up</a>
        </menu>
        <button class="search-btn">Search</button>
    </div>
    <div class="header-bottom">
        <nav class="main-nav">
            <a href="">Home</a>
            <a href="">About</a>
            <a href="">Services</a>
            <a href="">Contact</a>
            <a href="">Blog</a>
        </nav>
    </div>
</header>`,
            preview: 'flush',
        },
    ],

    footers: [
        {
            label: 'Footer 1 — Simple Centered',
            desc: 'Minimal single-line footer with centered copyright text.',
            html: `<footer class="factory-footer f1">
    <p>&copy; 2024 Company Name. All rights reserved.</p>
</footer>`,
            preview: 'flush',
        },
        {
            label: 'Footer 2 — Three Column',
            desc: 'Three-column layout with logo/tagline, navigation links, and social links.',
            html: `<footer class="factory-footer f2">
    <div class="footer-col">
        <div class="logo">Logo</div>
        <p class="footer-tagline">Building great products for people who care about quality and craft.</p>
    </div>
    <div class="footer-col">
        <h4>Navigation</h4>
        <nav>
            <a href="">Home</a>
            <a href="">About</a>
            <a href="">Services</a>
            <a href="">Contact</a>
        </nav>
    </div>
    <div class="footer-col">
        <h4>Connect</h4>
        <nav>
            <a href="">Twitter</a>
            <a href="">LinkedIn</a>
            <a href="">GitHub</a>
            <a href="">Dribbble</a>
        </nav>
    </div>
</footer>`,
            preview: 'flush',
        },
        {
            label: 'Footer 3 — Dark with Newsletter',
            desc: 'Dark footer with link columns, newsletter signup, and a bottom legal bar.',
            html: `<footer class="factory-footer f3">
    <div class="footer-top">
        <div class="footer-brand">
            <div class="logo">Logo</div>
            <p>Great products, built with care and attention to detail.</p>
        </div>
        <div class="footer-links">
            <div class="footer-col">
                <h4>Product</h4>
                <a href="">Features</a>
                <a href="">Pricing</a>
                <a href="">Changelog</a>
                <a href="">Roadmap</a>
            </div>
            <div class="footer-col">
                <h4>Company</h4>
                <a href="">About</a>
                <a href="">Blog</a>
                <a href="">Careers</a>
                <a href="">Press</a>
            </div>
        </div>
        <div class="footer-newsletter">
            <h4>Stay in the loop</h4>
            <p>Get updates on new components and patterns.</p>
            <div class="newsletter-form">
                <input type="email" placeholder="Enter your email">
                <button>Subscribe</button>
            </div>
        </div>
    </div>
    <div class="footer-bottom">
        <p>&copy; 2024 Company Name. All rights reserved.</p>
        <nav>
            <a href="">Privacy</a>
            <a href="">Terms</a>
            <a href="">Cookies</a>
        </nav>
    </div>
</footer>`,
            preview: 'flush',
        },
        {
            label: 'Footer 4 — Minimal Horizontal',
            desc: 'Slim single-row footer: logo left, links center, copyright right.',
            html: `<footer class="factory-footer f4">
    <div class="logo">Logo</div>
    <nav>
        <a href="">Privacy Policy</a>
        <a href="">Terms of Service</a>
        <a href="">Sitemap</a>
        <a href="">Contact</a>
    </nav>
    <p class="copyright">&copy; 2024 Company</p>
</footer>`,
            preview: 'flush',
        },
    ],

    toolbars: [
        {
            label: 'Toolbar 1 — Button Groups',
            desc: 'Grouped action buttons with dividers, like a text editor toolbar.',
            html: `<div class="factory-toolbar t1">
    <div class="tb-group">
        <button class="tb-btn">Cut</button>
        <button class="tb-btn">Copy</button>
        <button class="tb-btn">Paste</button>
    </div>
    <div class="tb-divider"></div>
    <div class="tb-group">
        <button class="tb-btn active">Bold</button>
        <button class="tb-btn">Italic</button>
        <button class="tb-btn">Underline</button>
    </div>
    <div class="tb-divider"></div>
    <div class="tb-group">
        <button class="tb-btn active">Left</button>
        <button class="tb-btn">Center</button>
        <button class="tb-btn">Right</button>
        <button class="tb-btn">Justify</button>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Toolbar 2 — Labeled Sections',
            desc: 'Toolbar with visible section labels separating groups of actions.',
            html: `<div class="factory-toolbar t2">
    <div class="tb-section">
        <span class="tb-section-label">File</span>
        <div class="tb-group">
            <button class="tb-btn">New</button>
            <button class="tb-btn">Open</button>
            <button class="tb-btn">Save</button>
        </div>
    </div>
    <div class="tb-section">
        <span class="tb-section-label">Edit</span>
        <div class="tb-group">
            <button class="tb-btn">Undo</button>
            <button class="tb-btn">Redo</button>
        </div>
    </div>
    <div class="tb-section">
        <span class="tb-section-label">View</span>
        <div class="tb-group">
            <button class="tb-btn active">Grid</button>
            <button class="tb-btn">List</button>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Toolbar 3 — App Bar',
            desc: 'Full-width top app bar with hamburger, title, search, and user actions.',
            html: `<div class="factory-toolbar t3">
    <button class="tb-icon-btn" title="Menu">&#9776;</button>
    <span class="tb-title">App Name</span>
    <div class="tb-spacer"></div>
    <div class="tb-search">
        <input type="text" placeholder="Search&hellip;">
    </div>
    <button class="tb-icon-btn" title="Notifications">&#128276;</button>
    <button class="tb-icon-btn" title="Settings">&#9881;</button>
    <div class="tb-avatar">CL</div>
</div>`,
            preview: 'flush',
        },
    ],

    chips: [
        {
            label: 'Chips 1 — Filter Chips',
            desc: 'Selectable chips for filtering content by category or tag.',
            html: `<div class="chips-group c1">
    <button class="chip active">All</button>
    <button class="chip">Design</button>
    <button class="chip">Development</button>
    <button class="chip">Marketing</button>
    <button class="chip">Research</button>
    <button class="chip">Strategy</button>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Chips 2 — Dismissible / Input Tags',
            desc: 'Tags with a remove button, common in multi-select fields.',
            html: `<div class="chips-group c2">
    <span class="chip dismissible">React <button class="chip-dismiss" aria-label="Remove React">&#x2715;</button></span>
    <span class="chip dismissible">TypeScript <button class="chip-dismiss" aria-label="Remove TypeScript">&#x2715;</button></span>
    <span class="chip dismissible">Node.js <button class="chip-dismiss" aria-label="Remove Node.js">&#x2715;</button></span>
    <span class="chip dismissible">GraphQL <button class="chip-dismiss" aria-label="Remove GraphQL">&#x2715;</button></span>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Chips 3 — Status Badges',
            desc: 'Colored semantic chips for status labels and categorization.',
            html: `<div class="chips-group c3">
    <span class="chip status success">Active</span>
    <span class="chip status warning">Pending</span>
    <span class="chip status danger">Overdue</span>
    <span class="chip status info">In Review</span>
    <span class="chip status neutral">Archived</span>
</div>`,
            preview: 'padded',
        },
    ],

    alerts: [
        {
            label: 'Alert 1 — Semantic Variants',
            desc: 'All four semantic alert types: success, warning, error, and info.',
            html: `<div class="alerts-group">
    <div class="factory-alert success">
        <span class="alert-icon">&#10003;</span>
        <p>Your changes have been saved successfully.</p>
    </div>
    <div class="factory-alert warning">
        <span class="alert-icon">!</span>
        <p>Your subscription expires in 3 days. Renew now to avoid any interruption.</p>
    </div>
    <div class="factory-alert error">
        <span class="alert-icon">&#10005;</span>
        <p>Unable to process payment. Please check your card details and try again.</p>
    </div>
    <div class="factory-alert info">
        <span class="alert-icon">i</span>
        <p>Scheduled maintenance on Sunday, March 10 from 2&ndash;4 AM UTC.</p>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Alert 2 — Dismissible',
            desc: 'Alerts with a close button. Click &times; to remove from the preview.',
            html: `<div class="alerts-group">
    <div class="factory-alert success dismissible">
        <span class="alert-icon">&#10003;</span>
        <p>Profile updated successfully.</p>
        <button class="alert-dismiss" aria-label="Dismiss">&times;</button>
    </div>
    <div class="factory-alert warning dismissible">
        <span class="alert-icon">!</span>
        <p>You are using 90% of your storage quota. <a href="" style="color:inherit;font-weight:600;">Upgrade your plan.</a></p>
        <button class="alert-dismiss" aria-label="Dismiss">&times;</button>
    </div>
    <div class="factory-alert error dismissible">
        <span class="alert-icon">&#10005;</span>
        <p>Session expired. Please sign in again to continue.</p>
        <button class="alert-dismiss" aria-label="Dismiss">&times;</button>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Alert 3 — Rich (Icon + Title + Action)',
            desc: 'Full-featured alert with icon, bold title, description text, and a call-to-action link.',
            html: `<div class="alerts-group">
    <div class="factory-alert info rich">
        <span class="alert-icon">i</span>
        <div class="alert-body-content">
            <p class="alert-title">Update available</p>
            <p class="alert-text">Version 3.2.0 is ready with performance improvements and bug fixes.</p>
            <a href="" class="alert-action">View release notes &rarr;</a>
        </div>
        <button class="alert-dismiss" aria-label="Dismiss">&times;</button>
    </div>
    <div class="factory-alert warning rich">
        <span class="alert-icon">!</span>
        <div class="alert-body-content">
            <p class="alert-title">Action required</p>
            <p class="alert-text">Your billing information is incomplete. Add a payment method to keep your account active.</p>
            <a href="" class="alert-action">Update billing &rarr;</a>
        </div>
        <button class="alert-dismiss" aria-label="Dismiss">&times;</button>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Alert 4 — Toast Notifications',
            desc: 'Dark floating toasts, typically shown in a corner. Light variant included.',
            html: `<div class="toast-stack">
    <div class="factory-toast dark success">
        <span class="toast-icon">&#10003;</span>
        <p>File uploaded successfully.</p>
    </div>
    <div class="factory-toast dark info">
        <span class="toast-icon">i</span>
        <p>3 new notifications waiting.</p>
    </div>
    <div class="factory-toast dark error">
        <span class="toast-icon">&#10005;</span>
        <p>Connection lost. Retrying&hellip;</p>
    </div>
    <div class="factory-toast light warning">
        <span class="toast-icon">!</span>
        <p>Draft saved. Remember to publish.</p>
    </div>
</div>`,
            preview: 'padded',
        },
    ],

    cards: [
        {
            label: 'Card 1 — Blog / Article',
            desc: 'Content cards with image, category tag, title, excerpt, author, and read time.',
            html: `<div class="cards-grid cols-2">
    <article class="factory-card blog-card">
        <div class="card-img"></div>
        <div class="card-body">
            <span class="card-tag">Design</span>
            <h3>Building a Design System from Scratch</h3>
            <p>How we went from scattered styles to a consistent, scalable component library in just three months.</p>
            <div class="card-footer">
                <div class="card-author">
                    <div class="author-avatar">JD</div>
                    <span>Jane Doe &middot; Mar 5</span>
                </div>
                <span class="card-read-time">5 min read</span>
            </div>
        </div>
    </article>
    <article class="factory-card blog-card">
        <div class="card-img"></div>
        <div class="card-body">
            <span class="card-tag">Development</span>
            <h3>Why Vanilla CSS is Making a Strong Comeback</h3>
            <p>Modern CSS features like nesting, container queries, and :has() are changing how we write styles.</p>
            <div class="card-footer">
                <div class="card-author">
                    <div class="author-avatar">AR</div>
                    <span>Alex Rivera &middot; Feb 28</span>
                </div>
                <span class="card-read-time">7 min read</span>
            </div>
        </div>
    </article>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Card 2 — Product',
            desc: 'E-commerce product cards with image area, rating, price, sale badge, and add-to-cart button.',
            html: `<div class="cards-grid cols-3">
    <div class="factory-card product-card">
        <div class="product-img">
            <span class="product-badge">Sale</span>
            &#127911;
        </div>
        <div class="product-body">
            <p class="product-name">Wireless Headphones</p>
            <p class="product-category">Audio &bull; Electronics</p>
            <div class="product-rating">
                <span class="stars">&#9733;&#9733;&#9733;&#9733;&#9734;</span>
                <span class="rating-count">(128)</span>
            </div>
            <div class="product-footer">
                <p class="price">$89.99 <span class="was">$129.99</span></p>
                <button class="add-btn">Add to cart</button>
            </div>
        </div>
    </div>
    <div class="factory-card product-card">
        <div class="product-img">&#9000;</div>
        <div class="product-body">
            <p class="product-name">Mechanical Keyboard</p>
            <p class="product-category">Peripherals &bull; Computing</p>
            <div class="product-rating">
                <span class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                <span class="rating-count">(89)</span>
            </div>
            <div class="product-footer">
                <p class="price">$149.00</p>
                <button class="add-btn">Add to cart</button>
            </div>
        </div>
    </div>
    <div class="factory-card product-card">
        <div class="product-img">&#128276;</div>
        <div class="product-body">
            <p class="product-name">USB-C Hub 7-in-1</p>
            <p class="product-category">Accessories &bull; Computing</p>
            <div class="product-rating">
                <span class="stars">&#9733;&#9733;&#9733;&#9733;&#9734;</span>
                <span class="rating-count">(203)</span>
            </div>
            <div class="product-footer">
                <p class="price">$49.99</p>
                <button class="add-btn">Add to cart</button>
            </div>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Card 3 — Profile / User',
            desc: 'User profile cards with cover banner, avatar, name, role, stats, and follow button.',
            html: `<div class="cards-grid cols-3">
    <div class="factory-card profile-card">
        <div class="profile-cover"></div>
        <div class="profile-body">
            <div class="profile-avatar">SC</div>
            <p class="profile-name">Sarah Chen</p>
            <p class="profile-title">Frontend Engineer</p>
            <div class="profile-stats">
                <div class="stat"><strong>2.4k</strong><span>Followers</span></div>
                <div class="stat"><strong>186</strong><span>Projects</span></div>
                <div class="stat"><strong>94</strong><span>Stars</span></div>
            </div>
            <button class="follow-btn">Follow</button>
        </div>
    </div>
    <div class="factory-card profile-card">
        <div class="profile-cover"></div>
        <div class="profile-body">
            <div class="profile-avatar">ML</div>
            <p class="profile-name">Marcus Lee</p>
            <p class="profile-title">Product Designer</p>
            <div class="profile-stats">
                <div class="stat"><strong>5.1k</strong><span>Followers</span></div>
                <div class="stat"><strong>73</strong><span>Projects</span></div>
                <div class="stat"><strong>412</strong><span>Stars</span></div>
            </div>
            <button class="follow-btn">Follow</button>
        </div>
    </div>
    <div class="factory-card profile-card">
        <div class="profile-cover"></div>
        <div class="profile-body">
            <div class="profile-avatar">RP</div>
            <p class="profile-name">Rita Patel</p>
            <p class="profile-title">Full-Stack Developer</p>
            <div class="profile-stats">
                <div class="stat"><strong>918</strong><span>Followers</span></div>
                <div class="stat"><strong>241</strong><span>Projects</span></div>
                <div class="stat"><strong>57</strong><span>Stars</span></div>
            </div>
            <button class="follow-btn">Follow</button>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Card 4 — Stat / Metric',
            desc: 'Dashboard KPI cards with icon, metric value, label, and trend indicator.',
            html: `<div class="cards-grid cols-4">
    <div class="factory-card stat-card">
        <div class="stat-header">
            <span class="stat-label">Revenue</span>
            <span class="stat-icon">&#128176;</span>
        </div>
        <p class="stat-value">$48,295</p>
        <div class="stat-trend up">
            <span class="trend-pct">&#9650; 12.5%</span>
            <span class="trend-label">vs last month</span>
        </div>
    </div>
    <div class="factory-card stat-card">
        <div class="stat-header">
            <span class="stat-label">Active Users</span>
            <span class="stat-icon">&#128100;</span>
        </div>
        <p class="stat-value">8,412</p>
        <div class="stat-trend up">
            <span class="trend-pct">&#9650; 3.2%</span>
            <span class="trend-label">vs last month</span>
        </div>
    </div>
    <div class="factory-card stat-card">
        <div class="stat-header">
            <span class="stat-label">Conversion</span>
            <span class="stat-icon">&#127919;</span>
        </div>
        <p class="stat-value">3.6%</p>
        <div class="stat-trend down">
            <span class="trend-pct">&#9660; 0.4%</span>
            <span class="trend-label">vs last month</span>
        </div>
    </div>
    <div class="factory-card stat-card">
        <div class="stat-header">
            <span class="stat-label">Avg. Session</span>
            <span class="stat-icon">&#9201;</span>
        </div>
        <p class="stat-value">4m 32s</p>
        <div class="stat-trend up">
            <span class="trend-pct">&#9650; 1.1%</span>
            <span class="trend-label">vs last month</span>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
    ],

    modals: [
        {
            label: 'Modal 1 — Basic',
            desc: 'Standard dialog with header, scrollable body, and a cancel/confirm footer.',
            html: `<div class="modal-scene">
    <button class="open-modal-btn" data-open-modal>Open Modal</button>
    <p class="scene-note">Uses native &lt;dialog&gt; &mdash; backdrop click also closes</p>
</div>
<dialog class="factory-modal m1">
    <div class="modal-header">
        <h2>Edit Profile</h2>
        <button class="modal-close" data-close-modal aria-label="Close">&times;</button>
    </div>
    <div class="modal-body">
        <div class="form-group">
            <label for="m1-name">Display name</label>
            <input type="text" id="m1-name" placeholder="Jane Doe">
        </div>
        <div class="form-group">
            <label for="m1-email">Email address</label>
            <input type="email" id="m1-email" placeholder="jane@example.com">
        </div>
        <div class="form-group">
            <label for="m1-bio">Bio</label>
            <input type="text" id="m1-bio" placeholder="Frontend engineer &amp; design enthusiast">
        </div>
    </div>
    <div class="modal-footer">
        <button class="btn-modal-ghost" data-close-modal>Cancel</button>
        <button class="btn-modal-primary">Save Changes</button>
    </div>
</dialog>`,
            preview: 'flush',
        },
        {
            label: 'Modal 2 — Confirmation (Destructive)',
            desc: 'Compact centered dialog for confirming irreversible actions.',
            html: `<div class="modal-scene">
    <button class="open-modal-btn" data-open-modal>Delete Project</button>
    <p class="scene-note">Destructive confirmation pattern</p>
</div>
<dialog class="factory-modal m2">
    <div class="modal-icon danger">&#128465;</div>
    <h2>Delete this project?</h2>
    <p class="modal-desc">This will permanently delete <strong>My Portfolio Site</strong> and all of its data. This action cannot be undone.</p>
    <div class="modal-footer">
        <button class="btn-modal-ghost" data-close-modal>Cancel</button>
        <button class="btn-modal-danger" data-close-modal>Yes, delete it</button>
    </div>
</dialog>`,
            preview: 'flush',
        },
        {
            label: 'Modal 3 — Form / Sign Up',
            desc: 'Dialog containing a sign-up form — common for contextual registration flows.',
            html: `<div class="modal-scene">
    <button class="open-modal-btn" data-open-modal>Create Account</button>
    <p class="scene-note">Form inside a modal dialog</p>
</div>
<dialog class="factory-modal m3">
    <div class="modal-header">
        <h2>Create your account</h2>
        <button class="modal-close" data-close-modal aria-label="Close">&times;</button>
    </div>
    <div class="modal-body">
        <div class="form-group">
            <label for="m3-name">Full name</label>
            <input type="text" id="m3-name" placeholder="Jane Smith">
        </div>
        <div class="form-group">
            <label for="m3-email">Email address</label>
            <input type="email" id="m3-email" placeholder="jane@example.com">
        </div>
        <div class="form-group">
            <label for="m3-pass">Password</label>
            <input type="password" id="m3-pass" placeholder="At least 8 characters">
        </div>
    </div>
    <div class="modal-footer">
        <button class="btn-modal-ghost" data-close-modal>Cancel</button>
        <button class="btn-modal-primary">Create Account</button>
    </div>
</dialog>`,
            preview: 'flush',
        },
    ],

    breadcrumbs: [
        {
            label: 'Breadcrumb 1 — Slash Separator',
            desc: 'Classic breadcrumb trail with a forward-slash separator. Fully semantic &lt;ol&gt; markup.',
            html: `<nav aria-label="Breadcrumb" class="factory-breadcrumb bc1">
    <ol>
        <li><a href="">Home</a></li>
        <li><a href="">Shop</a></li>
        <li><a href="">Electronics</a></li>
        <li aria-current="page">Wireless Headphones</li>
    </ol>
</nav>`,
            preview: 'padded',
        },
        {
            label: 'Breadcrumb 2 — Chevron with Icon',
            desc: 'Chevron separators with an accent color and optional leading home icon.',
            html: `<nav aria-label="Breadcrumb" class="factory-breadcrumb bc2">
    <ol>
        <li><a href=""><span class="bc-icon">&#8962;</span> Home</a></li>
        <li><a href="">Documentation</a></li>
        <li><a href="">Components</a></li>
        <li aria-current="page">Breadcrumbs</li>
    </ol>
</nav>`,
            preview: 'padded',
        },
        {
            label: 'Breadcrumb 3 — Pill Style',
            desc: 'Breadcrumb enclosed in a pill-shaped container with a subtle background.',
            html: `<nav aria-label="Breadcrumb" class="factory-breadcrumb bc3">
    <ol>
        <li><a href="">Home</a></li>
        <li><a href="">Blog</a></li>
        <li><a href="">Design Systems</a></li>
        <li aria-current="page">Component Libraries</li>
    </ol>
</nav>`,
            preview: 'padded',
        },
    ],

    pagination: [
        {
            label: 'Pagination 1 — Numbered with Ellipsis',
            desc: 'Standard bordered numbered pagination with previous/next and ellipsis for large page counts.',
            html: `<nav aria-label="Pagination" class="factory-pagination p1">
    <a class="page-btn prev" href="" aria-label="Previous">&#8249;</a>
    <a class="page-btn" href="">1</a>
    <a class="page-btn" href="">2</a>
    <a class="page-btn active" href="" aria-current="page">3</a>
    <a class="page-btn" href="">4</a>
    <a class="page-btn" href="">5</a>
    <span class="page-ellipsis">&hellip;</span>
    <a class="page-btn" href="">12</a>
    <a class="page-btn next" href="" aria-label="Next">&#8250;</a>
</nav>`,
            preview: 'padded',
        },
        {
            label: 'Pagination 2 — Prev / Next with Info',
            desc: 'Minimal previous/next buttons with a current page indicator in between.',
            html: `<nav aria-label="Pagination" class="factory-pagination p2">
    <a class="page-prev" href="">
        <span class="arrow">&#8592;</span> Previous
    </a>
    <span class="page-info">Page <strong>4</strong> of 12</span>
    <a class="page-next" href="">
        Next <span class="arrow">&#8594;</span>
    </a>
</nav>`,
            preview: 'padded',
        },
        {
            label: 'Pagination 3 — Compact Borderless',
            desc: 'Lightweight borderless pagination with minimal visual weight for tight layouts.',
            html: `<nav aria-label="Pagination" class="factory-pagination p3">
    <a class="page-btn prev disabled" aria-disabled="true">&#8249;</a>
    <a class="page-btn active" aria-current="page">1</a>
    <a class="page-btn" href="">2</a>
    <a class="page-btn" href="">3</a>
    <span class="page-ellipsis">&hellip;</span>
    <a class="page-btn" href="">18</a>
    <a class="page-btn" href="">19</a>
    <a class="page-btn" href="">20</a>
    <a class="page-btn next" href="">&#8250;</a>
</nav>`,
            preview: 'padded',
        },
    ],

    testimonials: [
        {
            label: 'Testimonial 1 — Centered Hero Quote',
            desc: 'Single large testimonial centered on the page. Great for homepage social proof.',
            html: `<div class="factory-testimonial tst1">
    <span class="t-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
    <blockquote>
        <p class="t-quote">Switching to this component library cut our front-end development time in half. The quality of the patterns is exceptional, and everything just works out of the box.</p>
    </blockquote>
    <div class="t-author">
        <div class="t-avatar">SC</div>
        <div class="t-author-info">
            <p class="t-name">Sarah Chen</p>
            <p class="t-role">VP of Engineering &mdash; Acme Corp</p>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Testimonial 2 — Three-Card Grid',
            desc: 'Three testimonial cards in a grid — ideal for a dedicated social proof section.',
            html: `<div class="testimonials-grid">
    <div class="factory-testimonial tst2">
        <span class="t-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
        <blockquote><p class="t-quote">&ldquo;The best component library I&rsquo;ve worked with. Clean markup, sensible defaults, and easy to customize.&rdquo;</p></blockquote>
        <div class="t-author">
            <div class="t-avatar">JD</div>
            <div><p class="t-name">Jane Doe</p><p class="t-role">Lead Designer &mdash; Studio X</p></div>
        </div>
    </div>
    <div class="factory-testimonial tst2">
        <span class="t-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
        <blockquote><p class="t-quote">&ldquo;We shipped our redesign in record time. The copy-paste approach means no lock-in and full control over our codebase.&rdquo;</p></blockquote>
        <div class="t-author">
            <div class="t-avatar">ML</div>
            <div><p class="t-name">Marcus Lee</p><p class="t-role">CTO &mdash; BuildFast</p></div>
        </div>
    </div>
    <div class="factory-testimonial tst2">
        <span class="t-stars">&#9733;&#9733;&#9733;&#9733;&#9734;</span>
        <blockquote><p class="t-quote">&ldquo;Incredibly well-structured. The CSS is modern and the components feel production-ready from day one.&rdquo;</p></blockquote>
        <div class="t-author">
            <div class="t-avatar">RP</div>
            <div><p class="t-name">Rita Patel</p><p class="t-role">Frontend Engineer &mdash; Orbit</p></div>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Testimonial 3 — Side-by-Side with Avatar',
            desc: 'Left-aligned testimonials with a large avatar. Works well as a 2-column grid.',
            html: `<div class="testimonials-2up">
    <div class="factory-testimonial tst3">
        <div class="t-avatar">AK</div>
        <div class="t-content">
            <span class="t-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            <blockquote><p class="t-quote">&ldquo;Finally a library that respects the cascade. Everything is overridable and pairs perfectly with our existing styles.&rdquo;</p></blockquote>
            <div class="t-author"><p class="t-name">Alex Kim</p><p class="t-role">Senior Developer &mdash; Helion</p></div>
        </div>
    </div>
    <div class="factory-testimonial tst3">
        <div class="t-avatar">NB</div>
        <div class="t-content">
            <span class="t-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            <blockquote><p class="t-quote">&ldquo;We evaluated six solutions and this stood out for its simplicity, accessibility focus, and zero dependencies.&rdquo;</p></blockquote>
            <div class="t-author"><p class="t-name">Nina Brooks</p><p class="t-role">Head of Product &mdash; Vanta</p></div>
        </div>
    </div>
    <div class="factory-testimonial tst3">
        <div class="t-avatar">TR</div>
        <div class="t-content">
            <span class="t-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            <blockquote><p class="t-quote">&ldquo;Our design handoff went from days to hours. Developers could drop components straight into production.&rdquo;</p></blockquote>
            <div class="t-author"><p class="t-name">Tom Rivera</p><p class="t-role">Design Lead &mdash; Novo</p></div>
        </div>
    </div>
    <div class="factory-testimonial tst3">
        <div class="t-avatar">YM</div>
        <div class="t-content">
            <span class="t-stars">&#9733;&#9733;&#9733;&#9733;&#9734;</span>
            <blockquote><p class="t-quote">&ldquo;The table and form components alone saved us at least two sprints of work on our admin dashboard.&rdquo;</p></blockquote>
            <div class="t-author"><p class="t-name">Yuki Mori</p><p class="t-role">Full-Stack Dev &mdash; Kira Labs</p></div>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
    ],

    tables: [
        {
            label: 'Table 1 — Clean Basic',
            desc: 'Simple readable table with subtle header, row hover, and clean dividers.',
            html: `<div class="table-wrap">
    <table class="factory-table t1">
        <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Sarah Chen</td>
                <td>sarah@example.com</td>
                <td>Designer</td>
                <td>Jan 12, 2024</td>
            </tr>
            <tr>
                <td>Marcus Lee</td>
                <td>marcus@example.com</td>
                <td>Developer</td>
                <td>Feb 3, 2024</td>
            </tr>
            <tr>
                <td>Rita Patel</td>
                <td>rita@example.com</td>
                <td>Product Manager</td>
                <td>Feb 19, 2024</td>
            </tr>
            <tr>
                <td>Alex Kim</td>
                <td>alex@example.com</td>
                <td>Developer</td>
                <td>Mar 1, 2024</td>
            </tr>
            <tr>
                <td>Nina Brooks</td>
                <td>nina@example.com</td>
                <td>Designer</td>
                <td>Mar 8, 2024</td>
            </tr>
        </tbody>
    </table>
</div>`,
            preview: 'flush',
        },
        {
            label: 'Table 2 — Striped with Sort Headers',
            desc: 'Zebra-striped rows with clickable sort indicator columns.',
            html: `<div class="table-wrap">
    <table class="factory-table t2">
        <thead>
            <tr>
                <th class="sort-asc">Product <span class="sort-icon">&#9650;</span></th>
                <th>Category <span class="sort-icon">&#8597;</span></th>
                <th>Price <span class="sort-icon">&#8597;</span></th>
                <th>Stock <span class="sort-icon">&#8597;</span></th>
                <th>Sales <span class="sort-icon">&#8597;</span></th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Wireless Headphones</td><td>Audio</td><td>$89.99</td><td>142</td><td>2,841</td>
            </tr>
            <tr>
                <td>Mechanical Keyboard</td><td>Peripherals</td><td>$149.00</td><td>68</td><td>1,204</td>
            </tr>
            <tr>
                <td>USB-C Hub 7-in-1</td><td>Accessories</td><td>$49.99</td><td>310</td><td>4,092</td>
            </tr>
            <tr>
                <td>Ergonomic Mouse</td><td>Peripherals</td><td>$69.00</td><td>95</td><td>987</td>
            </tr>
            <tr>
                <td>4K Webcam</td><td>Video</td><td>$119.99</td><td>44</td><td>631</td>
            </tr>
        </tbody>
    </table>
</div>`,
            preview: 'flush',
        },
        {
            label: 'Table 3 — Status Chips &amp; Row Actions',
            desc: 'Rich data table with user avatars, semantic status chips, and contextual row actions.',
            html: `<div class="table-wrap">
    <table class="factory-table t3">
        <thead>
            <tr>
                <th>Customer</th>
                <th>Plan</th>
                <th>Status</th>
                <th>MRR</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>
                    <div class="cell-user">
                        <div class="cell-avatar">JD</div>
                        <div><div class="cell-name">Jane Doe</div><div class="cell-email">jane@example.com</div></div>
                    </div>
                </td>
                <td>Pro</td>
                <td><span class="status-chip active">Active</span></td>
                <td>$49</td>
                <td><div class="row-actions"><button class="row-btn">View</button><button class="row-btn">Edit</button></div></td>
            </tr>
            <tr>
                <td>
                    <div class="cell-user">
                        <div class="cell-avatar" style="background:#0891b2">ML</div>
                        <div><div class="cell-name">Marcus Lee</div><div class="cell-email">marcus@example.com</div></div>
                    </div>
                </td>
                <td>Enterprise</td>
                <td><span class="status-chip active">Active</span></td>
                <td>$299</td>
                <td><div class="row-actions"><button class="row-btn">View</button><button class="row-btn">Edit</button></div></td>
            </tr>
            <tr>
                <td>
                    <div class="cell-user">
                        <div class="cell-avatar" style="background:#059669">RP</div>
                        <div><div class="cell-name">Rita Patel</div><div class="cell-email">rita@example.com</div></div>
                    </div>
                </td>
                <td>Free</td>
                <td><span class="status-chip pending">Pending</span></td>
                <td>$0</td>
                <td><div class="row-actions"><button class="row-btn">View</button><button class="row-btn danger">Suspend</button></div></td>
            </tr>
            <tr>
                <td>
                    <div class="cell-user">
                        <div class="cell-avatar" style="background:#d97706">AK</div>
                        <div><div class="cell-name">Alex Kim</div><div class="cell-email">alex@example.com</div></div>
                    </div>
                </td>
                <td>Pro</td>
                <td><span class="status-chip danger">Overdue</span></td>
                <td>$49</td>
                <td><div class="row-actions"><button class="row-btn">View</button><button class="row-btn danger">Suspend</button></div></td>
            </tr>
        </tbody>
    </table>
</div>`,
            preview: 'flush',
        },
    ],

    accordions: [
        {
            label: 'Accordion 1 — Basic (Multiple Open)',
            desc: 'Standard details/summary accordion. Multiple panels can be open simultaneously.',
            html: `<div class="factory-accordion a1">
    <details>
        <summary>What is Component Factory?</summary>
        <div class="accordion-body">
            <p>Component Factory is a curated collection of ready-to-copy HTML and CSS UI patterns for websites and web apps.</p>
        </div>
    </details>
    <details open>
        <summary>How do I copy a component?</summary>
        <div class="accordion-body">
            <p>Click the "Copy HTML" button on any component card. The full HTML is copied to your clipboard, ready to paste into your project.</p>
        </div>
    </details>
    <details>
        <summary>Are these components framework-agnostic?</summary>
        <div class="accordion-body">
            <p>Yes. All components are plain HTML and CSS with no JavaScript framework dependencies. Drop them into any project.</p>
        </div>
    </details>
    <details>
        <summary>Can I customize the styles?</summary>
        <div class="accordion-body">
            <p>Absolutely. Everything uses simple class names and standard CSS. Adjust colors, spacing, and typography to match your design system.</p>
        </div>
    </details>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Accordion 2 — Exclusive (name attribute)',
            desc: 'Uses the HTML name attribute on &lt;details&gt; — only one panel can be open at a time, like radio buttons. No JS required.',
            html: `<div class="factory-accordion a2">
    <details name="plans">
        <summary>Free Plan — $0/month</summary>
        <div class="accordion-body">
            <p>Up to 3 projects, 1GB storage, community support, and access to all core components. Perfect for personal projects and exploration.</p>
        </div>
    </details>
    <details name="plans" open>
        <summary>Pro Plan — $12/month</summary>
        <div class="accordion-body">
            <p>Unlimited projects, 50GB storage, priority email support, advanced components, and team collaboration features for up to 5 members.</p>
        </div>
    </details>
    <details name="plans">
        <summary>Enterprise — Custom pricing</summary>
        <div class="accordion-body">
            <p>Unlimited everything, dedicated account manager, SLA guarantee, SSO, audit logs, and custom contract options. Contact us for a quote.</p>
        </div>
    </details>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Accordion 3 — Exclusive, Card Style',
            desc: 'Exclusive accordion with a bold dark-header treatment when a panel is active.',
            html: `<div class="factory-accordion a3">
    <details name="faq-card">
        <summary>How does billing work?</summary>
        <div class="accordion-body">
            <p>You are billed monthly or annually depending on your chosen plan. Invoices are sent to your registered email address at the start of each billing period.</p>
        </div>
    </details>
    <details name="faq-card" open>
        <summary>Can I change my plan at any time?</summary>
        <div class="accordion-body">
            <p>Yes. You can upgrade or downgrade your plan at any time from your account settings. Changes take effect immediately, and billing is prorated.</p>
        </div>
    </details>
    <details name="faq-card">
        <summary>Is there a free trial?</summary>
        <div class="accordion-body">
            <p>All paid plans include a 14-day free trial with no credit card required. You will only be charged after the trial ends if you choose to continue.</p>
        </div>
    </details>
    <details name="faq-card">
        <summary>What payment methods do you accept?</summary>
        <div class="accordion-body">
            <p>We accept all major credit and debit cards (Visa, Mastercard, Amex), as well as PayPal and bank transfer for annual enterprise plans.</p>
        </div>
    </details>
</div>`,
            preview: 'padded',
        },
    ],

    forms: [
        {
            label: 'Form 1 — Login',
            desc: 'Standard sign-in form with email, password, remember me, and a social login divider.',
            html: `<div class="factory-form form-login">
    <p class="form-title">Welcome back</p>
    <p class="form-subtitle">Sign in to your account to continue.</p>
    <div class="form-group">
        <label for="login-email">Email address</label>
        <input type="email" id="login-email" placeholder="you@example.com">
    </div>
    <div class="form-group">
        <label for="login-password">Password</label>
        <input type="password" id="login-password" placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;">
    </div>
    <div class="form-inline-row">
        <label class="checkbox-label">
            <input type="checkbox"> Remember me
        </label>
        <a href="" class="form-link">Forgot password?</a>
    </div>
    <button type="submit" class="btn-primary">Sign In</button>
    <div class="divider">or continue with</div>
    <button type="button" class="btn-secondary">&#71; &nbsp; Sign in with Google</button>
    <p class="form-footer-text">Don&rsquo;t have an account? <a href="">Sign up free</a></p>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Form 2 — Search Box',
            desc: 'Search input with an icon, submit button, and filter chip row.',
            html: `<div class="factory-form form-search">
    <div class="search-bar">
        <span class="search-icon">&#128269;</span>
        <input type="search" placeholder="Search components, patterns&hellip;">
        <button class="search-submit">Search</button>
    </div>
    <div class="search-filters">
        <span class="filter-label">Filter:</span>
        <button class="filter-btn active">All</button>
        <button class="filter-btn">Headers</button>
        <button class="filter-btn">Footers</button>
        <button class="filter-btn">Forms</button>
        <button class="filter-btn">Components</button>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Form 3 — Contact Form',
            desc: 'Full contact form with name, email, subject dropdown, message textarea, and submit.',
            html: `<div class="factory-form form-contact">
    <p class="form-title">Get in touch</p>
    <p class="form-subtitle">We&rsquo;ll get back to you within one business day.</p>
    <div class="form-row-2">
        <div class="form-group">
            <label for="contact-first">First name</label>
            <input type="text" id="contact-first" placeholder="Jane">
        </div>
        <div class="form-group">
            <label for="contact-last">Last name</label>
            <input type="text" id="contact-last" placeholder="Smith">
        </div>
    </div>
    <div class="form-group">
        <label for="contact-email">Email address</label>
        <input type="email" id="contact-email" placeholder="jane@example.com">
    </div>
    <div class="form-group">
        <label for="contact-subject">Subject</label>
        <select id="contact-subject">
            <option value="" disabled selected>Select a topic&hellip;</option>
            <option>General Inquiry</option>
            <option>Technical Support</option>
            <option>Sales &amp; Pricing</option>
            <option>Partnership</option>
            <option>Other</option>
        </select>
    </div>
    <div class="form-group">
        <label for="contact-message">Message</label>
        <textarea id="contact-message" rows="4" placeholder="Tell us how we can help&hellip;"></textarea>
    </div>
    <button type="submit" class="btn-primary">Send Message</button>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Form 4 — Newsletter Signup',
            desc: 'Full-bleed gradient signup block with email input and subscribe button.',
            html: `<div class="factory-form form-newsletter">
    <span class="newsletter-icon">&#128140;</span>
    <p class="form-title">Stay in the loop</p>
    <p class="form-subtitle">Get the latest components, patterns, and front-end tips delivered to your inbox. No spam, ever.</p>
    <div class="newsletter-inputs">
        <input type="email" placeholder="Enter your email address">
        <button type="submit">Subscribe</button>
    </div>
    <p class="newsletter-note">Join 4,200+ developers. Unsubscribe any time.</p>
</div>`,
            preview: 'flush',
        },
    ],

    tabs: [
        {
            label: 'Tabs 1 — Underline Style',
            desc: 'Classic underline tab nav, the standard for most content pages.',
            html: `<div class="factory-tabs tab1">
    <nav class="tabs-nav">
        <button class="tab active">Overview</button>
        <button class="tab">Features</button>
        <button class="tab">Pricing</button>
        <button class="tab">FAQ</button>
    </nav>
    <div class="tab-panel">
        <p>This is the <strong>Overview</strong> panel. Click a tab above to switch.</p>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Tabs 2 — Pill Style',
            desc: 'Rounded pill tabs on a tinted background, great for dashboards.',
            html: `<div class="factory-tabs tab2">
    <nav class="tabs-nav">
        <button class="tab active">Dashboard</button>
        <button class="tab">Analytics</button>
        <button class="tab">Reports</button>
        <button class="tab">Settings</button>
    </nav>
    <div class="tab-panel">
        <p>This is the <strong>Dashboard</strong> panel. Click a tab above to switch.</p>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Tabs 3 — Box Style',
            desc: 'Box-style tabs that appear connected to the bordered content panel.',
            html: `<div class="factory-tabs tab3">
    <nav class="tabs-nav">
        <button class="tab active">Profile</button>
        <button class="tab">Security</button>
        <button class="tab">Notifications</button>
        <button class="tab">Billing</button>
    </nav>
    <div class="tab-panel">
        <p>This is the <strong>Profile</strong> panel. Click a tab above to switch.</p>
    </div>
</div>`,
            preview: 'padded',
        },
    ],

    heroes: [
        {
            label: 'Hero 1 — Centered',
            desc: 'Centered headline, subtext, and dual CTA with star rating social proof.',
            html: `<section class="factory-hero h1">
    <span class="hero-eyebrow">New in 2025</span>
    <h1>Build faster with<br>beautiful components</h1>
    <p class="hero-sub">A curated library of copy-paste UI patterns. No frameworks, no dependencies — just clean, modern HTML and CSS.</p>
    <div class="hero-cta">
        <a href="" class="btn-primary">Get started free &rarr;</a>
        <a href="" class="btn-secondary">View components</a>
    </div>
    <div class="hero-social-proof">
        <div class="avatar-stack">
            <div class="avatar-sm">JD</div>
            <div class="avatar-sm">AR</div>
            <div class="avatar-sm">MK</div>
            <div class="avatar-sm">+</div>
        </div>
        <span><strong>4,200+</strong> developers already using it</span>
    </div>
</section>`,
            preview: 'flush',
        },
        {
            label: 'Hero 2 — Split (Copy + Visual)',
            desc: 'Two-column hero: headline and CTA left, decorative visual panel right.',
            html: `<section class="factory-hero h2">
    <div class="hero-copy">
        <span class="hero-eyebrow">Introducing v2.0</span>
        <h1>Ship your product<br>in record time</h1>
        <p class="hero-sub">Everything you need to build polished interfaces — headers, cards, modals, tables, and more.</p>
        <div class="hero-cta">
            <a href="" class="btn-primary">Start building</a>
            <a href="" class="btn-secondary">See the docs</a>
        </div>
    </div>
    <div class="hero-visual">&#127775;</div>
</section>`,
            preview: 'flush',
        },
        {
            label: 'Hero 3 — Dark Gradient',
            desc: 'Full-bleed dark hero with radial glow, light text, and ghost secondary button.',
            html: `<section class="factory-hero h3">
    <span class="hero-eyebrow">Open source &bull; Free forever</span>
    <h1>The component library<br>you actually want to use</h1>
    <p class="hero-sub">Handcrafted, copy-paste ready UI components. No class name memorization, no config files.</p>
    <div class="hero-cta">
        <a href="" class="btn-primary">Browse components</a>
        <a href="" class="btn-secondary">Star on GitHub &#9733;</a>
    </div>
    <div class="hero-social-proof">
        <div class="avatar-stack">
            <div class="avatar-sm">TK</div>
            <div class="avatar-sm">LS</div>
            <div class="avatar-sm">RJ</div>
        </div>
        <span>Loved by <strong>4,200+</strong> developers worldwide</span>
    </div>
</section>`,
            preview: 'flush',
        },
    ],

    dividers: [
        {
            label: 'Divider 1 — Text + Lines',
            desc: 'Label centered between two horizontal rules. Accent variant included.',
            html: `<div style="display:flex;flex-direction:column;gap:24px;padding:8px 0;">
    <div class="factory-divider d1">
        <div class="divider-line"></div>
        <span class="divider-label">Section Title</span>
        <div class="divider-line"></div>
    </div>
    <div class="factory-divider d1 accent">
        <div class="divider-line"></div>
        <span class="divider-label">New Features</span>
        <div class="divider-line"></div>
    </div>
    <div class="factory-divider d1">
        <div class="divider-line"></div>
        <span class="divider-label">Or continue with</span>
        <div class="divider-line"></div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Divider 2 — Ornamental',
            desc: 'Decorative centered ornament over a horizontal rule. Accent variant included.',
            html: `<div style="display:flex;flex-direction:column;gap:24px;padding:8px 0;">
    <div class="factory-divider d2">
        <div class="divider-ornament">
            <div class="divider-dot"></div>
            &#10022;
            <div class="divider-dot"></div>
        </div>
    </div>
    <div class="factory-divider d2 accent">
        <div class="divider-ornament">
            <div class="divider-dot"></div>
            &#9830;
            <div class="divider-dot"></div>
        </div>
    </div>
    <div class="factory-divider d2">
        <div class="divider-ornament">
            <div class="divider-dot"></div>
            &bull; &bull; &bull;
            <div class="divider-dot"></div>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Divider 3 — SVG Wave',
            desc: 'Smooth SVG wave separators for transitioning between page sections.',
            html: `<div style="display:flex;flex-direction:column;gap:0;">
    <div style="background:#f5f3ff;padding:20px 24px;text-align:center;font-size:0.825rem;color:#7c3aed;font-weight:600;">Section above (light purple)</div>
    <div class="divider-wave-wrap">
        <svg viewBox="0 0 1200 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,30 C200,60 400,0 600,30 C800,60 1000,0 1200,30 L1200,60 L0,60 Z" fill="#ffffff"/>
        </svg>
    </div>
    <div style="background:#ffffff;padding:20px 24px;text-align:center;font-size:0.825rem;color:#6b7280;">Section below (white)</div>
    <div class="divider-wave-wrap" style="transform:scaleY(-1);background:white;">
        <svg viewBox="0 0 1200 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,20 C300,60 600,0 900,40 C1050,60 1150,20 1200,30 L1200,60 L0,60 Z" fill="#f9fafb"/>
        </svg>
    </div>
    <div style="background:#f9fafb;padding:20px 24px;text-align:center;font-size:0.825rem;color:#6b7280;">Section below (gray)</div>
</div>`,
            preview: 'flush',
        },
    ],

    features: [
        {
            label: 'Feature Grid 1 — 3-Column Icon Grid',
            desc: 'Bordered grid of feature items, each with an icon in a pill container, title, and description.',
            html: `<div class="factory-features fg1">
    <div class="feat-item">
        <div class="feat-icon-wrap"><span class="feat-icon">&#9889;</span></div>
        <p class="feat-title">Lightning Fast</p>
        <p class="feat-desc">Optimized for performance. Every component loads instantly with zero layout shift.</p>
    </div>
    <div class="feat-item">
        <div class="feat-icon-wrap"><span class="feat-icon">&#127912;</span></div>
        <p class="feat-title">Fully Customizable</p>
        <p class="feat-desc">Override any style with CSS variables or your own classes. No specificity wars.</p>
    </div>
    <div class="feat-item">
        <div class="feat-icon-wrap"><span class="feat-icon">&#9875;</span></div>
        <p class="feat-title">Accessible by Default</p>
        <p class="feat-desc">Semantic HTML, ARIA attributes, and keyboard navigation built in from the start.</p>
    </div>
    <div class="feat-item">
        <div class="feat-icon-wrap"><span class="feat-icon">&#128640;</span></div>
        <p class="feat-title">No Build Step</p>
        <p class="feat-desc">Copy, paste, ship. Works with any stack — React, Vue, plain HTML, whatever you use.</p>
    </div>
    <div class="feat-item">
        <div class="feat-icon-wrap"><span class="feat-icon">&#128274;</span></div>
        <p class="feat-title">Secure Patterns</p>
        <p class="feat-desc">No third-party scripts. Every component is standalone, auditable, and dependency-free.</p>
    </div>
    <div class="feat-item">
        <div class="feat-icon-wrap"><span class="feat-icon">&#127968;</span></div>
        <p class="feat-title">Open Source</p>
        <p class="feat-desc">Free forever, MIT licensed. Use in personal or commercial projects without restriction.</p>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Feature Grid 2 — Side Icon List (2-col)',
            desc: 'Two-column feature list with icon in a colored square and text beside it.',
            html: `<div class="factory-features fg2">
    <div class="feat-item">
        <div class="feat-icon-wrap"><span class="feat-icon">&#9889;</span></div>
        <div class="feat-content">
            <p class="feat-title">Blazing performance</p>
            <p class="feat-desc">Every component is optimized for speed with minimal CSS and zero JavaScript dependencies.</p>
        </div>
    </div>
    <div class="feat-item">
        <div class="feat-icon-wrap"><span class="feat-icon">&#127775;</span></div>
        <div class="feat-content">
            <p class="feat-title">Pixel-perfect design</p>
            <p class="feat-desc">Carefully crafted spacing, typography, and color to look great out of the box.</p>
        </div>
    </div>
    <div class="feat-item">
        <div class="feat-icon-wrap"><span class="feat-icon">&#128101;</span></div>
        <div class="feat-content">
            <p class="feat-title">Team-ready</p>
            <p class="feat-desc">Consistent patterns your whole team can share, without needing a design handoff.</p>
        </div>
    </div>
    <div class="feat-item">
        <div class="feat-icon-wrap"><span class="feat-icon">&#128196;</span></div>
        <div class="feat-content">
            <p class="feat-title">Great documentation</p>
            <p class="feat-desc">Every pattern is documented with usage notes, variants, and accessibility guidance.</p>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Feature Grid 3 — Alternating Rows',
            desc: 'Feature rows that flip layout direction, pairing a large visual with copy text.',
            html: `<div class="factory-features fg3">
    <div class="feat-item">
        <div class="feat-visual">&#9889;</div>
        <div class="feat-content">
            <p class="feat-title">Instant setup</p>
            <p class="feat-desc">Drop in any component with a single paste. No installation, no config, no headaches. Just clean HTML and CSS that works everywhere.</p>
        </div>
    </div>
    <div class="feat-item">
        <div class="feat-visual">&#127775;</div>
        <div class="feat-content">
            <p class="feat-title">Designed with care</p>
            <p class="feat-desc">Every detail — spacing, font weight, border radius, color — is deliberate. Your interfaces will look polished from day one.</p>
        </div>
    </div>
    <div class="feat-item">
        <div class="feat-visual">&#128101;</div>
        <div class="feat-content">
            <p class="feat-title">Built for teams</p>
            <p class="feat-desc">Share a consistent component vocabulary across design and engineering. Less time debating, more time shipping.</p>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
    ],

    toggles: [
        {
            label: 'Toggle 1 — Standard Pill',
            desc: 'CSS-only pill toggle switches using hidden checkboxes. Pre-checked states shown.',
            html: `<div class="factory-toggles">
    <label class="toggle-wrap t1">
        <input type="checkbox" checked>
        <div class="toggle-track"></div>
        <span class="toggle-label">Email notifications</span>
    </label>
    <label class="toggle-wrap t1">
        <input type="checkbox">
        <div class="toggle-track"></div>
        <span class="toggle-label">Push notifications</span>
    </label>
    <label class="toggle-wrap t1">
        <input type="checkbox" checked>
        <div class="toggle-track"></div>
        <span class="toggle-label">Weekly digest</span>
    </label>
    <label class="toggle-wrap t1">
        <input type="checkbox">
        <div class="toggle-track"></div>
        <span class="toggle-label">Marketing emails</span>
    </label>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Toggle 2 — With Icon Indicators',
            desc: 'Larger toggle with ✓ / ✕ icons inside the track for clear on/off state.',
            html: `<div class="factory-toggles">
    <label class="toggle-wrap t2">
        <input type="checkbox" checked>
        <div class="toggle-track"></div>
        <div>
            <div class="toggle-label">Dark mode</div>
        </div>
    </label>
    <label class="toggle-wrap t2">
        <input type="checkbox">
        <div class="toggle-track"></div>
        <div>
            <div class="toggle-label">Compact view</div>
        </div>
    </label>
    <label class="toggle-wrap t2">
        <input type="checkbox" checked>
        <div class="toggle-track"></div>
        <div>
            <div class="toggle-label">Auto-save</div>
        </div>
    </label>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Toggle 3 — Settings Row Layout',
            desc: 'Toggle rows with label and sublabel on the left, toggle control on the right.',
            html: `<div style="font-family:-apple-system,sans-serif;max-width:400px;">
    <div class="toggle-row">
        <div class="toggle-row-label">
            <span class="toggle-label" style="font-size:0.875rem;font-weight:600;color:#111827;">Email notifications</span>
            <span class="toggle-sublabel" style="font-size:0.78rem;color:#9ca3af;">Get notified when someone replies.</span>
        </div>
        <label class="toggle-wrap t3" style="gap:0;">
            <input type="checkbox" checked>
            <div class="toggle-track">
                <span class="track-on">ON</span>
                <span class="track-off">OFF</span>
            </div>
        </label>
    </div>
    <div class="toggle-row">
        <div class="toggle-row-label">
            <span class="toggle-label" style="font-size:0.875rem;font-weight:600;color:#111827;">Two-factor auth</span>
            <span class="toggle-sublabel" style="font-size:0.78rem;color:#9ca3af;">Add an extra layer of security.</span>
        </div>
        <label class="toggle-wrap t3" style="gap:0;">
            <input type="checkbox">
            <div class="toggle-track">
                <span class="track-on">ON</span>
                <span class="track-off">OFF</span>
            </div>
        </label>
    </div>
    <div class="toggle-row">
        <div class="toggle-row-label">
            <span class="toggle-label" style="font-size:0.875rem;font-weight:600;color:#111827;">Public profile</span>
            <span class="toggle-sublabel" style="font-size:0.78rem;color:#9ca3af;">Make your profile visible to others.</span>
        </div>
        <label class="toggle-wrap t3" style="gap:0;">
            <input type="checkbox" checked>
            <div class="toggle-track">
                <span class="track-on">ON</span>
                <span class="track-off">OFF</span>
            </div>
        </label>
    </div>
</div>`,
            preview: 'padded',
        },
    ],

    inputgroups: [
        {
            label: 'Input Group 1 — Text Addons',
            desc: 'Inputs with prefix and suffix text addons, and a button-suffix for submitting.',
            html: `<div class="factory-inputgroups">
    <div class="ig-field">
        <label>Website URL</label>
        <div class="ig-group">
            <span class="ig-addon">https://</span>
            <input type="text" placeholder="yoursite.com">
        </div>
    </div>
    <div class="ig-field">
        <label>Username</label>
        <div class="ig-group">
            <input type="text" placeholder="username">
            <span class="ig-addon-right">.company.com</span>
        </div>
        <span class="ig-hint">Only letters, numbers, and underscores.</span>
    </div>
    <div class="ig-field">
        <label>Amount</label>
        <div class="ig-group">
            <span class="ig-addon">$</span>
            <input type="number" placeholder="0.00">
            <span class="ig-addon-right">USD</span>
        </div>
    </div>
    <div class="ig-field">
        <label>Newsletter</label>
        <div class="ig-group">
            <input type="email" placeholder="you@example.com">
            <button class="ig-addon-btn">Subscribe</button>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Input Group 2 — Icon Inserts',
            desc: 'Inputs with icons positioned inside on the left or right.',
            html: `<div class="factory-inputgroups">
    <div class="ig-field">
        <label>Search</label>
        <div class="ig-icon-wrap">
            <span class="ig-icon left">&#128269;</span>
            <input type="text" class="has-icon-left" placeholder="Search components&hellip;">
        </div>
    </div>
    <div class="ig-field">
        <label>Email address</label>
        <div class="ig-icon-wrap">
            <span class="ig-icon left">&#9993;</span>
            <input type="email" class="has-icon-left" placeholder="you@example.com">
        </div>
    </div>
    <div class="ig-field">
        <label>Password</label>
        <div class="ig-icon-wrap">
            <span class="ig-icon left">&#128274;</span>
            <input type="password" class="has-icon-left has-icon-right" placeholder="Enter password">
            <span class="ig-icon right" style="cursor:pointer;">&#128065;</span>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Input Group 3 — Floating Labels',
            desc: 'Labels that float above the field on focus or when filled. CSS-only, no JS.',
            html: `<div class="factory-inputgroups">
    <div class="ig-field">
        <div class="ig-float">
            <input type="text" placeholder=" ">
            <label>Full name</label>
        </div>
    </div>
    <div class="ig-field">
        <div class="ig-float">
            <input type="email" placeholder=" ">
            <label>Email address</label>
        </div>
    </div>
    <div class="ig-field">
        <div class="ig-float">
            <input type="text" placeholder=" " value="john_doe">
            <label>Username</label>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
    ],

    progress: [
        {
            label: 'Progress 1 — Labeled Bars',
            desc: 'Skill-level style progress bars with label and percentage. Color variants included.',
            html: `<div class="factory-progress">
    <div class="pb-item">
        <div class="pb-header">
            <span class="pb-label">Storage used</span>
            <span class="pb-value">72%</span>
        </div>
        <div class="pb-track">
            <div class="pb-fill" style="width:72%"></div>
        </div>
    </div>
    <div class="pb-item">
        <div class="pb-header">
            <span class="pb-label">Project complete</span>
            <span class="pb-value">48%</span>
        </div>
        <div class="pb-track">
            <div class="pb-fill info" style="width:48%"></div>
        </div>
    </div>
    <div class="pb-item">
        <div class="pb-header">
            <span class="pb-label">Budget remaining</span>
            <span class="pb-value">18%</span>
        </div>
        <div class="pb-track">
            <div class="pb-fill danger" style="width:18%"></div>
        </div>
    </div>
    <div class="pb-item">
        <div class="pb-header">
            <span class="pb-label">Goals achieved</span>
            <span class="pb-value">91%</span>
        </div>
        <div class="pb-track">
            <div class="pb-fill success" style="width:91%"></div>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Progress 2 — Step Indicator',
            desc: 'Milestone stepper showing done, active, and pending steps connected by a progress line.',
            html: `<div class="factory-progress">
    <div class="pb-steps">
        <div class="pb-step done">
            <div class="pb-step-dot">&#10003;</div>
            <span class="pb-step-label">Account</span>
        </div>
        <div class="pb-step done">
            <div class="pb-step-dot">&#10003;</div>
            <span class="pb-step-label">Plan</span>
        </div>
        <div class="pb-step active">
            <div class="pb-step-dot">3</div>
            <span class="pb-step-label">Payment</span>
        </div>
        <div class="pb-step">
            <div class="pb-step-dot">4</div>
            <span class="pb-step-label">Confirm</span>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Progress 3 — Indeterminate (Animated)',
            desc: 'CSS-only indeterminate progress bars for when duration is unknown.',
            html: `<div class="factory-progress">
    <div class="pb-item">
        <div class="pb-header">
            <span class="pb-label">Uploading files&hellip;</span>
        </div>
        <div class="pb-indeterminate"></div>
    </div>
    <div class="pb-item">
        <div class="pb-header">
            <span class="pb-label">Processing&hellip;</span>
        </div>
        <div class="pb-indeterminate" style="height:10px;border-radius:999px;"></div>
    </div>
    <div class="pb-item">
        <div class="pb-header">
            <span class="pb-label">Loading data&hellip;</span>
        </div>
        <div class="pb-indeterminate" style="height:4px;border-radius:999px;"></div>
    </div>
</div>`,
            preview: 'padded',
        },
    ],

    skeletons: [
        {
            label: 'Skeleton 1 — Text / Paragraph',
            desc: 'Shimmer loading placeholders for text content with avatar row.',
            html: `<div class="factory-skeletons">
    <div class="sk-avatar-row">
        <div class="skeleton sk-avatar"></div>
        <div class="sk-avatar-lines">
            <div class="skeleton sk-line w-60"></div>
            <div class="skeleton sk-line w-40"></div>
        </div>
    </div>
    <div class="sk-text">
        <div class="skeleton sk-line title w-80"></div>
        <div class="skeleton sk-line w-100"></div>
        <div class="skeleton sk-line w-100"></div>
        <div class="skeleton sk-line w-60"></div>
    </div>
    <div class="sk-text">
        <div class="skeleton sk-line w-100"></div>
        <div class="skeleton sk-line w-80"></div>
        <div class="skeleton sk-line w-40"></div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Skeleton 2 — Card Grid',
            desc: 'Three-column card loading skeletons with image and body lines.',
            html: `<div class="factory-skeletons">
    <div class="sk-cards-row">
        <div class="sk-card">
            <div class="skeleton sk-card-img"></div>
            <div class="sk-card-body">
                <div class="skeleton sk-line w-40"></div>
                <div class="skeleton sk-line title w-80"></div>
                <div class="skeleton sk-line w-100"></div>
                <div class="skeleton sk-line w-60"></div>
            </div>
        </div>
        <div class="sk-card">
            <div class="skeleton sk-card-img"></div>
            <div class="sk-card-body">
                <div class="skeleton sk-line w-40"></div>
                <div class="skeleton sk-line title w-60"></div>
                <div class="skeleton sk-line w-100"></div>
                <div class="skeleton sk-line w-80"></div>
            </div>
        </div>
        <div class="sk-card">
            <div class="skeleton sk-card-img"></div>
            <div class="sk-card-body">
                <div class="skeleton sk-line w-40"></div>
                <div class="skeleton sk-line title w-80"></div>
                <div class="skeleton sk-line w-100"></div>
                <div class="skeleton sk-line w-40"></div>
            </div>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Skeleton 3 — Table',
            desc: 'Table loading skeleton with header row, avatar cells, and status pill placeholders.',
            html: `<div class="factory-skeletons">
    <div class="sk-table">
        <div class="sk-table-header">
            <div class="skeleton sk-line w-60"></div>
            <div class="skeleton sk-line w-60"></div>
            <div class="skeleton sk-line w-40"></div>
            <div class="skeleton sk-line w-40"></div>
        </div>
        <div class="sk-table-row">
            <div class="sk-user-cell">
                <div class="skeleton sk-avatar-sm"></div>
                <div class="sk-cell-lines">
                    <div class="skeleton sk-line w-60" style="height:11px;"></div>
                    <div class="skeleton sk-line w-80" style="height:9px;"></div>
                </div>
            </div>
            <div class="skeleton sk-line w-60" style="height:11px;"></div>
            <div class="skeleton sk-pill"></div>
            <div class="skeleton sk-line w-60" style="height:11px;"></div>
        </div>
        <div class="sk-table-row">
            <div class="sk-user-cell">
                <div class="skeleton sk-avatar-sm"></div>
                <div class="sk-cell-lines">
                    <div class="skeleton sk-line w-80" style="height:11px;"></div>
                    <div class="skeleton sk-line w-60" style="height:9px;"></div>
                </div>
            </div>
            <div class="skeleton sk-line w-40" style="height:11px;"></div>
            <div class="skeleton sk-pill"></div>
            <div class="skeleton sk-line w-60" style="height:11px;"></div>
        </div>
        <div class="sk-table-row">
            <div class="sk-user-cell">
                <div class="skeleton sk-avatar-sm"></div>
                <div class="sk-cell-lines">
                    <div class="skeleton sk-line w-60" style="height:11px;"></div>
                    <div class="skeleton sk-line w-40" style="height:9px;"></div>
                </div>
            </div>
            <div class="skeleton sk-line w-80" style="height:11px;"></div>
            <div class="skeleton sk-pill"></div>
            <div class="skeleton sk-line w-40" style="height:11px;"></div>
        </div>
    </div>
</div>`,
            preview: 'padded',
        },
    ],

    cta: [
        {
            label: 'CTA 1 — Centered Light',
            desc: 'Centered call-to-action with eyebrow, headline, subtext, dual buttons, and a fine-print note.',
            html: `<section class="factory-cta cta1">
    <span class="cta-eyebrow">Start today</span>
    <h2>Ready to ship something great?</h2>
    <p class="cta-sub">Join thousands of developers building with Component Factory. Free to start, no credit card required.</p>
    <div class="cta-actions">
        <a href="" class="cta-btn-primary">Get started free &rarr;</a>
        <a href="" class="cta-btn-secondary">See pricing</a>
    </div>
    <p class="cta-note">No credit card required &bull; Free plan available &bull; Cancel anytime</p>
</section>`,
            preview: 'padded',
        },
        {
            label: 'CTA 2 — Horizontal Banner',
            desc: 'Side-by-side CTA: copy on the left, action buttons on the right.',
            html: `<section class="factory-cta cta2">
    <div class="cta-copy">
        <h2>Start building today</h2>
        <p>Everything you need to ship polished interfaces faster. No setup, no dependencies.</p>
    </div>
    <div class="cta-actions">
        <a href="" class="cta-btn-primary">Get started</a>
        <a href="" class="cta-btn-secondary">Learn more</a>
    </div>
</section>`,
            preview: 'padded',
        },
        {
            label: 'CTA 3 — Dark Gradient',
            desc: 'Full-bleed dark purple CTA section with radial glow and inverted button styles.',
            html: `<section class="factory-cta cta3">
    <h2>Build beautiful interfaces, faster</h2>
    <p class="cta-sub">Component Factory gives you a head start with polished, copy-paste UI patterns. No frameworks required.</p>
    <div class="cta-actions">
        <a href="" class="cta-btn-primary">Browse components</a>
        <a href="" class="cta-btn-secondary">View on GitHub</a>
    </div>
    <p class="cta-note">Open source &bull; MIT licensed &bull; Free forever</p>
</section>`,
            preview: 'padded',
        },
    ],

    faqs: [
        {
            label: 'FAQ 1 — Clean Accordion',
            desc: 'FAQ list using native <code>&lt;details&gt;</code>/<code>&lt;summary&gt;</code>. Click to expand.',
            html: `<div class="factory-faq faq1">
    <details>
        <summary>Is Component Factory free to use?</summary>
        <div class="faq-answer"><p>Yes, completely free and open source under the MIT license. Use it in personal or commercial projects without restriction.</p></div>
    </details>
    <details>
        <summary>Do I need to install anything?</summary>
        <div class="faq-answer"><p>No. Just copy the HTML and CSS into your project. There are no npm packages, build tools, or configuration required.</p></div>
    </details>
    <details open>
        <summary>Can I use it with React or Vue?</summary>
        <div class="faq-answer"><p>Absolutely. The HTML is framework-agnostic. Convert any component to JSX or a Vue template in seconds &mdash; the structure stays the same.</p></div>
    </details>
    <details>
        <summary>How do I customize the components?</summary>
        <div class="faq-answer"><p>Override any style with your own CSS. Components use a flat class structure with no deep specificity, so customization is straightforward.</p></div>
    </details>
    <details>
        <summary>Are the components accessible?</summary>
        <div class="faq-answer"><p>Yes. We use semantic HTML, proper ARIA attributes, and keyboard-navigable patterns throughout. Native elements like <code>&lt;details&gt;</code> and <code>&lt;dialog&gt;</code> are preferred where possible.</p></div>
    </details>
</div>`,
            preview: 'padded',
        },
        {
            label: 'FAQ 2 — Numbered Style',
            desc: 'FAQ with numbered step indicators and a + / ✓ toggle icon.',
            html: `<div class="factory-faq faq2">
    <details>
        <summary><span class="faq-num">1</span>What is Component Factory?</summary>
        <div class="faq-answer"><p>A curated library of copy-paste UI components built with vanilla HTML and CSS. No frameworks, no JavaScript required for most patterns.</p></div>
    </details>
    <details open>
        <summary><span class="faq-num">2</span>How do I copy a component?</summary>
        <div class="faq-answer"><p>Click the "Copy HTML" button on any component card. The markup is copied to your clipboard, ready to paste into your project.</p></div>
    </details>
    <details>
        <summary><span class="faq-num">3</span>Can I request new components?</summary>
        <div class="faq-answer"><p>Yes! Open an issue on GitHub describing the pattern you need. Popular requests are added to the roadmap.</p></div>
    </details>
    <details>
        <summary><span class="faq-num">4</span>Do components work in all browsers?</summary>
        <div class="faq-answer"><p>Components target modern evergreen browsers. Patterns that use newer features (like <code>name</code> on <code>&lt;details&gt;</code>) include browser support notes.</p></div>
    </details>
</div>`,
            preview: 'padded',
        },
        {
            label: 'FAQ 3 — Two-Column Grid',
            desc: 'Compact two-column FAQ grid layout for pages with many questions.',
            html: `<div class="faq-grid">
    <div class="factory-faq faq3">
        <p class="faq-q">Is it really free?</p>
        <p class="faq-a">Yes. MIT licensed, free for personal and commercial use. No attribution required.</p>
    </div>
    <div class="factory-faq faq3">
        <p class="faq-q">What browsers are supported?</p>
        <p class="faq-a">All modern evergreen browsers. Chrome, Firefox, Safari, and Edge are tested regularly.</p>
    </div>
    <div class="factory-faq faq3">
        <p class="faq-q">Do I need to know CSS?</p>
        <p class="faq-a">Basic CSS knowledge helps with customization, but the defaults look great with zero changes.</p>
    </div>
    <div class="factory-faq faq3">
        <p class="faq-q">How often are components added?</p>
        <p class="faq-a">New patterns are added regularly. Star the repo on GitHub to get notified of updates.</p>
    </div>
    <div class="factory-faq faq3">
        <p class="faq-q">Can I use it in client projects?</p>
        <p class="faq-a">Absolutely. The MIT license permits unrestricted use in any project, commercial or otherwise.</p>
    </div>
    <div class="factory-faq faq3">
        <p class="faq-q">Is there a Figma kit?</p>
        <p class="faq-a">Not yet, but it's on the roadmap. Components are designed to be easy to recreate in any design tool.</p>
    </div>
</div>`,
            preview: 'padded',
        },
    ],

    contact: [
        {
            label: 'Contact 1 — Details Card with Socials',
            desc: 'Contact information card: address, phone, email, hours, and social media links.',
            html: `<div class="factory-contact c1">
    <div class="contact-header">
        <h2>Get in touch</h2>
        <p>We'd love to hear from you. Reach out through any of the channels below and we'll respond within one business day.</p>
    </div>
    <div class="contact-details">
        <div class="contact-item">
            <div class="ci-icon">&#128205;</div>
            <div class="ci-body">
                <span class="ci-label">Address</span>
                <span class="ci-value">123 Design Street, Suite 400<br>San Francisco, CA 94103</span>
            </div>
        </div>
        <div class="contact-item">
            <div class="ci-icon">&#128222;</div>
            <div class="ci-body">
                <span class="ci-label">Phone</span>
                <span class="ci-value"><a href="tel:+14155550192">+1 (415) 555-0192</a></span>
            </div>
        </div>
        <div class="contact-item">
            <div class="ci-icon">&#9993;</div>
            <div class="ci-body">
                <span class="ci-label">Email</span>
                <span class="ci-value"><a href="mailto:hello@company.com">hello@company.com</a></span>
            </div>
        </div>
        <div class="contact-item">
            <div class="ci-icon">&#128336;</div>
            <div class="ci-body">
                <span class="ci-label">Hours</span>
                <span class="ci-value">Mon – Fri, 9 AM – 6 PM PST</span>
            </div>
        </div>
    </div>
    <hr class="contact-divider">
    <p class="contact-socials-label">Follow us</p>
    <div class="contact-socials">
        <a href="" class="social-btn">&#120143; Twitter</a>
        <a href="" class="social-btn">in LinkedIn</a>
        <a href="" class="social-btn">&#9654; YouTube</a>
        <a href="" class="social-btn">&#128247; Instagram</a>
    </div>
</div>`,
            preview: 'padded',
        },
        {
            label: 'Contact 2 — Split: Details + Map',
            desc: 'Two-column layout with contact info and socials on the left, an embedded map on the right.',
            html: `<div class="factory-contact c2">
    <div class="contact-panel">
        <div>
            <h2>Visit us</h2>
            <p class="contact-intro">Our office is open Monday through Friday. Drop in or get in touch before you arrive.</p>
        </div>
        <div class="contact-details">
            <div class="contact-item">
                <div class="ci-icon">&#128205;</div>
                <div class="ci-body">
                    <span class="ci-label">Address</span>
                    <span class="ci-value">123 Design Street, Suite 400<br>San Francisco, CA 94103</span>
                </div>
            </div>
            <div class="contact-item">
                <div class="ci-icon">&#128222;</div>
                <div class="ci-body">
                    <span class="ci-label">Phone</span>
                    <span class="ci-value"><a href="tel:+14155550192">+1 (415) 555-0192</a></span>
                </div>
            </div>
            <div class="contact-item">
                <div class="ci-icon">&#9993;</div>
                <div class="ci-body">
                    <span class="ci-label">Email</span>
                    <span class="ci-value"><a href="mailto:hello@company.com">hello@company.com</a></span>
                </div>
            </div>
            <div class="contact-item">
                <div class="ci-icon">&#128336;</div>
                <div class="ci-body">
                    <span class="ci-label">Hours</span>
                    <span class="ci-value">Mon – Fri, 9 AM – 6 PM PST</span>
                </div>
            </div>
        </div>
        <div>
            <p class="contact-socials-label">Connect</p>
            <div class="contact-socials">
                <a href="" class="social-btn">&#120143; Twitter</a>
                <a href="" class="social-btn">in LinkedIn</a>
                <a href="" class="social-btn">&#128247; Instagram</a>
            </div>
        </div>
    </div>
    <div class="contact-map">
        <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=-122.4194%2C37.7649%2C-122.3894%2C37.7849&layer=mapnik&marker=37.7749%2C-122.4044"
            height="400"
            loading="lazy"
            title="Office location map"
            aria-label="Map showing office location in San Francisco"></iframe>
    </div>
</div>`,
            preview: 'flush',
        },
        {
            label: 'Contact 3 — Full-width Map with Overlay Card',
            desc: 'Full-bleed embedded map with a floating contact card positioned top-left.',
            html: `<div class="factory-contact c3">
    <div class="contact-map">
        <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=-122.4394%2C37.7549%2C-122.3694%2C37.8049&layer=mapnik&marker=37.7749%2C-122.4044"
            loading="lazy"
            title="Office location map"
            aria-label="Map showing office location in San Francisco"></iframe>
    </div>
    <div class="contact-overlay">
        <div class="overlay-header">
            <h2>Our Office</h2>
            <p>Open Mon – Fri, 9 AM – 6 PM</p>
        </div>
        <div class="contact-details">
            <div class="contact-item">
                <div class="ci-icon">&#128205;</div>
                <div class="ci-body">
                    <span class="ci-label">Address</span>
                    <span class="ci-value">123 Design Street<br>San Francisco, CA 94103</span>
                </div>
            </div>
            <div class="contact-item">
                <div class="ci-icon">&#128222;</div>
                <div class="ci-body">
                    <span class="ci-label">Phone</span>
                    <span class="ci-value"><a href="tel:+14155550192">+1 (415) 555-0192</a></span>
                </div>
            </div>
            <div class="contact-item">
                <div class="ci-icon">&#9993;</div>
                <div class="ci-body">
                    <span class="ci-label">Email</span>
                    <span class="ci-value"><a href="mailto:hello@company.com">hello@company.com</a></span>
                </div>
            </div>
        </div>
        <div class="contact-socials">
            <a href="" class="social-btn">&#120143; Twitter</a>
            <a href="" class="social-btn">in LinkedIn</a>
        </div>
    </div>
</div>`,
            preview: 'flush',
        },
    ],

    pricing: [
        {
            label: 'Pricing 1 — Three-Tier Cards',
            desc: 'Starter, Pro, and Enterprise tiers. Pro card is featured with scale and shadow.',
            html: `<div class="pricing-grid">
    <div class="factory-pricing pr1">
        <div>
            <p class="pricing-name">Starter</p>
            <p class="pricing-price">$0</p>
            <p class="pricing-period">Free forever</p>
        </div>
        <p class="pricing-desc">Perfect for side projects and learning. Get access to core components with no time limit.</p>
        <hr class="pricing-divider">
        <ul class="pricing-features">
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> 50 components</li>
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> Copy HTML &amp; CSS</li>
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> Personal projects</li>
            <li class="pricing-feature"><span class="feat-x">&#10005;</span> Commercial use</li>
            <li class="pricing-feature"><span class="feat-x">&#10005;</span> Priority support</li>
        </ul>
        <a href="" class="pricing-btn outline">Get started free</a>
    </div>

    <div class="factory-pricing pr1 featured">
        <div class="pricing-badge">Most popular</div>
        <div>
            <p class="pricing-name">Pro</p>
            <p class="pricing-price">$12</p>
            <p class="pricing-period">per month, billed annually</p>
        </div>
        <p class="pricing-desc">Everything in Starter, plus commercial use, all components, and priority support.</p>
        <hr class="pricing-divider">
        <ul class="pricing-features">
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> All 200+ components</li>
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> Copy HTML &amp; CSS</li>
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> Commercial use</li>
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> Priority support</li>
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> Figma kit access</li>
        </ul>
        <a href="" class="pricing-btn">Start free trial</a>
    </div>

    <div class="factory-pricing pr1">
        <div>
            <p class="pricing-name">Enterprise</p>
            <p class="pricing-price">$49</p>
            <p class="pricing-period">per month, billed annually</p>
        </div>
        <p class="pricing-desc">For teams that need custom branding, SSO, and dedicated support SLAs.</p>
        <hr class="pricing-divider">
        <ul class="pricing-features">
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> Everything in Pro</li>
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> Custom branding</li>
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> SSO / SAML</li>
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> Dedicated support</li>
            <li class="pricing-feature"><span class="feat-check">&#10003;</span> SLA guarantee</li>
        </ul>
        <a href="" class="pricing-btn outline">Contact sales</a>
    </div>
</div>`,
            preview: 'padded',
        },
    ],

};


/* ================================================
   CARD BUILDER
   ================================================ */

function createCard({ label, desc, html, preview }, section) {
    const card = document.createElement('div');
    card.className = 'component-card';

    const previewClass = preview === 'padded' ? 'card-preview padded' : 'card-preview';

    card.innerHTML = `
        <div class="card-meta">
            <div class="card-info">
                <div class="card-label">${label}</div>
                <div class="card-desc">${desc}</div>
            </div>
            <div class="copy-actions">
                <button class="copy-btn css-btn">Copy CSS</button>
                <button class="copy-btn html-btn">Copy HTML</button>
            </div>
        </div>
        <div class="${previewClass}"></div>
    `;

    // Inject component HTML into preview (not as innerHTML of card, to avoid XSS in label)
    card.querySelector('.card-preview').innerHTML = html;

    // Copy HTML
    card.querySelector('.html-btn').addEventListener('click', function () {
        copyText(html.trim()).then(() => {
            this.textContent = 'Copied!';
            this.classList.add('copied');
            setTimeout(() => {
                this.textContent = 'Copy HTML';
                this.classList.remove('copied');
            }, 1800);
        });
    });

    // Copy CSS — read from the already-loaded stylesheet (works on file:// too)
    card.querySelector('.css-btn').addEventListener('click', function () {
        const css = getSectionCss(section);
        if (!css) {
            this.textContent = 'Not found';
            setTimeout(() => { this.textContent = 'Copy CSS'; }, 1800);
            return;
        }
        copyText(css).then(() => {
            this.textContent = 'Copied!';
            this.classList.add('copied');
            setTimeout(() => {
                this.textContent = 'Copy CSS';
                this.classList.remove('copied');
            }, 1800);
        });
    });

    return card;
}

function copyText(text) {
    if (navigator.clipboard) {
        return navigator.clipboard.writeText(text);
    }
    // Fallback for non-secure contexts (e.g. file://)
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return Promise.resolve();
}


/* ================================================
   RENDER
   ================================================ */

function renderAll() {
    Object.entries(components).forEach(([section, items]) => {
        const list = document.getElementById(`list-${section}`);
        if (!list) return;

        items.forEach(component => list.appendChild(createCard(component, section)));

        // Set count badge
        const badge = document.querySelector(`.nav-badge[data-count="${section}"]`);
        if (badge) badge.textContent = items.length;
    });
}


/* ================================================
   SIDEBAR NAVIGATION
   ================================================ */

function initNav() {
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.component-section');

    links.forEach(link => {
        link.addEventListener('click', () => {
            const target = link.dataset.section;

            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            sections.forEach(s => s.classList.remove('active'));
            const targetSection = document.getElementById(`section-${target}`);
            if (targetSection) targetSection.classList.add('active');

            // Reset scroll
            document.getElementById('app').scrollTop = 0;
        });
    });
}


/* ================================================
   INTERACTIVE: TABS
   ================================================ */

function initTabs() {
    document.getElementById('app').addEventListener('click', e => {
        const tab = e.target.closest('.factory-tabs .tab');
        if (!tab) return;

        const tabsNav = tab.closest('.tabs-nav');
        const tabsContainer = tab.closest('.factory-tabs');

        tabsNav.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const panel = tabsContainer.querySelector('.tab-panel');
        if (panel) {
            panel.innerHTML = `<p>This is the <strong>${tab.textContent}</strong> panel. Click a tab above to switch.</p>`;
        }
    });
}


/* ================================================
   INTERACTIVE: CHIPS
   ================================================ */

function initChips() {
    document.getElementById('app').addEventListener('click', e => {
        // Filter chips: single select
        const filterChip = e.target.closest('.chips-group.c1 .chip');
        if (filterChip) {
            filterChip.closest('.chips-group').querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            filterChip.classList.add('active');
        }

        // Dismissible chips: remove on click
        const dismissBtn = e.target.closest('.chip-dismiss');
        if (dismissBtn) {
            dismissBtn.closest('.chip.dismissible').remove();
        }
    });
}


/* ================================================
   INTERACTIVE: ALERTS
   ================================================ */

function initAlerts() {
    document.getElementById('app').addEventListener('click', e => {
        const dismissBtn = e.target.closest('.factory-alert .alert-dismiss');
        if (dismissBtn) {
            const alert = dismissBtn.closest('.factory-alert');
            alert.style.transition = 'opacity 0.2s, transform 0.2s';
            alert.style.opacity = '0';
            alert.style.transform = 'translateX(8px)';
            setTimeout(() => alert.remove(), 220);
        }
    });
}


/* ================================================
   INTERACTIVE: MODALS
   ================================================ */

function initModals() {
    const app = document.getElementById('app');

    app.addEventListener('click', e => {
        // Open button
        if (e.target.closest('[data-open-modal]')) {
            const scene = e.target.closest('.modal-scene');
            // Dialog is the next sibling of the modal-scene div
            const dialog = scene?.nextElementSibling;
            if (dialog?.tagName === 'DIALOG') dialog.showModal();
        }

        // Close button
        if (e.target.closest('[data-close-modal]')) {
            e.target.closest('dialog')?.close();
        }
    });

    // Backdrop click closes the dialog
    app.addEventListener('click', e => {
        if (e.target.tagName === 'DIALOG') {
            e.target.close();
        }
    });
}


/* ================================================
   INTERACTIVE: FORMS
   ================================================ */

function initForms() {
    document.getElementById('app').addEventListener('click', e => {
        // Search filter buttons: single select
        const filterBtn = e.target.closest('.form-search .filter-btn');
        if (filterBtn) {
            filterBtn.closest('.search-filters').querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            filterBtn.classList.add('active');
        }
    });
}


/* ================================================
   INIT
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    initNav();
    initTabs();
    initChips();
    initAlerts();
    initModals();
    initForms();
});
