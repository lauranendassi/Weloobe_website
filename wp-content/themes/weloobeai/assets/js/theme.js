(function () {
	'use strict';

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	// Langue de la page (attribut lang de <html>) : textes des formulaires et format des nombres.
	const english = 0 === String(document.documentElement.lang).toLowerCase().indexOf('en');
	const strings = english ? {
		hello: 'Hello WELOOBEAI,',
		name: 'Name: ',
		company: 'Company: ',
		subject: 'Subject: ',
		need: 'Need: ',
		nameMissing: 'Please enter your name.',
		messageShort: 'Describe your need in a few words (10 characters minimum).',
		whatsappMissing: 'Set your WhatsApp number in Settings > Coordonnées WELOOBEAI.',
		emailMissing: 'Set your email address in Settings > Coordonnées WELOOBEAI.',
		emailSubject: 'Request from the WELOOBEAI website',
		popupBlocked: 'The WhatsApp window was blocked. Allow pop-ups or use the WhatsApp link on the site.',
		ready: 'Your message is ready in WhatsApp.',
		locale: 'en-US'
	} : {
		hello: 'Bonjour WELOOBEAI,',
		name: 'Nom : ',
		company: 'Entreprise : ',
		subject: 'Sujet : ',
		need: 'Besoin : ',
		nameMissing: 'Indiquez votre nom.',
		messageShort: 'Décrivez votre besoin en quelques mots (10 caractères minimum).',
		whatsappMissing: 'Configurez votre numéro WhatsApp dans Réglages > Coordonnées WELOOBEAI.',
		emailMissing: 'Configurez votre adresse e-mail dans Réglages > Coordonnées WELOOBEAI.',
		emailSubject: 'Demande depuis le site WELOOBEAI',
		popupBlocked: 'La fenêtre WhatsApp a été bloquée. Autorisez les fenêtres contextuelles ou utilisez le lien WhatsApp du site.',
		ready: 'Votre message est prêt dans WhatsApp.',
		locale: 'fr-FR'
	};

	function initLocalPaths() {
		const settings = window.weloobeaiSettings || {};
		const homeUrl = String(settings.homeUrl || '/').replace(/\/$/, '');
		const themeUrl = String(settings.themeUrl || '');
		const localBase = '/wordpress/';
		const localTheme = '/wordpress/wp-content/themes/weloobeai/';

		document.querySelectorAll('a[href^="' + localBase + '"]').forEach(function (link) {
			link.href = homeUrl + link.getAttribute('href').slice(localBase.length - 1);
		});

		document.querySelectorAll('img[src^="' + localTheme + '"]').forEach(function (image) {
			image.src = themeUrl + image.getAttribute('src').slice(localTheme.length - 1);
		});
	}

	// Menu mobile : reprend les liens du menu principal, le bouton et le texte de l'en-tête,
	// modifiables dans l'éditeur (Apparence > Éditeur > Compositions > En-tête).
	function initMenuMirror() {
		const root = document.querySelector('[data-mobile-menu]');
		if (!root) {
			return;
		}
		const list = root.querySelector('[data-menu-links]');
		const intro = root.querySelector('[data-menu-intro]');
		const cta = root.querySelector('[data-menu-cta]');
		const source = document.querySelector('.wlb-main-nav');
		if (list && source) {
			source.querySelectorAll('a[href]').forEach(function (link) {
				const item = document.createElement('li');
				const copy = document.createElement('a');
				copy.href = link.getAttribute('href');
				copy.textContent = link.textContent.trim();
				if (link.target) {
					copy.target = link.target;
					copy.rel = link.rel || 'noopener noreferrer';
				}
				copy.className = 'flex items-center gap-3 border-b border-night-line py-3.5 font-display text-2xl font-bold text-cream transition-colors hover:text-gold';
				item.appendChild(copy);
				list.appendChild(item);
			});
		}
		const introSource = document.querySelector('.wlb-menu-intro');
		if (intro) {
			if (introSource && introSource.textContent.trim()) {
				intro.textContent = introSource.textContent.trim();
			} else {
				intro.remove();
			}
		}
		const ctaSource = document.querySelector('.wlb-header-cta a[href]');
		if (cta) {
			if (ctaSource) {
				cta.href = ctaSource.getAttribute('href');
				cta.textContent = ctaSource.textContent.trim();
			} else {
				cta.remove();
			}
		}
	}

	function initHeader() {
		const header = document.querySelector('.reference-header');
		const sentinel = document.createElement('span');

		if (!header || !('IntersectionObserver' in window)) {
			return;
		}

		sentinel.setAttribute('aria-hidden', 'true');
		sentinel.style.cssText = 'position:absolute;top:24px;left:0;width:1px;height:1px;pointer-events:none;';
		document.body.prepend(sentinel);

		const desktopLinks = Array.from(header.querySelectorAll('nav a[href]'));
		const mobileLinks = Array.from(document.querySelectorAll('[data-mobile-menu] nav a[href]'));
		const toggle = header.querySelector('[data-menu-toggle]');
		const logo = header.querySelector('a.shrink-0 > svg');
		const normalize = function (path) { return path.replace(/\/+$/, '') || '/'; };
		const homePath = normalize(new URL(header.querySelector('a.shrink-0').href, window.location.href).pathname);
		const currentPath = normalize(window.location.pathname);
		const isHome = currentPath === homePath;
		const alwaysSolid = document.body.classList.contains('wlb-solid-header');
		let solid = alwaysSolid;
		let section = null;

		function setClasses(element, add, remove) {
			remove.forEach(function (name) { element.classList.remove(name); });
			add.forEach(function (name) { element.classList.add(name); });
		}

		// Même règle que useActiveNav de la référence : page d'après l'URL, section de l'accueil d'après le défilement.
		function activeFor(link) {
			const url = new URL(link.href, window.location.href);
			const path = normalize(url.pathname);
			if (url.hash) {
				return isHome && path === homePath && section === url.hash.slice(1) ? 'location' : '';
			}
			if (path === homePath) {
				return isHome && null === section ? 'page' : '';
			}
			return path === currentPath ? 'page' : '';
		}

		function render() {
			// Thème sombre : au défilement, l'en-tête passe en verre sombre (theme-dark.css) et garde ses couleurs claires.
			header.classList.toggle('bg-transparent', !solid);
			header.classList.toggle('wlb-header-solid', solid);

			const linkStates = ['text-green', 'text-cream', 'after:w-full', 'text-night', 'hover:text-green', 'text-cream/85', 'hover:text-cream'];
			desktopLinks.forEach(function (link) {
				const current = activeFor(link);
				let state;
				if (current) {
					state = ['text-cream', 'after:w-full'];
					link.setAttribute('aria-current', current);
				} else {
					state = ['text-cream/85', 'hover:text-cream'];
					link.removeAttribute('aria-current');
				}
				setClasses(link, state, linkStates);
			});

			mobileLinks.forEach(function (link) {
				const current = activeFor(link);
				let bar = link.querySelector('[data-nav-bar]');
				setClasses(link, [current ? 'text-gold' : 'text-cream'], ['text-gold', 'text-cream']);
				if (current) {
					link.setAttribute('aria-current', current);
					if (!bar) {
						bar = document.createElement('span');
						bar.setAttribute('aria-hidden', 'true');
						bar.setAttribute('data-nav-bar', '');
						bar.className = 'h-[3px] w-5 rounded-full bg-gold';
						link.prepend(bar);
					}
				} else {
					link.removeAttribute('aria-current');
					if (bar) {
						bar.remove();
					}
				}
			});

			if (toggle) {
				setClasses(
					toggle,
					['border-cream/30', 'text-cream', 'hover:bg-cream/10'],
					['border-night/20', 'text-night', 'hover:bg-night/5', 'border-cream/30', 'text-cream', 'hover:bg-cream/10']
				);
			}

			// Logo : toujours crème sur l'en-tête sombre.
			if (logo) {
				const text = '#F3F1EC';
				const node = '#F3F1EC';
				logo.querySelectorAll('g > g[stroke]').forEach(function (group) { group.setAttribute('stroke', node); });
				logo.querySelectorAll('circle:not([r="5.5"])').forEach(function (circle) { circle.setAttribute('fill', node); });
				const word = logo.querySelector('tspan');
				if (word) {
					word.setAttribute('fill', text);
				}
			}
		}

		const observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				solid = alwaysSolid || !entry.isIntersecting;
			});
			render();
		}, { threshold: 0 });

		observer.observe(sentinel);

		if (isHome) {
			const ids = desktopLinks.map(function (link) { return new URL(link.href, window.location.href).hash.slice(1); }).filter(Boolean);
			const visible = {};
			const sectionObserver = new IntersectionObserver(function (entries) {
				entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
				section = ids.find(function (id) { return visible[id]; }) || null;
				render();
			}, { rootMargin: '-45% 0px -50% 0px' });
			ids.forEach(function (id) {
				const element = document.getElementById(id);
				if (element) {
					sectionObserver.observe(element);
				}
			});
		}

		render();
	}

	function initMobileMenu() {
		const root = document.querySelector('[data-mobile-menu]');
		const panel = root && root.querySelector('[data-menu-panel]');
		const trigger = document.querySelector('[data-menu-toggle]');
		const closeButtons = root ? root.querySelectorAll('[data-menu-close], [data-menu-backdrop]') : [];

		if (!root || !panel || !trigger) {
			return;
		}

		let previousOverflow = '';
		function focusableItems() {
			return Array.from(panel.querySelectorAll('a[href], button:not([disabled])'));
		}
		function closeMenu(restoreFocus) {
			root.hidden = true;
			trigger.setAttribute('aria-expanded', 'false');
			document.body.style.overflow = previousOverflow;
			if (restoreFocus) {
				trigger.focus();
			}
		}
		function openMenu() {
			previousOverflow = document.body.style.overflow;
			root.hidden = false;
			trigger.setAttribute('aria-expanded', 'true');
			focusableItems()[0]?.focus();
			document.body.style.overflow = 'hidden';
		}

		trigger.setAttribute('aria-expanded', 'false');
		trigger.addEventListener('click', openMenu);
		closeButtons.forEach(function (button) {
			button.addEventListener('click', function () { closeMenu(true); });
		});
		panel.querySelectorAll('a[href]').forEach(function (link) {
			link.addEventListener('click', function () { closeMenu(false); });
		});
		document.addEventListener('keydown', function (event) {
			if (root.hidden) {
				return;
			}
			if ('Escape' === event.key) {
				event.preventDefault();
				closeMenu(true);
				return;
			}
			if ('Tab' !== event.key) {
				return;
			}
			const items = focusableItems();
			if (!items.length) {
				return;
			}
			if (event.shiftKey && document.activeElement === items[0]) {
				event.preventDefault();
				items[items.length - 1].focus();
			} else if (!event.shiftKey && document.activeElement === items[items.length - 1]) {
				event.preventDefault();
				items[0].focus();
			}
		});
	}

	function initReferenceAnimations() {
		document.documentElement.classList.add('reference-js');
		const reveals = document.querySelectorAll('[data-reference-reveal], .wlb-reveal');
		reveals.forEach(function (element, index) {
			element.style.setProperty('--reference-reveal-delay', (index % 4) * 80 + 'ms');
		});

		if (reducedMotion || !('IntersectionObserver' in window)) {
			reveals.forEach(function (element) { element.classList.add('reference-visible'); });
			return;
		}

		const observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('reference-visible');
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: 0.2 });
		reveals.forEach(function (element) { observer.observe(element); });
	}

	function initPricingTabs() {
		document.querySelectorAll('[role="tablist"]').forEach(function (tablist) {
			const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
			if (!tabs.length) {
				return;
			}
			function select(tab, moveFocus) {
				tabs.forEach(function (item) {
					const active = item === tab;
					item.setAttribute('aria-selected', active ? 'true' : 'false');
					item.tabIndex = active ? 0 : -1;
					const panel = document.getElementById(item.getAttribute('aria-controls'));
					if (panel) {
						panel.hidden = !active;
						panel.classList.remove('wlb-tab-hidden');
					}
					const indicator = item.querySelector('[aria-hidden="true"]');
					if (indicator && indicator.classList.contains('absolute')) {
						indicator.hidden = !active;
					}
					item.classList.toggle('text-cream', active);
					item.classList.toggle('text-muted', !active);
				});
				if (moveFocus) {
					tab.focus();
				}
			}
			// Les panneaux sont des groupes de blocs modifiables : rôle et liaison ajoutés ici.
			tabs.forEach(function (tab) {
				const panel = document.getElementById(tab.getAttribute('aria-controls'));
				if (panel) {
					panel.setAttribute('role', 'tabpanel');
					panel.setAttribute('aria-labelledby', tab.id);
				}
			});
			select(tabs.find(function (tab) { return 'true' === tab.getAttribute('aria-selected'); }) || tabs[0], false);
			tabs.forEach(function (tab, index) {
				tab.addEventListener('click', function () { select(tab, false); });
				tab.addEventListener('keydown', function (event) {
					let next = index;
					if ('ArrowRight' === event.key) next = (index + 1) % tabs.length;
					if ('ArrowLeft' === event.key) next = (index - 1 + tabs.length) % tabs.length;
					if ('Home' === event.key) next = 0;
					if ('End' === event.key) next = tabs.length - 1;
					if (next !== index) {
						event.preventDefault();
						select(tabs[next], true);
					}
				});
			});
		});
	}

	function initContactSettings() {
		const settings = window.weloobeaiSettings || {};
		const contacts = settings.contacts || {};
		document.querySelectorAll('[data-weloobeai-contact]').forEach(function (link) {
			const key = link.dataset.weloobeaiContact;
			const value = String(contacts[key] || '');
			if (!value || value.includes('{{')) {
				link.removeAttribute('href');
				link.removeAttribute('target');
				link.removeAttribute('rel');
				return;
			}

			const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
			let node;
			while ((node = walker.nextNode())) {
				node.nodeValue = node.nodeValue.replace(/\{\{[A-Z0-9_]+\}\}/g, value);
			}

			if ('email' === key) {
				link.href = 'mailto:' + value;
			} else if ('whatsapp' === key) {
				const digits = value.replace(/\D/g, '');
				if (!digits) return;
				const oldUrl = new URL(link.href, window.location.origin);
				link.href = 'https://wa.me/' + digits + oldUrl.search;
			} else if (/^https?:\/\//i.test(value)) {
				link.href = value;
			} else {
				link.removeAttribute('href');
			}
		});
	}

	function initCustomLogo() {
		const logoUrl = String(window.weloobeaiSettings && window.weloobeaiSettings.customLogoUrl || '');
		if (!logoUrl) {
			return;
		}
		document.querySelectorAll('svg[aria-label="WELOOBEAI"]').forEach(function (logo) {
			const image = document.createElement('img');
			image.src = logoUrl;
			image.alt = 'WELOOBEAI';
			image.className = logo.getAttribute('class') || '';
			logo.replaceWith(image);
		});
	}

	function initReferenceContactForm() {
		document.querySelectorAll('[data-reference-contact-form]').forEach(function (form) {
			const helper = form.querySelector('#contact-helper');
			let status = form.querySelector('[data-reference-form-status]');
			if (!status) {
				status = document.createElement('p');
				status.dataset.referenceFormStatus = '';
				status.setAttribute('aria-live', 'polite');
				status.className = 'mt-3 text-sm text-[#a8322c]';
				if (helper) helper.insertAdjacentElement('afterend', status);
			}

			function valuesAreValid() {
				const name = form.querySelector('#contact-name');
				const message = form.querySelector('#contact-message');
				if (!name.value.trim()) {
					status.textContent = strings.nameMissing;
					name.focus();
					return false;
				}
				if (message.value.trim().length < 10) {
					status.textContent = strings.messageShort;
					message.focus();
					return false;
				}
				status.textContent = '';
				return true;
			}

			function buildMessage() {
				const name = form.querySelector('#contact-name').value.trim();
				const company = form.querySelector('#contact-company').value.trim();
				const subject = form.querySelector('#contact-subject').value;
				const details = form.querySelector('#contact-message').value.trim();
				return [strings.hello, '', strings.name + name, company ? strings.company + company : '', strings.subject + subject, '', details].filter(function (line, index, all) {
					return '' !== line || '' !== all[index - 1];
				}).join('\n');
			}

			form.addEventListener('submit', function (event) {
				event.preventDefault();
				if (!valuesAreValid()) return;
				const contacts = window.weloobeaiSettings && window.weloobeaiSettings.contacts || {};
				const digits = String(contacts.whatsapp || '').replace(/\D/g, '');
				if (!digits) {
					status.textContent = strings.whatsappMissing;
					return;
				}
				window.open('https://wa.me/' + digits + '?text=' + encodeURIComponent(buildMessage()), '_blank', 'noopener,noreferrer');
			});

			const emailButton = form.querySelector('button[type="button"]');
			if (emailButton) {
				emailButton.addEventListener('click', function () {
					if (!valuesAreValid()) return;
					const contacts = window.weloobeaiSettings && window.weloobeaiSettings.contacts || {};
					if (!contacts.email || String(contacts.email).includes('{{')) {
						status.textContent = strings.emailMissing;
						return;
					}
					window.location.href = 'mailto:' + contacts.email + '?subject=' + encodeURIComponent(strings.emailSubject) + '&body=' + encodeURIComponent(buildMessage());
				});
			}
		});
	}

	function initReveals() {
		const elements = document.querySelectorAll('.problem-item, .pillar-item, .agent-card, .roadmap-stage');

		if (!elements.length || reducedMotion || !('IntersectionObserver' in window)) {
			return;
		}

		const observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.remove('is-hidden');
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: 0.12 });

		elements.forEach(function (element, index) {
			element.setAttribute('data-reveal', '');
			element.style.transitionDelay = (index % 4) * 70 + 'ms';
			element.classList.add('is-hidden');
			observer.observe(element);
		});
	}

	function initCounters() {
		// Chiffres saisis dans l'éditeur (classe wlb-count) : valeur, préfixe et suffixe lus dans le texte.
		document.querySelectorAll('.wlb-count:not([data-count])').forEach(function (element) {
			const match = element.textContent.trim().match(/^([^0-9]*)([0-9](?:[0-9.,\s  ]*[0-9])?)(.*)$/);
			if (!match) {
				return;
			}
			element.dataset.count = match[2].replace(/[^0-9]/g, '');
			element.dataset.prefix = match[1];
			element.dataset.suffix = match[3];
		});
		const counters = document.querySelectorAll('[data-count]');

		if (!counters.length || !('IntersectionObserver' in window)) {
			return;
		}

		const format = new Intl.NumberFormat(strings.locale);
		const observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) {
					return;
				}

				const element = entry.target;
				const target = Number(element.dataset.count);
				const prefix = element.dataset.prefix || '';
				const suffix = element.dataset.suffix || '';
				observer.unobserve(element);

				if (reducedMotion) {
					element.textContent = prefix + format.format(target) + suffix;
					return;
				}

				const start = performance.now();
			const duration = 1800;
			function update(now) {
				const progress = Math.min((now - start) / duration, 1);
				const eased = 1 - Math.pow(1 - progress, 3);
				element.textContent = prefix + format.format(Math.round(target * eased)) + suffix;
				if (progress < 1) {
					window.requestAnimationFrame(update);
				}
			}
			window.requestAnimationFrame(update);
			});
		}, { threshold: 0.5 });

		counters.forEach(function (element) {
			observer.observe(element);
		});
	}

	function initWhatsAppForms() {
		document.querySelectorAll('[data-whatsapp-form]').forEach(function (form) {
			form.addEventListener('submit', function (event) {
				event.preventDefault();
				const status = form.querySelector('.form-status');
				const phone = String(window.weloobeaiSettings && window.weloobeaiSettings.whatsapp || '').replace(/\D/g, '');

				if (!phone) {
					status.textContent = strings.whatsappMissing;
					return;
				}

				const fields = new FormData(form);
				const message = [
					strings.hello,
					strings.name + fields.get('name'),
					strings.company + fields.get('company'),
					strings.need + fields.get('need')
				].join('\n');
				const url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
				const opened = window.open(url, '_blank', 'noopener,noreferrer');

				if (!opened) {
					status.textContent = strings.popupBlocked;
					return;
				}

				status.textContent = strings.ready;
			});
		});
	}

	// Cartes : halo qui suit le curseur (variables --wlb-x / --wlb-y lues par theme-dark.css).
	function initSpotlightCards() {
		if (reducedMotion || !window.matchMedia('(hover: hover)').matches) {
			return;
		}
		const cards = Array.from(document.querySelectorAll('main .rounded-2xl[class*="border"], main li.rounded-2xl')).filter(function (card) {
			return !card.closest('.wlb-hero') && card.offsetWidth > 200;
		});
		cards.forEach(function (card) {
			card.classList.add('wlb-spot');
			card.addEventListener('pointermove', function (event) {
				const box = card.getBoundingClientRect();
				card.style.setProperty('--wlb-x', (event.clientX - box.left) + 'px');
				card.style.setProperty('--wlb-y', (event.clientY - box.top) + 'px');
			});
		});
	}

	function init() {
		initLocalPaths();
		initMenuMirror();
		initSpotlightCards();
		initContactSettings();
		initCustomLogo();
		initHeader();
		initMobileMenu();
		initReferenceAnimations();
		initPricingTabs();
		initReferenceContactForm();
		initReveals();
		initCounters();
		initWhatsAppForms();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init, { once: true });
	} else {
		init();
	}
}());