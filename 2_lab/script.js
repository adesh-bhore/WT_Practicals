// ===========================
// JQUERY INTERACTIONS
// ===========================

$(document).ready(function() {
    console.log('🚀 VIT Projects Hub Initialized');

    // Tab switching with custom animations
    $('.brutal-pill').on('click', function() {
        const targetTab = $(this).data('bs-target');
        
        // Add shake animation to clicked tab
        $(this).addClass('shake-animation');
        setTimeout(() => {
            $(this).removeClass('shake-animation');
        }, 500);

        // Update floating info based on active tab
        updateFloatingInfo(targetTab);

        // Add entrance animation to content
        $(targetTab).addClass('slide-in-animation');
        setTimeout(() => {
            $(targetTab).removeClass('slide-in-animation');
        }, 500);
    });

    // Update floating info text based on active tab
    function updateFloatingInfo(tabId) {
        const messages = {
            '#sdp': '▣ SKILL UP YOUR GAME',
            '#edi': '◉ BUILD YOUR STARTUP',
            '#dt': '◈ DESIGN THE FUTURE',
            '#course': '▪ MASTER YOUR CRAFT'
        };

        const message = messages[tabId] || '► CLICK TABS TO EXPLORE';
        
        $('#floatingInfo .floating-text').fadeOut(200, function() {
            $(this).text(message).fadeIn(200);
        });
    }

    // Add hover effects to relevance items
    $('.relevance-item').hover(
        function() {
            $(this).find('.relevance-icon').addClass('bounce-animation');
        },
        function() {
            $(this).find('.relevance-icon').removeClass('bounce-animation');
        }
    );

    // Add click effect to stat items
    $('.stat-item').on('click', function() {
        $(this).addClass('pop-animation');
        setTimeout(() => {
            $(this).removeClass('pop-animation');
        }, 300);
    });

    // Animate stats on tab change
    $('.brutal-pill').on('shown.bs.tab', function() {
        animateStats();
    });

    // Animate numbers counting up
    function animateStats() {
        $('.stat-number').each(function() {
            const $this = $(this);
            const text = $this.text();
            
            // Skip if not a number
            if (!/\d/.test(text)) return;

            // Extract number and suffix
            const matches = text.match(/(\d+)([^\d]*)/);
            if (!matches) return;

            const targetNum = parseInt(matches[1]);
            const suffix = matches[2];
            
            // Animate from 0 to target
            $({ counter: 0 }).animate({ counter: targetNum }, {
                duration: 1000,
                easing: 'swing',
                step: function() {
                    $this.text(Math.ceil(this.counter) + suffix);
                },
                complete: function() {
                    $this.text(targetNum + suffix);
                }
            });
        });
    }

    // Initial stats animation
    animateStats();

    // Removed parallax and color changing effects for cleaner design

    // Add click effect to brutal pills
    $('.brutal-pill').on('mousedown', function() {
        $(this).css('transform', 'translate(0, 0)');
        $(this).css('box-shadow', '2px 2px 0 var(--brutal-cyan)');
    });

    $('.brutal-pill').on('mouseup mouseleave', function() {
        if (!$(this).hasClass('active')) {
            $(this).css('transform', '');
            $(this).css('box-shadow', '');
        }
    });

    // Removed glitch flicker effect

    // Add keyboard navigation
    $(document).on('keydown', function(e) {
        const tabs = $('.brutal-pill');
        const activeIndex = tabs.index($('.brutal-pill.active'));
        
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            const nextIndex = (activeIndex + 1) % tabs.length;
            tabs.eq(nextIndex).click();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const prevIndex = (activeIndex - 1 + tabs.length) % tabs.length;
            tabs.eq(prevIndex).click();
        }
    });

    // Removed floating elements for cleaner design

    // Add ripple effect on card click
    $('.brutal-card').on('click', function(e) {
        const $ripple = $('<div class="ripple"></div>');
        const x = e.pageX - $(this).offset().left;
        const y = e.pageY - $(this).offset().top;

        $ripple.css({
            left: x,
            top: y
        });

        $(this).append($ripple);

        setTimeout(() => {
            $ripple.remove();
        }, 600);
    });

    // Add hover sound effect simulation (visual feedback)
    $('.brutal-pill, .relevance-item, .stat-item').hover(
        function() {
            $(this).css('filter', 'brightness(1.1)');
        },
        function() {
            $(this).css('filter', 'brightness(1)');
        }
    );

    // Easter egg: Konami code
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

    $(document).on('keydown', function(e) {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);

        if (konamiCode.join(',') === konamiSequence.join(',')) {
            activateEasterEgg();
        }
    });

    function activateEasterEgg() {
        $('body').addClass('rainbow-mode');
        $('#floatingInfo .floating-text').text('★ KONAMI CODE ACTIVATED!');
        
        setTimeout(() => {
            $('body').removeClass('rainbow-mode');
            updateFloatingInfo($('.brutal-pill.active').data('bs-target'));
        }, 5000);
    }

    // Add smooth scroll for footer links
    $('.footer-link').on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, 800);
    });

    // Log tab changes
    $('.brutal-pill').on('shown.bs.tab', function(e) {
        const tabName = $(e.target).find('.pill-text').text();
        console.log('📊 Switched to:', tabName);
    });

    // Add loading animation on page load
    $('body').css('opacity', '0');
    setTimeout(() => {
        $('body').animate({ opacity: 1 }, 500);
    }, 100);

    console.log('✨ All interactions loaded successfully!');
});

// ===========================
// CSS ANIMATIONS VIA JQUERY
// ===========================

// Add custom CSS for animations
$('<style>')
    .text(`
        .shake-animation {
            animation: shake 0.5s ease;
        }

        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }

        .slide-in-animation {
            animation: slideInUp 0.5s ease;
        }

        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .bounce-animation {
            animation: bounceIcon 0.6s ease;
        }

        @keyframes bounceIcon {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.3); }
        }

        .pop-animation {
            animation: pop 0.3s ease;
        }

        @keyframes pop {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }

        .ripple {
            position: absolute;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: rgba(255, 255, 0, 0.5);
            animation: rippleEffect 0.6s ease-out;
            pointer-events: none;
        }

        @keyframes rippleEffect {
            to {
                width: 200px;
                height: 200px;
                opacity: 0;
                margin-left: -100px;
                margin-top: -100px;
            }
        }

        .rainbow-mode {
            animation: rainbowBackground 2s linear infinite;
        }

        @keyframes rainbowBackground {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }


    `)
    .appendTo('head');
