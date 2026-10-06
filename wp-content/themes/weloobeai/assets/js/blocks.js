/**
 * Bloc « Visuel WELOOBEAI » (éditeur) : affiche un élément décoratif tel qu'il apparaît sur le site
 * (téléphone WhatsApp, aperçus des agents, graphiques, formulaire, onglets…), sans montrer de code.
 * Le contenu n'est pas modifiable ici ; le bloc peut être déplacé, dupliqué, supprimé
 * ou converti en « HTML personnalisé » pour les utilisateurs avancés.
 */
( function ( wp, settings ) {
	'use strict';

	const el = wp.element.createElement;
	const { registerBlockType, createBlock } = wp.blocks;
	const { useBlockProps, InspectorControls } = wp.blockEditor;
	const { PanelBody, Notice } = wp.components;
	const { useMemo } = wp.element;
	const contacts = ( settings && settings.contacts ) || {};

	function isSet( key ) {
		const value = String( contacts[ key ] || '' );
		return value !== '' && value.indexOf( '{{' ) === -1;
	}

	// Même règle que sur le site : coordonnées renseignées affichées, coordonnées manquantes masquées.
	function prepare( html ) {
		const doc = new window.DOMParser().parseFromString( '<body>' + html + '</body>', 'text/html' );
		doc.querySelectorAll( '[data-weloobeai-contact]' ).forEach( function ( node ) {
			if ( ! isSet( node.getAttribute( 'data-weloobeai-contact' ) ) ) {
				node.classList.add( 'wlb-contact-missing' );
			}
		} );
		let out = doc.body.innerHTML;
		Object.keys( settings.tokens || {} ).forEach( function ( key ) {
			out = out.split( settings.tokens[ key ] ).join( isSet( key ) ? contacts[ key ] : '' );
		} );
		return out;
	}

	registerBlockType( 'weloobeai/visuel', {
		apiVersion: 3,
		title: 'Visuel WELOOBEAI',
		description: 'Élément visuel du design (illustration, aperçu, formulaire, onglets). Il s’affiche comme sur le site ; son contenu se modifie dans les fichiers du thème.',
		category: 'design',
		icon: 'format-image',
		attributes: {
			content: { type: 'string', default: '' },
			label: { type: 'string', default: '' },
		},
		supports: {
			html: false,
			className: false,
			customClassName: false,
			reusable: false,
			inserter: false,
			lock: true,
		},
		__experimentalLabel: function ( attributes, context ) {
			if ( context && context.context === 'list-view' && attributes.label ) {
				return 'Visuel : ' + attributes.label;
			}
			return attributes.label || 'Visuel WELOOBEAI';
		},
		transforms: {
			to: [
				{
					type: 'block',
					blocks: [ 'core/html' ],
					transform: function ( attributes ) {
						return createBlock( 'core/html', { content: attributes.content } );
					},
				},
			],
		},
		edit: function ( props ) {
			const html = useMemo( function () {
				return prepare( props.attributes.content );
			}, [ props.attributes.content ] );
			const blockProps = useBlockProps( { className: 'wlb-visuel' } );
			return el(
				wp.element.Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: 'Visuel du design', initialOpen: true },
						el(
							Notice,
							{ status: 'info', isDismissible: false },
							'Ce visuel s’affiche exactement comme sur le site. Les coordonnées (e-mail, WhatsApp, réseaux) se règlent dans Réglages > Coordonnées WELOOBEAI. Pour modifier son code, menu ⋮ > Transformer en > HTML personnalisé.'
						)
					)
				),
				el( 'div', Object.assign( {}, blockProps, { dangerouslySetInnerHTML: { __html: html } } ) )
			);
		},
		save: function () {
			return null;
		},
	} );
	// Styles de bouton : uniquement ceux du site (Or, Contour, Vert), sans les styles génériques de WordPress.
	wp.domReady( function () {
		wp.blocks.unregisterBlockStyle( 'core/button', [ 'fill', 'outline' ] );
	} );
}( window.wp, window.weloobeaiEditor || {} ) );
