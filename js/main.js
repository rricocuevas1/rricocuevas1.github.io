;(function () {

	'use strict';

	var isMobile = /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(navigator.userAgent);

	// Make the cover fill the window on desktop.
	var fullHeight = function() {
		if (isMobile) { return; }
		var apply = function() {
			$('.js-fullheight').css('height', $(window).height());
		};
		apply();
		$(window).resize(apply);
	};

	// Fade sections in as they scroll into view.
	var contentWayPoint = function() {
		$('.animate-box').waypoint(function(direction) {
			if (direction === 'down' && !$(this.element).hasClass('animated-fast')) {
				$(this.element).addClass('item-animate');
				setTimeout(function() {
					$('body .animate-box.item-animate').each(function(k) {
						var el = $(this);
						setTimeout(function() {
							var effect = el.data('animate-effect');
							if (effect === 'fadeIn' || effect === 'fadeInLeft' || effect === 'fadeInRight') {
								el.addClass(effect + ' animated-fast');
							} else {
								el.addClass('fadeInUp animated-fast');
							}
							el.removeClass('item-animate');
						}, k * 100);
					});
				}, 50);
			}
		}, { offset: '85%' });
	};

	var goToTop = function() {
		$('.js-gotop').on('click', function(event) {
			event.preventDefault();
			$('html, body').animate({ scrollTop: 0 }, 500, 'easeInOutExpo');
			return false;
		});
		$(window).scroll(function() {
			$('.js-top').toggleClass('active', $(window).scrollTop() > 200);
		});
	};

	// Animated network in the background of pages that have a #particles-js element.
	var particles = function() {
		if (typeof particlesJS !== 'function' || !document.getElementById('particles-js')) { return; }
		particlesJS('particles-js', {
			particles: {
				number: { value: 80, density: { enable: true, value_area: 800 } },
				color: { value: '#000000' },
				shape: { type: 'circle', stroke: { width: 0, color: '#000000' } },
				opacity: { value: 0.5, random: false },
				size: { value: 3, random: true },
				line_linked: { enable: true, distance: 150, color: '#3c3c3c', opacity: 0.4, width: 1 },
				move: { enable: true, speed: 3, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false }
			},
			interactivity: {
				detect_on: 'canvas',
				events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' }, resize: true },
				modes: { repulse: { distance: 200, duration: 0.4 }, push: { particles_nb: 4 } }
			},
			retina_detect: true
		});
	};

	$(function() {
		contentWayPoint();
		goToTop();
		fullHeight();
		particles();
		$('#currentYear').text(new Date().getFullYear());
	});

}());
