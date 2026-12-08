<?php
/**
 * Plugin Name: WELOOBEAI – sécurité
 * Description: Durcissement du site : XML-RPC coupé, comptes utilisateurs non énumérables, en-têtes de sécurité, éditeur de fichiers désactivé, messages de connexion neutres.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Pas de modification des fichiers PHP depuis l'administration (Apparence / Extensions > Éditeur de fichiers).
if ( ! defined( 'DISALLOW_FILE_EDIT' ) ) {
	define( 'DISALLOW_FILE_EDIT', true );
}

// XML-RPC (ancienne API, cible d'attaques par force brute et de pingbacks) : coupé, la requête est refusée.
if ( defined( 'XMLRPC_REQUEST' ) && XMLRPC_REQUEST ) {
	status_header( 403 );
	exit;
}
add_filter( 'xmlrpc_enabled', '__return_false' );
add_filter( 'xmlrpc_methods', '__return_empty_array' );
add_filter( 'pings_open', '__return_false', 20 );
add_filter(
	'wp_headers',
	function ( $headers ) {
		unset( $headers['X-Pingback'] );
		return $headers;
	}
);
remove_action( 'wp_head', 'rsd_link' );

// Version de WordPress non affichée dans le code des pages ni dans les flux.
remove_action( 'wp_head', 'wp_generator' );
add_filter( 'the_generator', '__return_empty_string' );

/**
 * Comptes utilisateurs : la liste (REST /wp/v2/users) et les archives d'auteur (?author=1)
 * ne révèlent plus les identifiants de connexion aux visiteurs non connectés.
 */
add_filter(
	'rest_endpoints',
	function ( $endpoints ) {
		if ( is_user_logged_in() ) {
			return $endpoints;
		}
		foreach ( array_keys( $endpoints ) as $route ) {
			if ( 0 === strpos( $route, '/wp/v2/users' ) ) {
				unset( $endpoints[ $route ] );
			}
		}
		return $endpoints;
	}
);

add_action(
	'template_redirect',
	function () {
		if ( is_user_logged_in() ) {
			return;
		}
		if ( is_author() || isset( $_GET['author'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			wp_safe_redirect( home_url( '/' ), 301 );
			exit;
		}
	},
	1
);

// Liens d'auteur et sitemap des utilisateurs : retirés.
add_filter( 'author_link', function () { return home_url( '/' ); } );
add_filter(
	'wp_sitemaps_add_provider',
	function ( $provider, $name ) {
		return 'users' === $name ? false : $provider;
	},
	10,
	2
);
add_filter(
	'oembed_response_data',
	function ( $data ) {
		unset( $data['author_name'], $data['author_url'] );
		return $data;
	}
);

// Connexion : même message que l'identifiant ou le mot de passe soit faux.
add_filter(
	'login_errors',
	function ( $error ) {
		global $errors;
		if ( is_wp_error( $errors ) && array_intersect( $errors->get_error_codes(), array( 'invalid_username', 'invalid_email', 'incorrect_password' ) ) ) {
			return '<strong>Erreur :</strong> identifiant ou mot de passe incorrect.';
		}
		return $error;
	}
);

// En-têtes de sécurité sur les pages du site et de l'administration.
function weloobeai_securite_entetes() {
	if ( headers_sent() ) {
		return;
	}
	header( 'X-Content-Type-Options: nosniff' );
	header( 'X-Frame-Options: SAMEORIGIN' );
	header( 'Referrer-Policy: strict-origin-when-cross-origin' );
	header( 'Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()' );
	header_remove( 'X-Powered-By' );
	if ( is_ssl() ) {
		header( 'Strict-Transport-Security: max-age=31536000' );
	}
}
add_action( 'send_headers', 'weloobeai_securite_entetes' );
add_action( 'admin_init', 'weloobeai_securite_entetes' );
add_action( 'login_init', 'weloobeai_securite_entetes' );
