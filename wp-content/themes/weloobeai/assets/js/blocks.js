/**
 * Bloc « Visuel WELOOBEAI » (éditeur) : affiche un élément décoratif tel qu'il apparaît sur le site
 * (téléphone WhatsApp, aperçus des agents, graphiques, formulaire, onglets…), sans montrer de code.
 * Bouton « Modifier » de la barre d'outils : le contenu (textes, liens, illustration) se modifie en HTML,
 * « Aperçu » réaffiche le rendu. Le bloc peut aussi être déplacé, dupliqué ou supprimé.
 */
( function ( wp, settings ) {
	'use strict';

	const el = wp.element.createElement;
	const { registerBlockType, createBlock } = wp.blocks;
	const { useBlockProps, InspectorControls, BlockControls, PlainText } = wp.blockEditor;
	const { PanelBody, Notice, TextControl, ToolbarGroup, ToolbarButton } = wp.components;
	const { useMemo, useState } = wp.element;
	const canEditCode = !! ( settings && settings.canEditCode );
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
		description: 'Élément visuel du design (illustration, aperçu, formulaire, onglets). Il s’affiche comme sur le site ; son contenu se modifie avec le bouton « Modifier » de la barre d’outils.',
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
			const [ editing, setEditing ] = useState( false );
			const blockProps = useBlockProps( { className: editing ? 'wlb-visuel wlb-visuel--code' : 'wlb-visuel' } );
			const setAttributes = props.setAttributes;
			return el(
				wp.element.Fragment,
				null,
				canEditCode && el(
					BlockControls,
					null,
					el(
						ToolbarGroup,
						null,
						el( ToolbarButton, { isPressed: editing, onClick: function () { setEditing( true ); } }, 'Modifier' ),
						el( ToolbarButton, { isPressed: ! editing, onClick: function () { setEditing( false ); } }, 'Aperçu' )
					)
				),
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: 'Visuel du design', initialOpen: true },
						el( TextControl, {
							label: 'Nom dans la vue en liste',
							value: props.attributes.label,
							onChange: function ( value ) { setAttributes( { label: value } ); },
							__nextHasNoMarginBottom: true,
							__next40pxDefaultSize: true,
						} ),
						el(
							Notice,
							{ status: 'info', isDismissible: false },
							canEditCode
								? 'Ce visuel s’affiche comme sur le site. Pour changer ses textes, liens ou illustrations : bouton « Modifier » de la barre d’outils, puis « Aperçu ». Les coordonnées (e-mail, WhatsApp, réseaux) se règlent dans Réglages > Coordonnées WELOOBEAI.'
								: 'Ce visuel s’affiche comme sur le site. Seul un administrateur peut modifier son contenu. Les coordonnées se règlent dans Réglages > Coordonnées WELOOBEAI.'
						)
					)
				),
				editing
					? el(
						'div',
						blockProps,
						el( PlainText, {
							className: 'wlb-visuel__code',
							value: props.attributes.content,
							onChange: function ( value ) { setAttributes( { content: value } ); },
							'aria-label': 'Code HTML du visuel',
						} )
					)
					: el( 'div', Object.assign( {}, blockProps, { dangerouslySetInnerHTML: { __html: html } } ) )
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
