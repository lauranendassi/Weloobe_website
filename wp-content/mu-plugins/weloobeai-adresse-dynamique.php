<?php
/**
 * Plugin Name: WELOOBEAI – adresse dynamique
 * Description: Quand le site est consulté par une autre adresse que localhost (tunnel Cloudflare), remplace dans la page générée les URL absolues http://localhost/wordpress par l'adresse courante. Ne modifie pas la base de données.
 */

if ( ! defined( 'ABSPATH' ) || ( defined( 'WP_CLI' ) && WP_CLI ) || wp_doing_cron() ) {
	return;
}

function weloobeai_adresse_courante_active() {
	$host = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( $_SERVER['HTTP_HOST'] ) : '';
	return '' !== $host && ! preg_match( '/^(localhost|127\.0\.0\.1)(:[0-9]+)?$/', $host );
}

if ( weloobeai_adresse_courante_active() ) {
	ob_start(
		function ( $html ) {
			$from = 'http://localhost/wordpress';
			$to = untrailingslashit( home_url() );
			if ( '' === $html || $to === $from ) {
				return $html;
			}
			return str_replace(
				array( $from, str_replace( '/', '\/', $from ), rawurlencode( $from ), '//localhost/wordpress' ),
				array( $to, str_replace( '/', '\/', $to ), rawurlencode( $to ), preg_replace( '#^https?:#', '', $to ) ),
				$html
			);
		}
	);
}
