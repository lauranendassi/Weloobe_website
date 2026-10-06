<?php
// À coller dans wp-config.php, juste avant la ligne « That's all, stop editing! ».
// (Extrait sans identifiants : wp-config.php lui-même n'est jamais mis dans le dépôt.)

/*
 * WELOOBEAI : adresse du site selon la requête (localhost ou tunnel Cloudflare temporaire).
 * Seuls localhost, 127.0.0.1 et *.trycloudflare.com sont acceptés ; tout autre Host retombe sur localhost.
 * HTTPS est détecté via l'en-tête X-Forwarded-Proto ajouté par le tunnel.
 */
if ( isset( $_SERVER['HTTP_X_FORWARDED_PROTO'] ) && 'https' === strtolower( $_SERVER['HTTP_X_FORWARDED_PROTO'] ) ) {
	$_SERVER['HTTPS'] = 'on';
	$_SERVER['SERVER_PORT'] = 443;
}
$weloobeai_host = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( $_SERVER['HTTP_HOST'] ) : 'localhost';
if ( ! preg_match( '/^(localhost|127\.0\.0\.1|[a-z0-9-]+\.trycloudflare\.com)(:[0-9]{1,5})?$/', $weloobeai_host ) ) {
	$weloobeai_host = 'localhost';
}
$weloobeai_scheme = ( ! empty( $_SERVER['HTTPS'] ) && 'off' !== strtolower( $_SERVER['HTTPS'] ) ) ? 'https' : 'http';
define( 'WP_HOME', $weloobeai_scheme . '://' . $weloobeai_host . '/wordpress' );
define( 'WP_SITEURL', $weloobeai_scheme . '://' . $weloobeai_host . '/wordpress' );
unset( $weloobeai_host, $weloobeai_scheme );
