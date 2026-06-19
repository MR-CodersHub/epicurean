document.addEventListener('DOMContentLoaded', () => {
  const isPage = window.location.pathname.includes('/pages/');
  const prefix = isPage ? '../' : './';
  
  const navbarContainer = document.getElementById('navbar');
  if (navbarContainer) {
    navbarContainer.innerHTML = `
      <header
        id="site-header"
        class="fixed top-0 left-0 right-0 z-50 w-full border-b border-[hsl(var(--border))] bg-[hsl(var(--background))]/90 backdrop-blur-md transition-all duration-300 flex flex-col"
      >
        <div class="mx-auto flex h-[72px] w-full shrink-0 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          <!-- Logo -->
          <a
            href="${prefix}index.html"
            class="navbar-brand flex items-center gap-2 flex-shrink-0 font-serif text-xl font-bold tracking-tight text-[hsl(var(--foreground))]"
            aria-label="Epicurean Homepage"
          >
            <img src="${prefix}assets/images/brand-logo.png" class="w-8 h-8 flex-shrink-0" alt="Epicurean logo">
            <span class="brand-text hidden xs:inline sm:inline">EPICUREAN</span>
          </a>

          <!-- Desktop Navigation -->
          <nav class="hidden lg:flex items-center gap-x-3 xl:gap-x-6 navbar-nav" aria-label="Main Navigation">
            <a href="${prefix}index.html" class="text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-colors border-b-2 border-transparent hover:border-[hsl(var(--accent))] pb-1">Home</a>
            <a href="${prefix}pages/home-saas.html" class="text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-colors border-b-2 border-transparent hover:border-[hsl(var(--accent))] pb-1">Home 2</a>
            <a href="${prefix}pages/experiences.html" class="text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-colors border-b-2 border-transparent hover:border-[hsl(var(--accent))] pb-1">Experiences</a>
            <a href="${prefix}pages/chefs.html" class="text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-colors border-b-2 border-transparent hover:border-[hsl(var(--accent))] pb-1">Chefs</a>
            <a href="${prefix}pages/menus.html" class="text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-colors border-b-2 border-transparent hover:border-[hsl(var(--accent))] pb-1">Menus</a>
            <a href="${prefix}pages/cities.html" class="text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-colors border-b-2 border-transparent hover:border-[hsl(var(--accent))] pb-1">Cities</a>
            <a href="${prefix}pages/about.html" class="text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-colors border-b-2 border-transparent hover:border-[hsl(var(--accent))] pb-1">About</a>
            <a href="${prefix}pages/blog.html" class="text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-colors border-b-2 border-transparent hover:border-[hsl(var(--accent))] pb-1">Blog</a>
            <a href="${prefix}pages/contact.html" class="text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-colors border-b-2 border-transparent hover:border-[hsl(var(--accent))] pb-1">Contact</a>
          </nav>

          <!-- Right Actions -->
          <div class="navbar-actions flex items-center gap-2">
            
            <a href="${prefix}pages/booking.html" class="hidden sm:inline-flex items-center justify-center rounded-md bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))] lg:px-3 xl:px-4 py-2 text-xs font-bold uppercase tracking-wider shadow-sm hover:opacity-90 transition-all transform active:scale-95 whitespace-nowrap"><span class="lg:hidden xl:inline">Book a Chef</span><span class="hidden lg:inline xl:hidden">Book</span></a>
            
            <!-- RTL Toggle -->
            <button
              id="rtl-toggle"
              class="rounded-full p-2 text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-all duration-200 active:scale-90 flex items-center justify-center"
              aria-label="Toggle Layout Direction (RTL/LTR)"
              title="Toggle RTL / LTR"
            >
              <!-- Paragraph direction icon — signals RTL/LTR toggle -->
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 5h8M3 9h8M3 13h5"/>
                <path d="M9 3v18"/>
                <path d="M15 8l4 4-4 4"/>
              </svg>
            </button>
            
            <!-- Theme Toggle -->
            <button
              id="theme-toggle"
              class="rounded-full p-2 text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-all duration-200 active:scale-90 flex items-center justify-center"
              aria-label="Toggle Visual Theme Mode"
              title="Toggle Light / Dark Mode"
            >
              <!-- Moon icon (shown in light mode) -->
              <svg class="h-5 w-5 block dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
              </svg>
              <!-- Sun icon (shown in dark mode) -->
              <svg class="h-5 w-5 hidden dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </button>

            <!-- Mobile Hamburger Menu Toggle -->
            <button
              id="mobile-menu-toggle"
              class="lg:hidden rounded-md p-2 text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))] transition-colors active:scale-90 flex items-center justify-center"
              aria-label="Toggle Mobile Menu"
              aria-expanded="false"
            >
              <!-- Hamburger icon (default) -->
              <svg id="hamburger-icon" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
              <!-- Close icon (when open) -->
              <svg id="close-icon" class="h-5 w-5 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Navigation Panel -->
        <div
          id="mobile-menu"
          class="hidden lg:hidden w-full bg-[hsl(var(--background))]/98 backdrop-blur-md border-t border-[hsl(var(--border))] shadow-lg flex-col overflow-y-auto max-h-[calc(100vh-72px)]"
          role="navigation"
          aria-label="Mobile Navigation"
        >
          <div class="space-y-2 px-4 pb-6 pt-4">
            <a href="${prefix}index.html" class="block rounded-md px-3 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--accent))] transition-colors">Home</a>
            <a href="${prefix}pages/home-saas.html" class="block rounded-md px-3 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--accent))] transition-colors">Home 2</a>
            <a href="${prefix}pages/experiences.html" class="block rounded-md px-3 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--accent))] transition-colors">Experiences</a>
            <a href="${prefix}pages/chefs.html" class="block rounded-md px-3 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--accent))] transition-colors">Chefs</a>
            <a href="${prefix}pages/menus.html" class="block rounded-md px-3 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--accent))] transition-colors">Menus</a>
            <a href="${prefix}pages/cities.html" class="block rounded-md px-3 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--accent))] transition-colors">Cities</a>
            <a href="${prefix}pages/about.html" class="block rounded-md px-3 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--accent))] transition-colors">About</a>
            <a href="${prefix}pages/blog.html" class="block rounded-md px-3 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--accent))] transition-colors">Blog</a>
            <a href="${prefix}pages/contact.html" class="block rounded-md px-3 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--accent))] transition-colors">Contact</a>
            <a href="${prefix}pages/booking.html" class="block rounded-md px-3 py-2.5 text-sm font-medium bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))] hover:opacity-90 transition-colors mt-2 text-center shadow-sm">Book a Chef</a>
          </div>
        </div>
      </header>

      <!-- Spacer to compensate for fixed navbar height so content is not hidden underneath -->
      <div id="navbar-spacer" style="height: 72px;" aria-hidden="true"></div>
    `;
    
    // ── Active Link Highlighting ──────────────────────────────────────
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = navbarContainer.querySelectorAll('nav a, #mobile-menu a');
    navLinks.forEach(link => {
      const linkPath = link.getAttribute('href').split('/').pop();
      let isMatch = (linkPath === currentPath);
      
      if (currentPath.includes('blog') && linkPath.includes('blog')) isMatch = true;

      if (isMatch) {
        if (link.classList.contains('border-b-2')) {
          link.classList.remove('text-[hsl(var(--muted-foreground))]', 'border-transparent');
          link.classList.add('text-[hsl(var(--accent))]', 'border-[hsl(var(--accent))]');
        } else {
          link.classList.remove('text-[hsl(var(--foreground))]');
          link.classList.add('bg-[hsl(var(--secondary))]', 'text-[hsl(var(--accent))]');
        }
      }
    });

    // ── Mobile Menu Toggle ────────────────────────────────────────────
    const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburgerIcon = document.getElementById('hamburger-icon');
    const closeIcon = document.getElementById('close-icon');

    mobileToggleBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      hamburgerIcon.classList.toggle('hidden', !isOpen);
      closeIcon.classList.toggle('hidden', isOpen);
      mobileToggleBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    // ── Scroll-Aware Header Shadow Enhancement ────────────────────────
    const siteHeader = document.getElementById('site-header');
    const onScroll = () => {
      if (window.scrollY > 10) {
        siteHeader.classList.add('nav-scrolled');
      } else {
        siteHeader.classList.remove('nav-scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  // ── Footer ────────────────────────────────────────────────────────
  const footerContainer = document.getElementById('footer');
  if (footerContainer) {
    footerContainer.innerHTML = `
      <footer class="border-t border-[hsl(var(--border))] bg-[hsl(var(--card))] pt-16 pb-8 transition-colors duration-300">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            <!-- Brand Section -->
            <div class="space-y-4">
              <a href="${prefix}index.html" class="font-serif text-2xl font-bold tracking-tight text-[hsl(var(--foreground))] block">
                E P I C U R E A N
              </a>
              <p class="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed max-w-xs">
                Redefining in-home dining with Michelin-level culinary experiences tailored specifically to your lifestyle and palette.
              </p>
              <div class="flex flex-wrap gap-4 pt-2">
                <!-- Social Icons -->
                <a href="#" class="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-transform transform hover:-translate-y-1">
                  <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" class="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-transform transform hover:-translate-y-1">
                  <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a href="#" class="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] transition-transform transform hover:-translate-y-1">
                  <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.23 0H1.77C.79 0 0 .774 0 1.729v20.542C0 23.227.79 24 1.77 24h20.46c.98 0 1.77-.773 1.77-1.729V1.729C24 .774 23.21 0 22.23 0zM7.12 20.452H3.56V9h3.56v11.452zM5.34 7.434a2.064 2.064 0 110-4.128 2.064 2.064 0 010 4.128zM20.45 20.452h-3.56v-5.57c0-1.328-.024-3.037-1.85-3.037-1.85 0-2.133 1.445-2.133 2.94v5.667H9.35V9h3.41v1.566h.048c.475-.9 1.637-1.85 3.37-1.85 3.605 0 4.27 2.372 4.27 5.456v6.28z"/></svg>
                </a>
              </div>
            </div>

            <!-- Quick Links -->
            <div class="space-y-4">
              <h4 class="font-serif text-lg font-bold text-[hsl(var(--foreground))]">Experiences</h4>
              <ul class="space-y-2">
                <li><a href="${prefix}pages/experiences.html" class="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] hover:translate-x-1 inline-block transition-transform duration-200">Dining Styles</a></li>
                <li><a href="${prefix}pages/menus.html" class="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] hover:translate-x-1 inline-block transition-transform duration-200">Seasonal Menus</a></li>
                <li><a href="${prefix}pages/booking.html" class="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] hover:translate-x-1 inline-block transition-transform duration-200">Book a Chef</a></li>
              </ul>
            </div>

            <!-- Company -->
            <div class="space-y-4">
              <h4 class="font-serif text-lg font-bold text-[hsl(var(--foreground))]">Company</h4>
              <ul class="space-y-2">
                <li><a href="${prefix}pages/about.html" class="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] hover:translate-x-1 inline-block transition-transform duration-200">About Us</a></li>
                <li><a href="${prefix}pages/chefs.html" class="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] hover:translate-x-1 inline-block transition-transform duration-200">Our Chefs</a></li>
                <li><a href="${prefix}pages/cities.html" class="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] hover:translate-x-1 inline-block transition-transform duration-200">Cities Available</a></li>
                <li><a href="${prefix}pages/blog.html" class="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] hover:translate-x-1 inline-block transition-transform duration-200">Journal &amp; Blog</a></li>
                <li><a href="${prefix}pages/contact.html" class="text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--accent))] hover:translate-x-1 inline-block transition-transform duration-200">Contact</a></li>
              </ul>
            </div>

            <!-- Newsletter -->
            <div class="space-y-4">
              <h4 class="font-serif text-lg font-bold text-[hsl(var(--foreground))]">Newsletter</h4>
              <p class="text-sm text-[hsl(var(--muted-foreground))]">Subscribe to receive seasonal menus and exclusive event invitations.</p>
              <form class="flex mt-2" onsubmit="event.preventDefault();">
                <input type="email" placeholder="Your email address" class="input-field rounded-r-none focus:ring-0 border-r-0" required>
                <button type="submit" class="btn-primary rounded-l-none px-4 shadow-none m-0">Subscribe</button>
              </form>
            </div>
          </div>
          
          <div class="border-t border-[hsl(var(--border))] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <span class="text-xs text-[hsl(var(--muted-foreground))] text-center md:text-left">&copy; 2026 Epicurean Experiences Inc. All Rights Reserved.</span>
            <div class="flex flex-wrap gap-6 justify-center">
              <a href="${prefix}pages/terms.html" class="text-xs text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">Terms of Service</a>
              <a href="${prefix}pages/privacy.html" class="text-xs text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  // ── Re-initialise engines after dynamic HTML insertion ────────────
  if (typeof initThemeEngine === 'function') {
    initThemeEngine();
  }
  if (typeof initLayoutDirectionEngine === 'function') {
    initLayoutDirectionEngine();
  }
});
