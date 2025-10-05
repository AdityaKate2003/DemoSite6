window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1500);
    }
});

const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

if (burger) {
    burger.addEventListener('click', () => {
        nav.classList.toggle('active');
        burger.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            burger.classList.remove('active');
        });
    });
}

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.fade-in-scroll').forEach(el => {
    observer.observe(el);
});

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const submitBtn = loginForm.querySelector('.btn-login');
        
        let isValid = true;
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        } else {
            clearError('email');
        }
        
        if (password.length < 6) {
            showError('password', 'Password must be at least 6 characters');
            isValid = false;
        } else {
            clearError('password');
        }
        
        if (isValid) {
            submitBtn.classList.add('loading');
            
            setTimeout(() => {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                window.location.href = 'gallery.html';
            }, 1500);
        }
    });
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorSpan = field.parentElement.querySelector('.error-message');
    errorSpan.textContent = message;
    field.style.borderColor = '#ff6b6b';
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorSpan = field.parentElement.querySelector('.error-message');
    errorSpan.textContent = '';
    field.style.borderColor = '';
}

if (window.location.pathname.includes('gallery.html')) {
    if (!localStorage.getItem('isLoggedIn')) {
        window.location.href = 'login.html';
    }
}

const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        window.location.href = 'index.html';
    });
}

const galleryData = [
    { id: 1, title: 'Sunset Moments', category: 'weddings' },
    { id: 2, title: 'Celebration Time', category: 'events' },
    { id: 3, title: 'Portrait Session', category: 'portraits' },
    { id: 4, title: 'Wedding Day', category: 'weddings' },
    { id: 5, title: 'Corporate Event', category: 'events' },
    { id: 6, title: 'Family Portrait', category: 'portraits' },
    { id: 7, title: 'Reception Hall', category: 'weddings' },
    { id: 8, title: 'Birthday Party', category: 'events' },
    { id: 9, title: 'Professional Headshot', category: 'portraits' }
];

const galleryContainer = document.getElementById('galleryContainer');
if (galleryContainer) {
    galleryData.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="https://picsum.photos/400/600?random=${item.id}" alt="${item.title}">
            <div class="gallery-overlay">
                <h3>${item.title}</h3>
            </div>
        `;
        galleryItem.addEventListener('click', () => openLightbox(item.id - 1));
        galleryContainer.appendChild(galleryItem);
    });
}

const portfolioGrid = document.getElementById('portfolioGrid');
if (portfolioGrid) {
    galleryData.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.dataset.category = item.category;
        portfolioItem.innerHTML = `
            <img src="https://picsum.photos/500/600?random=${item.id + 20}" alt="${item.title}">
            <div class="portfolio-item-overlay">
                <h3>${item.title}</h3>
                <p>${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</p>
            </div>
        `;
        portfolioGrid.appendChild(portfolioItem);
    });
}

const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        const items = document.querySelectorAll('.portfolio-item');
        
        items.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const downloadBtn = document.querySelector('.btn-download');

let currentImageIndex = 0;

function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function updateLightboxImage() {
    const currentImage = galleryData[currentImageIndex];
    lightboxImg.src = `https://picsum.photos/1200/800?random=${currentImage.id}`;
    lightboxTitle.textContent = currentImage.title;
}

if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
        updateLightboxImage();
    });
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % galleryData.length;
        updateLightboxImage();
    });
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            lightboxPrev.click();
        } else if (e.key === 'ArrowRight') {
            lightboxNext.click();
        }
    }
});

if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
        const currentImage = galleryData[currentImageIndex];
        const link = document.createElement('a');
        link.href = lightboxImg.src;
        link.download = `${currentImage.title.replace(/\s+/g, '_')}.jpg`;
        link.click();
    });
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('contactEmail').value;
        const message = document.getElementById('message').value;
        
        let isValid = true;
        
        if (name.trim().length < 2) {
            showError('name', 'Please enter your name');
            isValid = false;
        } else {
            clearError('name');
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('contactEmail', 'Please enter a valid email address');
            isValid = false;
        } else {
            clearError('contactEmail');
        }
        
        if (message.trim().length < 10) {
            showError('message', 'Please enter a message (at least 10 characters)');
            isValid = false;
        } else {
            clearError('message');
        }
        
        if (isValid) {
            contactForm.style.display = 'none';
            document.getElementById('formSuccess').style.display = 'block';
            
            setTimeout(() => {
                contactForm.style.display = 'block';
                document.getElementById('formSuccess').style.display = 'none';
                contactForm.reset();
            }, 3000);
        }
    });
}
