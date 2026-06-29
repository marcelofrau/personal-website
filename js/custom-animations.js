(function($) {
    'use strict';

    var isAnimating = false;

    function triggerSectionAnimations($section) {
        // Fade-in elements
        var animatedEls = $section.find(
            '.info-block-w-icon, .timeline-item, .block-title h3, ' +
            '.section-title, .lm-info-block, .professional-summary li'
        );
        animatedEls.removeClass('anim-ready').each(function(i) {
            var $el = $(this);
            setTimeout(function() { $el.addClass('anim-ready'); }, i * 60);
        });

        // Skill bars — only if this section has them
        var $bars = $section.find('.skill-container');
        if (!$bars.length) return;
        if (isAnimating) return;
        isAnimating = true;

        $bars.each(function(i) {
            var $container = $(this);
            var $bar       = $container.find('.skill-percentage');
            var $label     = $container.prev('.clearfix').find('.skill-value');
            if (!$bar.length || !$label.length) return;

            // Read target from the inline style attribute directly
            var styleAttr  = $bar.attr('style') || '';
            var match      = styleAttr.match(/width\s*:\s*([\d.]+)%/);
            if (!match) return;
            var targetPct  = parseFloat(match[1]);

            // Hard-set to 0 via attribute (bypasses !important in CSS)
            $bar.attr('style', 'width: 0%;');

            setTimeout(function() {
                $bar.animate(
                    { width: targetPct + '%' },
                    {
                        duration: 900,
                        easing: 'swing',
                        complete: function() {
                            // Restore exact original style
                            $bar.attr('style', 'width: ' + targetPct + '%;');
                        }
                    }
                );
                // Counter
                $({ val: 0 }).animate({ val: targetPct }, {
                    duration: 900,
                    easing: 'swing',
                    step: function() { $label.text(Math.ceil(this.val) + '%'); },
                    complete: function() { $label.text(targetPct + '%'); }
                });
            }, i * 70);
        });

        setTimeout(function() { isAnimating = false; }, 3000);
    }

    var observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName !== 'class') return;
            var $el = $(mutation.target);
            if ($el.hasClass('pt-page-current')) {
                triggerSectionAnimations($el);
            }
        });
    });

    $(document).ready(function() {
        $('.pt-page').each(function() {
            observer.observe(this, { attributes: true });
        });
        setTimeout(function() {
            triggerSectionAnimations($('.pt-page-current'));
        }, 200);
    });

})(jQuery);
