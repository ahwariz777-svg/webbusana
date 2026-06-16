// Griya Hanif - Web Logic and Interactivity

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navigation Shadow
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('shadow-md');
            nav.classList.remove('shadow-sm');
        } else {
            nav.classList.add('shadow-sm');
            nav.classList.remove('shadow-md');
        }
    });

    // 2. FAQ Accordion dengan Transisi Halus
    const faqButtons = document.querySelectorAll('.faq-btn');
    faqButtons.forEach(button => {
        button.addEventListener('click', () => {
            const content = button.nextElementSibling;
            const chevron = button.querySelector('.chevron');
            
            // Toggle show class
            content.classList.toggle('show');
            content.classList.toggle('hidden');
            
            // Rotate chevron
            if (chevron) {
                chevron.classList.toggle('rotate-180');
            }
        });
    });

    // 3. Carousel/Slider Tunik Zahra
    const carousel = document.querySelector('.carousel-container');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');

    if (carousel && prevBtn && nextBtn) {
        const scrollAmount = 260; // Card width + gap
        
        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }

    // 4. Integrasi Pesan WhatsApp Kustom
    const orderButtons = document.querySelectorAll('.order-wa-btn');
    orderButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productName = button.getAttribute('data-product') || 'Produk Griya Hanif';
            const productPrice = button.getAttribute('data-price') || '';
            const phoneNumber = '6285746814181'; // Sesuai info kontak di web
            
            let message = `Halo Admin Griya Hanif, saya tertarik untuk memesan produk berikut:\n\n` +
                          `*Nama Produk:* ${productName}\n`;
            if (productPrice) {
                message += `*Harga:* ${productPrice}\n`;
            }
            message += `\nMohon informasi ketersediaan stok dan tata cara pembayarannya. Terima kasih!`;
            
            const encodedMessage = encodeURIComponent(message);
            const waUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
            window.open(waUrl, '_blank');
        });
    });

    // 5. Simulasi Shopping Cart (Keranjang Belanja)
    let cartCount = 2; // Nilai default badge
    const cartBadges = document.querySelectorAll('.cart-badge');
    const cartButtons = document.querySelectorAll('.add-to-cart-btn');

    cartButtons.forEach(button => {
        button.addEventListener('click', () => {
            cartCount++;
            cartBadges.forEach(badge => {
                badge.textContent = cartCount;
                badge.classList.remove('scale-100');
                badge.classList.add('scale-125', 'bg-secondary');
                setTimeout(() => {
                    badge.classList.remove('scale-125', 'bg-secondary');
                    badge.classList.add('scale-100');
                }, 300);
            });
            showToast('Produk ditambahkan ke keranjang belanja!');
        });
    });

    // 6. Toast Notification Helper
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-primary text-white px-6 py-3 rounded-full shadow-2xl z-50 text-sm font-semibold transition-all duration-300 opacity-0 translate-y-2';
        toast.textContent = message;
        document.body.appendChild(toast);

        // Slide up & fade in
        setTimeout(() => {
            toast.classList.remove('opacity-0', 'translate-y-2');
            toast.classList.add('opacity-100', 'translate-y-0');
        }, 10);

        // Slide down & fade out, then remove
        setTimeout(() => {
            toast.classList.remove('opacity-100', 'translate-y-0');
            toast.classList.add('opacity-0', 'translate-y-2');
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }

    // 7. Simple Search Modal (Simulasi Pencarian)
    const searchBtns = document.querySelectorAll('.search-trigger');
    searchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const query = prompt('Masukkan nama produk yang ingin Anda cari:');
            if (query !== null) {
                if (query.trim() === '') {
                    showToast('Pencarian dibatalkan.');
                } else {
                    showToast(`Mencari "${query}"...`);
                    // Cari produk di halaman
                    const products = document.querySelectorAll('.product-card');
                    let foundCount = 0;
                    
                    products.forEach(product => {
                        const title = product.querySelector('.product-title').textContent.toLowerCase();
                        if (title.includes(query.toLowerCase())) {
                            product.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            product.classList.add('ring-4', 'ring-primary', 'ring-opacity-50');
                            setTimeout(() => {
                                product.classList.remove('ring-4', 'ring-primary', 'ring-opacity-50');
                            }, 3000);
                            foundCount++;
                        }
                    });
                    
                    if (foundCount === 0) {
                        showToast(`Produk "${query}" tidak ditemukan.`);
                    } else {
                        showToast(`Menemukan ${foundCount} produk yang cocok!`);
                    }
                }
            }
        });
    });

    // 8. Mobile Menu Hamburger Navigation
    const mobileMenuOpenBtn = document.querySelector('.mobile-menu-toggle');
    const mobileNavDrawer = document.querySelector('.mobile-nav-drawer');
    const mobileMenuCloseBtn = document.querySelector('.mobile-menu-close');

    if (mobileMenuOpenBtn && mobileNavDrawer) {
        mobileMenuOpenBtn.addEventListener('click', () => {
            mobileNavDrawer.classList.remove('translate-x-full');
        });
    }
    
    if (mobileMenuCloseBtn && mobileNavDrawer) {
        mobileMenuCloseBtn.addEventListener('click', () => {
            mobileNavDrawer.classList.add('translate-x-full');
        });
    }
});
