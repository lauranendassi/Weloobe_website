/**
 * Couvertures vidéo .wlb-video-hero (hero d'accueil et partie « page-hero ») :
 * poster seul si mouvement réduit ou économie de données, source mobile sous 768 px,
 * pause hors écran et bouton pause/lecture accessible.
 * Les sources sont les mêmes URL sur toutes les pages, pour profiter du cache du navigateur.
 */
(function () {
	'use strict';

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const saveData = Boolean(navigator.connection && navigator.connection.saveData);

	function initVideoHero(hero) {
		const video = hero.querySelector('video[data-src]');
		const toggle = hero.querySelector('[data-hero-toggle]');

		if (!video || !video.dataset.src || reducedMotion || saveData) {
			return;
		}

		const mobile = window.matchMedia('(max-width: 767px)').matches && video.dataset.srcMobile;
		const sources = mobile ? [[video.dataset.srcMobile, 'video/mp4']] : [[video.dataset.srcWebm, 'video/webm'], [video.dataset.src, 'video/mp4']];
		sources.forEach(function (entry) {
			if (!entry[0]) {
				return;
			}
			const source = document.createElement('source');
			source.src = entry[0];
			source.type = entry[1];
			video.appendChild(source);
		});
		video.muted = true;
		video.load();

		let inView = true;
		let userPaused = false;

		function render() {
			if (!toggle) {
				return;
			}
			const paused = video.paused;
			toggle.hidden = false;
			toggle.classList.toggle('is-paused', paused);
			toggle.setAttribute('aria-label', paused ? 'Lire la vidéo d\'arrière-plan' : 'Mettre la vidéo en pause');
		}

		function play() {
			const attempt = video.play();
			if (attempt && attempt.catch) {
				attempt.catch(render);
			}
		}

		video.addEventListener('play', render);
		video.addEventListener('pause', render);

		if (toggle) {
			toggle.addEventListener('click', function () {
				userPaused = !video.paused;
				if (userPaused) {
					video.pause();
				} else {
					play();
				}
			});
		}

		if ('IntersectionObserver' in window) {
			new IntersectionObserver(function (entries) {
				inView = entries[entries.length - 1].isIntersecting;
				if (!inView) {
					video.pause();
				} else if (!userPaused) {
					play();
				}
			}, { threshold: 0.05 }).observe(hero);
		} else {
			play();
		}

		document.addEventListener('visibilitychange', function () {
			if (document.hidden) {
				video.pause();
			} else if (inView && !userPaused) {
				play();
			}
		});
	}

	function init() {
		document.querySelectorAll('[data-hero-video]').forEach(initVideoHero);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init, { once: true });
	} else {
		init();
	}
}());
