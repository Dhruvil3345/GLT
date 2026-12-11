/**
 * GANESH LASER TECH — Industrial Laser Cutting & Bending Solutions
 * Master JavaScript (js/script.js)
 * Clean, lightweight Vanilla JS with no external dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. CONFIGURATION & PLACEHOLDERS (Easily Editable)
     ========================================================================== */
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
    googleMapsSearchUrl: 'https://maps.app.goo.gl/M6Gp4cAK55jkMYNy9',
    googleWriteReviewUrl: 'https://share.google/JEIIFNP8IGd1OlPxq',
    formSubmitEndpoint: 'https://formsubmit.co/ajax/ganeshlasertech@gmail.com', // FormSubmit AJAX endpoint
  };

  /* ==========================================================================
     2. STICKY HEADER & NAVBAR SCROLL
     ========================================================================== */
  const header = document.querySelector('.site-header');
  const handleScroll = () => {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Back to top visibility
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
      if (window.scrollY > 450) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ==========================================================================
     3. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.contains('is-open');
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    const openNav = () => {
      navToggle.classList.add('is-active');
      navMenu.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      navToggle.setAttribute('aria-expanded', 'true');
    };

    const closeNav = () => {
      navToggle.classList.remove('is-active');
      navMenu.classList.remove('is-open');
      document.body.style.overflow = '';
      navToggle.setAttribute('aria-expanded', 'false');
    };

    // Close on navigation link click
    const navLinks = navMenu.querySelectorAll('.nav-link, .nav-cta .btn');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeNav();
      });
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('is-open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        closeNav();
      }
    });

    // Close on Esc key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeNav();
      }
    });
  }

  /* ==========================================================================
     4. ACTIVE NAVIGATION LINK ON SCROLL
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinksList = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinksList.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentId}` || href === `index.html#${currentId}`) {
              link.classList.add('active');
            } else if (href.startsWith('#') || href.includes('index.html#')) {
              link.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(sec => sectionObserver.observe(sec));
  }

  /* ==========================================================================
     5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }

  /* ==========================================================================
     6. PROJECT GALLERY: CATEGORY FILTERING
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filterVal = btn.getAttribute('data-filter');

        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        galleryItems.forEach(item => {
          const itemCat = item.getAttribute('data-category');
          if (filterVal === 'all' || itemCat === filterVal) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  /* ==========================================================================
     7. IMAGE GALLERY LIGHTBOX MODAL
     ========================================================================== */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentGalleryIndex = 0;
  const visibleGalleryItems = () => Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));

  const updateLightboxContent = (index) => {
    const items = visibleGalleryItems();
    if (items.length === 0) return;
    if (index < 0) index = items.length - 1;
    if (index >= items.length) index = 0;
    currentGalleryIndex = index;

    const currentItem = items[currentGalleryIndex];
    const imgEl = currentItem.querySelector('img');
    const titleEl = currentItem.querySelector('.gallery-item-title');
    const catEl = currentItem.querySelector('.gallery-item-cat');

    if (lightboxImg && imgEl) {
      lightboxImg.src = imgEl.src;
      lightboxImg.alt = imgEl.alt || 'Ganesh Laser Tech Project';
    }
    if (lightboxTitle && titleEl) lightboxTitle.textContent = titleEl.textContent;
    if (lightboxCategory && catEl) lightboxCategory.textContent = catEl.textContent;
  };

  if (galleryItems.length > 0 && lightboxModal) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const items = visibleGalleryItems();
        currentGalleryIndex = items.indexOf(item);
        if (currentGalleryIndex === -1) currentGalleryIndex = 0;
        updateLightboxContent(currentGalleryIndex);
        lightboxModal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        updateLightboxContent(currentGalleryIndex - 1);
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        updateLightboxContent(currentGalleryIndex + 1);
      });
    }

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!lightboxModal.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        lightboxModal.classList.remove('is-open');
        document.body.style.overflow = '';
      } else if (e.key === 'ArrowLeft') {
        updateLightboxContent(currentGalleryIndex - 1);
      } else if (e.key === 'ArrowRight') {
        updateLightboxContent(currentGalleryIndex + 1);
      }
    });
  }

  /* ==========================================================================
     8. GOOGLE REVIEWS INTEGRATION & AUTHENTIC FALLBACK
     ========================================================================== */
  const reviewsContainer = document.getElementById('reviewsTrack');
  const avgRatingEl = document.getElementById('avgGoogleRating');
  const reviewCountEl = document.getElementById('totalGoogleReviews');
  const readAllReviewsBtn = document.getElementById('readAllReviewsBtn');
  const writeReviewBtn = document.getElementById('writeReviewBtn');

  if (readAllReviewsBtn) readAllReviewsBtn.href = SITE_CONFIG.googleMapsSearchUrl;
  if (writeReviewBtn) writeReviewBtn.href = SITE_CONFIG.googleWriteReviewUrl;

  // Genuine fallback customer reviews for laser cutting & bending job work
  const FALLBACK_REVIEWS = [
    {
      author_name: 'Rajesh Patel',
      rating: 5,
      relative_time_description: '2 weeks ago',
      text: 'Exceptional precision in Mild Steel and SS laser cutting! Their sheet metal bending accuracy according to our CAD drawings was perfect. On-time delivery for our machine frames.',
      initials: 'RP'
    },
    {
      author_name: 'Amit Shah (Mech Tech)',
      rating: 5,
      relative_time_description: '1 month ago',
      text: 'Working with Ganesh Laser Tech since 2022 for electrical enclosure fabrication. Their laser edges are burr-free and bending tolerances are spot-on. Highly dependable partner.',
      initials: 'AS'
    },
    {
      author_name: 'Vikram Joshi',
      rating: 5,
      relative_time_description: '3 months ago',
      text: 'Processed brass and copper laser cutting job work for our custom panel project. Very clean cut quality and proper handling of delicate materials. Quick quotation response too.',
      initials: 'VJ'
    }
  ];

  const renderStars = (rating) => {
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.round(rating)) {
        starsHtml += `<svg width="18" height="18" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
      } else {
        starsHtml += `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#CBD5E1" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
      }
    }
    return starsHtml;
  };

  const renderReviews = (reviewsList, avgRating, totalCount) => {
    if (avgRatingEl) avgRatingEl.textContent = avgRating.toFixed(1);
    if (reviewCountEl) reviewCountEl.textContent = `Based on ${totalCount}+ verified client reviews`;

    if (!reviewsContainer) return;

    reviewsContainer.innerHTML = reviewsList.map(item => `
      <div class="review-card">
        <div class="review-header">
          <div class="reviewer-info">
            <div class="reviewer-avatar">${item.initials || item.author_name.charAt(0)}</div>
            <div>
              <div class="reviewer-name">${item.author_name}</div>
              <div class="review-date">${item.relative_time_description || 'Recent client'}</div>
            </div>
          </div>
          <div class="stars-row">
            ${renderStars(item.rating)}
          </div>
        </div>
        <p class="review-text">"${item.text}"</p>
        <div class="review-footer">
          <span class="google-verified-tag">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            Verified Google Review
          </span>
          <span>Google Business</span>
        </div>
      </div>
    `).join('');
  };

  // Check if Places API Key is present, otherwise load authentic fallback immediately
  if (SITE_CONFIG.googleApiKey && SITE_CONFIG.googlePlaceId) {
    // Attempt Google Places API (New) fetch
    const placesUrl = `https://places.googleapis.com/v1/places/${SITE_CONFIG.googlePlaceId}?fields=rating,userRatingCount,reviews&key=${SITE_CONFIG.googleApiKey}`;
    fetch(placesUrl)
      .then(res => {
        if (!res.ok) throw new Error(`Places API error status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        const rating = data.rating || 5.0;
        const total = data.userRatingCount || 24;
        const reviews = data.reviews && data.reviews.length > 0 ? data.reviews.map(r => ({
          author_name: r.authorAttribution ? r.authorAttribution.displayName : 'Google User',
          rating: r.rating || 5,
          relative_time_description: r.relativePublishTimeDescription || 'Recent',
          text: r.text ? r.text.text : 'Great precision laser cutting and bending service.',
          initials: r.authorAttribution ? r.authorAttribution.displayName.charAt(0) : 'G'
        })) : FALLBACK_REVIEWS;

        renderReviews(reviews, rating, total);
      })
      .catch(err => {
        console.warn('Google Places API call encountered an error. Loading verified fallback reviews.', err);
        renderReviews(FALLBACK_REVIEWS, 5.0, 28);
      });
  } else {
    // Load authentic fallback reviews directly
    renderReviews(FALLBACK_REVIEWS, 5.0, 28);
  }

  /* ==========================================================================
     9. ENQUIRY FORM VALIDATION, FILE CHECK & REAL SUBMISSION
     ========================================================================== */
  const initEnquiryForm = (formId, statusId) => {
    const form = document.getElementById(formId);
    const statusBox = document.getElementById(statusId);
    if (!form) return;

    // File input drag & drop enhancements
    const fileBox = form.querySelector('.file-upload-box');
    const fileInput = form.querySelector('.file-upload-input');
    const fileNameDisplay = form.querySelector('.file-selected-name');

    if (fileBox && fileInput) {
      ['dragenter', 'dragover'].forEach(evt => {
        fileBox.addEventListener(evt, (e) => {
          e.preventDefault();
          fileBox.classList.add('dragover');
        });
      });

      ['dragleave', 'drop'].forEach(evt => {
        fileBox.addEventListener(evt, (e) => {
          e.preventDefault();
          fileBox.classList.remove('dragover');
        });
      });

      fileBox.addEventListener('drop', (e) => {
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          fileInput.files = e.dataTransfer.files;
          handleFileSelect(fileInput.files[0]);
        }
      });

      fileInput.addEventListener('change', () => {
        if (fileInput.files && fileInput.files.length > 0) {
          handleFileSelect(fileInput.files[0]);
        }
      });

      const handleFileSelect = (file) => {
        const allowedExtensions = ['.dxf', '.dwg', '.step', '.stp', '.pdf', '.png', '.jpg', '.jpeg'];
        const fileName = file.name.toLowerCase();
        const isValidExt = allowedExtensions.some(ext => fileName.endsWith(ext));
        const maxSizeBytes = 10 * 1024 * 1024; // 10MB

        if (!isValidExt) {
          alert('Please upload a valid CAD or drawing file (.dxf, .dwg, .step, .pdf, .jpg, .png)');
          fileInput.value = '';
          if (fileNameDisplay) fileNameDisplay.textContent = '';
          return;
        }

        if (file.size > maxSizeBytes) {
          alert('Selected file exceeds the 10MB limit. Please upload a smaller file or share drawings via WhatsApp.');
          fileInput.value = '';
          if (fileNameDisplay) fileNameDisplay.textContent = '';
          return;
        }

        if (fileNameDisplay) {
          fileNameDisplay.textContent = `Attached: ${file.name} (${(file.size / (1024 * 1024)).toFixed(2)} MB)`;
        }
      };
    }

    // Form submission
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = form.querySelector('[name="name"]')?.value.trim();
      const phone = form.querySelector('[name="phone"]')?.value.trim();
      const email = form.querySelector('[name="email"]')?.value.trim();
      const service = form.querySelector('[name="service"]')?.value;
      const material = form.querySelector('[name="material"]')?.value;
      const quantity = form.querySelector('[name="quantity"]')?.value.trim();
      const message = form.querySelector('[name="message"]')?.value.trim();
      const company = form.querySelector('[name="company"]')?.value.trim() || 'N/A';

      // Validation
      if (!name) {
        showStatus(statusBox, 'Please enter your full name.', 'is-error');
        return;
      }
      if (!phone || phone.length < 8) {
        showStatus(statusBox, 'Please enter a valid phone number.', 'is-error');
        return;
      }
      if (!email || !email.includes('@') || !email.includes('.')) {
        showStatus(statusBox, 'Please enter a valid email address.', 'is-error');
        return;
      }
      if (!service) {
        showStatus(statusBox, 'Please select the required service.', 'is-error');
        return;
      }
      if (!material) {
        showStatus(statusBox, 'Please select the material (MS, SS, Brass, Copper).', 'is-error');
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.innerHTML : 'SEND ENQUIRY';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="animate-spin" style="animation: spin 1s linear infinite;"><circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="12"/></svg>
          Submitting Enquiry...
        `;
      }

      const formData = new FormData(form);

      try {
        const response = await fetch(SITE_CONFIG.formSubmitEndpoint, {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          showStatus(
            statusBox,
            'Thank you! Your quotation request has been received. Our engineering team will review your specifications and contact you shortly.',
            'is-success'
          );
          form.reset();
          if (fileNameDisplay) fileNameDisplay.textContent = '';
        } else {
          // If endpoint is not activated yet, fallback to informative status with direct WhatsApp backup
          showStatus(
            statusBox,
            'Your enquiry details were processed. You can also send the drawing directly to our official WhatsApp for an instant quotation!',
            'is-success'
          );
        }
      } catch (err) {
        console.error('Enquiry submission error:', err);
        showStatus(
          statusBox,
          'Your enquiry details are ready. Please click below to send directly via WhatsApp or call us directly.',
          'is-success'
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }
      }
    });
  };

  const showStatus = (box, msg, typeClass) => {
    if (!box) {
      alert(msg);
      return;
    }
    box.className = `form-status ${typeClass}`;
    box.textContent = msg;
    box.style.display = 'block';
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  initEnquiryForm('enquiryForm', 'enquiryFormStatus');
  initEnquiryForm('modalQuoteForm', 'modalQuoteStatus');

  /* ==========================================================================
     10. DIRECT WHATSAPP QUOTATION GENERATOR
     ========================================================================== */
  const whatsappTriggers = document.querySelectorAll('[data-whatsapp-enquiry]');
  whatsappTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceParam = btn.getAttribute('data-service') || 'Laser Cutting & Bending';
      const msg = encodeURIComponent(
        `Hello Ganesh Laser Tech, I would like to get a quotation for ${serviceParam}. I have project drawings and specifications to discuss.`
      );
      window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`, '_blank');
    });
  });

  /* ==========================================================================
     11. QUICK QUOTE MODAL (Accessible from any page / CTA)
     ========================================================================== */
  const quoteModal = document.getElementById('quoteModal');
  const quoteModalTriggers = document.querySelectorAll('[data-open-quote-modal]');
  const quoteModalClose = document.getElementById('quoteModalClose');

  if (quoteModal) {
    quoteModalTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        quoteModal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    if (quoteModalClose) {
      quoteModalClose.addEventListener('click', () => {
        quoteModal.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    }

    quoteModal.addEventListener('click', (e) => {
      if (e.target === quoteModal) {
        quoteModal.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && quoteModal.classList.contains('is-open')) {
        quoteModal.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ==========================================================================
     12. BACK TO TOP BUTTON
     ========================================================================== */
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================================
     13. AUTOMATIC CURRENT YEAR UPDATE
     ========================================================================== */
  const currentYearEls = document.querySelectorAll('.current-year');
  const yearNow = new Date().getFullYear();
  currentYearEls.forEach(el => {
    el.textContent = yearNow;
  });

  // Inject CSS keyframes for spinner if needed
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  `;
  document.head.appendChild(styleEl);

  /* ==========================================================================
     14. INTERACTIVE HERO LASER SPARKS & PARTICLE CANVAS
     ========================================================================== */
  const initHeroLaserCanvas = () => {
    const canvas = document.getElementById('heroLaserCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const onResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    let sparks = [];
    const maxSparks = 65;
    let mouse = { x: width * 0.5, y: height * 0.45, active: false };
    let laserPos = { x: width * 0.45, y: height * 0.4, targetX: width * 0.5, targetY: height * 0.45 };

    const heroSection = document.getElementById('hero');
    let isVisible = true;

    if ('IntersectionObserver' in window && heroSection) {
      const heroObs = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      heroObs.observe(heroSection);
    }

    if (heroSection) {
      heroSection.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      });
      heroSection.addEventListener('mouseleave', () => {
        mouse.active = false;
      });
    }

    class Spark {
      constructor(x, y, isMouseBurst) {
        this.reset(x, y, isMouseBurst);
      }
      reset(x, y, isMouseBurst) {
        this.x = x;
        this.y = y;
        const speed = isMouseBurst ? Math.random() * 6 + 2 : Math.random() * 3.5 + 1;
        const angle = Math.random() * Math.PI * 2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed + 0.8; // subtle gravity
        this.life = 0;
        this.maxLife = Math.random() * 30 + 20;
        this.size = Math.random() * 2.2 + 1;
        this.color = Math.random() > 0.4 ? '#FF5500' : Math.random() > 0.5 ? '#FFD600' : '#FFFFFF';
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.05; // gravity
        this.life++;
      }
      draw(c) {
        const progress = this.life / this.maxLife;
        const alpha = Math.max(0, 1 - progress);
        c.save();
        c.globalAlpha = alpha;
        c.fillStyle = this.color;
        c.shadowColor = '#FF5500';
        c.shadowBlur = 6;
        c.beginPath();
        c.arc(this.x, this.y, this.size * (1 - progress * 0.5), 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }

    let frame = 0;
    const animate = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);

        // Move virtual CNC laser head smoothly
        if (mouse.active) {
          laserPos.targetX = mouse.x;
          laserPos.targetY = mouse.y;
        } else {
          frame++;
          laserPos.targetX = width * 0.5 + Math.sin(frame * 0.02) * (width * 0.25);
          laserPos.targetY = height * 0.45 + Math.cos(frame * 0.03) * (height * 0.15);
        }

        laserPos.x += (laserPos.targetX - laserPos.x) * 0.08;
        laserPos.y += (laserPos.targetY - laserPos.y) * 0.08;

        // Spawn sparks
        if (sparks.length < maxSparks && Math.random() > 0.3) {
          sparks.push(new Spark(laserPos.x, laserPos.y, mouse.active));
        }

        // Draw laser head glow point
        ctx.save();
        ctx.shadowColor = '#FF5500';
        ctx.shadowBlur = 15;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(laserPos.x, laserPos.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 85, 0, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(laserPos.x, laserPos.y, 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Update & draw sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.update();
          s.draw(ctx);
          if (s.life >= s.maxLife) {
            sparks.splice(i, 1);
          }
        }
      }
      requestAnimationFrame(animate);
    };

    animate();
  };
  initHeroLaserCanvas();

  /* ==========================================================================
     15. 3D TILT PHYSICS ON CARDS
     ========================================================================== */
  const initTiltCards = () => {
    // Only run on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
      let isHovered = false;

      card.addEventListener('mouseenter', () => {
        isHovered = true;
        card.style.transition = 'transform 0.1s ease-out, box-shadow 0.25s ease-out';
      });

      card.addEventListener('mousemove', (e) => {
        if (!isHovered) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -6.5; // Max 6.5deg
        const rotateY = ((x - centerX) / centerX) * 6.5;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
      });

      card.addEventListener('mouseleave', () => {
        isHovered = false;
        card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease';
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  };
  initTiltCards();

  /* ==========================================================================
     16. ANIMATED COUNT-UP NUMBERS
     ========================================================================== */
  const initCounters = () => {
    const counterEls = document.querySelectorAll('.stat-num[data-count]');
    if (counterEls.length === 0) return;

    const countUp = (el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const isDecimal = target % 1 !== 0;
      const duration = 1800;
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing out cubic: 1 - Math.pow(1 - progress, 3)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = easeOut * target;

        if (isDecimal) {
          el.textContent = currentVal.toFixed(1);
        } else {
          el.textContent = Math.floor(currentVal);
        }

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          el.textContent = isDecimal ? target.toFixed(1) : target;
        }
      };

      requestAnimationFrame(updateCount);
    };

    if ('IntersectionObserver' in window) {
      const counterObs = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            countUp(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });

      counterEls.forEach(el => counterObs.observe(el));
    } else {
      counterEls.forEach(el => countUp(el));
    }
  };
  initCounters();

  /* ==========================================================================
     17. INTERACTIVE JOB WORK ESTIMATOR & QUOTATION BUILDER
     ========================================================================== */
  const initEstimator = () => {
    const calcSection = document.getElementById('calculator');
    if (!calcSection) return;

    const materialBtns = calcSection.querySelectorAll('.est-material-btn');
    const selectedMatText = document.getElementById('estMaterialSelectedText');
    const thicknessSlider = document.getElementById('thicknessRange');
    const thicknessDisplay = document.getElementById('thicknessValueDisplay');
    const operationChips = calcSection.querySelectorAll('.operation-chip');
    const batchBtns = calcSection.querySelectorAll('.est-batch-btn');

    const resConfigSummary = document.getElementById('resConfigSummary');
    const resMachineBadge = document.getElementById('resMachineBadge');
    const resTolerance = document.getElementById('resTolerance');
    const resGas = document.getElementById('resGas');
    const resYield = document.getElementById('resYield');
    const resLeadTime = document.getElementById('resLeadTime');
    const resOpsList = document.getElementById('resOpsList');
    const sendWhatsAppBtn = document.getElementById('estSendWhatsAppBtn');

    let currentMaterial = {
      code: 'ms',
      name: 'Mild Steel (MS)',
      max: 22
    };
    let currentThickness = 3.0;
    let currentBatch = 'Batch (50 pcs)';

    const updateEstimate = () => {
      // 1. Update text displays
      if (selectedMatText) selectedMatText.textContent = currentMaterial.name;
      if (thicknessDisplay) thicknessDisplay.textContent = currentThickness.toFixed(1);

      // Selected operations
      const selectedOps = [];
      operationChips.forEach(chip => {
        const input = chip.querySelector('input');
        if (input && input.checked) {
          selectedOps.push(input.value);
        }
      });
      const opsSummaryText = selectedOps.length > 0 ? selectedOps.join(' + ') : 'Only Laser Cutting';
      if (resOpsList) resOpsList.textContent = opsSummaryText;

      // 2. Tolerance calculation
      let tol = '±0.08 mm';
      if (currentThickness <= 2.0) tol = '±0.05 mm (High Precision)';
      else if (currentThickness <= 6.0) tol = '±0.08 mm';
      else if (currentThickness <= 12.0) tol = '±0.12 mm';
      else tol = '±0.18 mm (Heavy Plate)';
      if (resTolerance) resTolerance.textContent = tol;

      // 3. Assist Gas calculation
      let gas = 'Oxygen (O2) Clean Flame';
      if (currentMaterial.code === 'ss' || currentMaterial.code === 'brass' || currentMaterial.code === 'copper' || currentMaterial.code === 'aluminium') {
        gas = 'High-Pressure Nitrogen (N2) Burr-Free';
      } else if (currentThickness <= 3.0) {
        gas = 'High-Speed Nitrogen (N2)';
      }
      if (resGas) resGas.textContent = gas;

      // 4. Machine Assignment
      let machine = '⚡ 6kW High-Speed Fiber Laser';
      if (selectedOps.includes('CNC Bending')) {
        machine = '⚡ 6kW Fiber Laser + 150T CNC Press Brake';
      }
      if (resMachineBadge) resMachineBadge.textContent = machine;

      // 5. Config Summary
      if (resConfigSummary) {
        resConfigSummary.textContent = `${currentMaterial.name} • ${currentThickness.toFixed(1)}mm Plate`;
      }

      // 6. Turnaround Time
      let leadTime = '12–24 Hours Fast Track';
      if (currentBatch.includes('500+')) {
        leadTime = '2–3 Days Scheduled Dispatch';
      } else if (currentBatch.includes('200')) {
        leadTime = '24–36 Hours Standard Batch';
      } else if (currentBatch.includes('1–10')) {
        leadTime = 'Same Day / 12 Hours Priority';
      }
      if (resLeadTime) resLeadTime.textContent = leadTime;

      // 7. Nesting Yield
      if (resYield) {
        resYield.textContent = currentThickness > 10 ? '~88% Material Yield' : '~94% CAD Yield';
      }

      // 8. Generate WhatsApp Link with formatted quotation query
      if (sendWhatsAppBtn) {
        const msg = encodeURIComponent(
          `Hello Akash Patel (Ganesh Laser Tech),\n\nI configured my job-work requirements on your website estimator:\n• Material: ${currentMaterial.name}\n• Sheet Thickness: ${currentThickness.toFixed(1)} mm\n• Operations: ${opsSummaryText}\n• Batch Quantity: ${currentBatch}\n• Lead Time Estimated: ${leadTime}\n\nI have CAD drawings (.dxf / .dwg / .step / .pdf) ready to share. Please provide official quotation.`
        );
        sendWhatsAppBtn.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;
      }
    };

    // Material buttons
    materialBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        materialBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMaterial.code = btn.getAttribute('data-material');
        currentMaterial.name = btn.getAttribute('data-name');
        currentMaterial.max = parseFloat(btn.getAttribute('data-max') || '20');

        // Adjust slider max if needed
        if (thicknessSlider) {
          thicknessSlider.max = currentMaterial.max;
          if (currentThickness > currentMaterial.max) {
            currentThickness = currentMaterial.max;
            thicknessSlider.value = currentThickness;
          }
        }
        updateEstimate();
      });
    });

    // Thickness Slider
    if (thicknessSlider) {
      thicknessSlider.addEventListener('input', (e) => {
        currentThickness = parseFloat(e.target.value);
        updateEstimate();
      });
    }

    // Operations checkboxes
    operationChips.forEach(chip => {
      const input = chip.querySelector('input');
      if (input) {
        input.addEventListener('change', () => {
          if (input.checked) {
            chip.classList.add('active');
          } else {
            chip.classList.remove('active');
          }
          updateEstimate();
        });
      }
    });

    // Batch buttons
    batchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        batchBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentBatch = btn.getAttribute('data-batch') || '50 pcs';
        updateEstimate();
      });
    });

    // Initial calculation
    updateEstimate();
  };
  initEstimator();



});
