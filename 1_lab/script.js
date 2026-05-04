$(document).ready(function() {
    
    // ===========================
    // Filter Functionality
    // ===========================
    $('.filter-btn').on('click', function() {
        const filter = $(this).data('filter');
        
        // Update active button
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        // Filter cards
        if (filter === 'all') {
            $('.card-item').removeClass('hidden').each(function(index) {
                $(this).css('animation-delay', (index * 0.1) + 's');
            });
        } else {
            $('.card-item').each(function(index) {
                const $card = $(this);
                if ($card.data('category') === filter) {
                    $card.removeClass('hidden');
                    $card.css('animation-delay', (index * 0.1) + 's');
                } else {
                    $card.addClass('hidden');
                }
            });
        }
    });
    
    // ===========================
    // Search Functionality
    // ===========================
    $('#searchInput').on('keyup', function() {
        const searchTerm = $(this).val().toLowerCase();
        
        $('.card-item').each(function() {
            const $card = $(this);
            const cardText = $card.text().toLowerCase();
            
            if (cardText.includes(searchTerm)) {
                $card.removeClass('hidden');
            } else {
                $card.addClass('hidden');
            }
        });
        
        // If search is empty, show all cards
        if (searchTerm === '') {
            const activeFilter = $('.filter-btn.active').data('filter');
            if (activeFilter === 'all') {
                $('.card-item').removeClass('hidden');
            } else {
                $('.card-item').each(function() {
                    const $card = $(this);
                    if ($card.data('category') === activeFilter) {
                        $card.removeClass('hidden');
                    } else {
                        $card.addClass('hidden');
                    }
                });
            }
        }
    });
    
    // ===========================
    // Smooth Scroll for Anchor Links
    // ===========================
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        
        if (target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 100
            }, 800);
        }
    });
    
    // ===========================
    // Card Hover Effect Enhancement
    // ===========================
    $('.brutal-card').hover(
        function() {
            $(this).css('z-index', '10');
        },
        function() {
            $(this).css('z-index', '1');
        }
    );
    
    // ===========================
    // Video Background Control
    // ===========================
    const video = $('#bgVideo')[0];
    
    // Force video to play
    if (video) {
        video.play().catch(function(error) {
            console.log('Video autoplay failed:', error);
        });
    }
    
    // Pause video on mobile to save bandwidth
    if ($(window).width() < 768) {
        if (video) {
            video.pause();
        }
    }
    
    // ===========================
    // Keyboard Navigation
    // ===========================
    $(document).on('keydown', function(e) {
        // Press 'A' to show all
        if (e.key === 'a' || e.key === 'A') {
            $('.filter-btn[data-filter="all"]').click();
        }
        // Press '/' to focus search
        if (e.key === '/') {
            e.preventDefault();
            $('#searchInput').focus();
        }
        // Press 'Escape' to clear search
        if (e.key === 'Escape') {
            $('#searchInput').val('').trigger('keyup');
            $('#searchInput').blur();
        }
    });
    
    // ===========================
    // Card Click to Expand (Optional)
    // ===========================
    $('.brutal-card').on('click', function(e) {
        // Don't expand if clicking on a link
        if ($(e.target).is('a') || $(e.target).closest('a').length) {
            return;
        }
        
        $(this).toggleClass('expanded');
    });
    
    // ===========================
    // Intersection Observer for Animations
    // ===========================
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1
        });
        
        $('.card-item').each(function() {
            observer.observe(this);
        });
    }
    
    // ===========================
    // Dynamic Card Count
    // ===========================
    function updateCardCount() {
        const visibleCards = $('.card-item:not(.hidden)').length;
        const totalCards = $('.card-item').length;
        
        // You can display this count somewhere if needed
        console.log(`Showing ${visibleCards} of ${totalCards} cards`);
    }
    
    // Update count on filter or search
    $('.filter-btn').on('click', updateCardCount);
    $('#searchInput').on('keyup', updateCardCount);
    
    // ===========================
    // Random Card Highlight (Fun Feature)
    // ===========================
    function highlightRandomCard() {
        const $cards = $('.card-item:not(.hidden)');
        const randomIndex = Math.floor(Math.random() * $cards.length);
        
        $cards.eq(randomIndex).find('.brutal-card').css({
            'background': '#FFF9C4',
            'transition': 'background 0.5s'
        });
        
        setTimeout(function() {
            $cards.eq(randomIndex).find('.brutal-card').css('background', '#FFFFFF');
        }, 2000);
    }
    
    // Uncomment to enable random highlights every 10 seconds
    // setInterval(highlightRandomCard, 10000);
    
    // ===========================
    // Console Easter Egg
    // ===========================
    console.log('%c👋 Hey there!', 'font-size: 24px; font-weight: bold; color: #F4D03F;');
    console.log('%cLooking at the code? I like your style!', 'font-size: 14px; color: #FF6B9D;');
    console.log('%cKeyboard shortcuts:', 'font-size: 12px; font-weight: bold;');
    console.log('%c  / - Focus search', 'font-size: 12px;');
    console.log('%c  A - Show all cards', 'font-size: 12px;');
    console.log('%c  Esc - Clear search', 'font-size: 12px;');
    
    // ===========================
    // Performance Monitoring
    // ===========================
    $(window).on('load', function() {
        const loadTime = window.performance.timing.domContentLoadedEventEnd - 
                        window.performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    });
    
    // ===========================
    // Responsive Video Control
    // ===========================
    $(window).on('resize', function() {
        const video = $('#bgVideo')[0];
        if ($(window).width() < 768) {
            if (video) {
                video.pause();
            }
        } else {
            if (video && video.paused) {
                video.play().catch(function(error) {
                    console.log('Video play failed:', error);
                });
            }
        }
    });
    
    // ===========================
    // Card Animation on Scroll
    // ===========================
    $(window).on('scroll', function() {
        $('.card-item').each(function() {
            const $card = $(this);
            const cardTop = $card.offset().top;
            const cardBottom = cardTop + $card.outerHeight();
            const windowTop = $(window).scrollTop();
            const windowBottom = windowTop + $(window).height();
            
            if (cardBottom > windowTop && cardTop < windowBottom) {
                $card.addClass('in-view');
            }
        });
    });
    
    // ===========================
    // Copy Email on Click
    // ===========================
    $('a[href^="mailto:"]').on('click', function(e) {
        const email = $(this).attr('href').replace('mailto:', '');
        
        // Try to copy to clipboard
        if (navigator.clipboard) {
            navigator.clipboard.writeText(email).then(function() {
                console.log('Email copied to clipboard!');
                // You could show a toast notification here
            });
        }
    });
    
    // ===========================
    // Initialize
    // ===========================
    updateCardCount();
    
});

// ===========================
// Vanilla JS for Critical Operations
// ===========================

// Prevent right-click on video (optional)
const videoElement = document.querySelector('#bgVideo');
if (videoElement) {
    videoElement.addEventListener('contextmenu', function(e) {
        e.preventDefault();
    });
    
    // Ensure video plays on load
    window.addEventListener('load', function() {
        videoElement.play().catch(function(error) {
            console.log('Video autoplay prevented:', error);
        });
    });
}

// Add loading class to body when page loads
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Service Worker Registration (optional, for PWA)
if ('serviceWorker' in navigator) {
    // Uncomment to enable service worker
    // navigator.serviceWorker.register('/sw.js');
}
