<?php
/**
 * Exporte le contenu du site WELOOBEAI vers le dossier contenu/ (pages françaises et anglaises + réglages publics).
 * Aucun compte, mot de passe ni coordonnée n'est exporté.
 *
 * Usage (depuis la racine WordPress) :
 *   php wp-cli.phar eval-file contenu/exporter-contenu.php
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit( "À lancer avec WP-CLI : php wp-cli.phar eval-file contenu/exporter-contenu.php\n" );
}

$dir = ABSPATH . 'contenu/pages/';

// Chemins des pages : français, puis anglais (la page « en » avant ses sous-pages).
$paths = array( 'accueil', 'investisseurs', 'contact', 'mentions-legales', 'en', 'en/investors', 'en/contact', 'en/legal-notice' );
$index = array();

foreach ( $paths as $order => $path ) {
	$page = get_page_by_path( $path, OBJECT, 'page' );
	if ( ! $page ) {
		WP_CLI::warning( "Page introuvable : $path" );
		continue;
	}
	wp_mkdir_p( dirname( $dir . $path . '.html' ) );
	file_put_contents( $dir . $path . '.html', $page->post_content );
	$index[] = array(
		'path' => $path,
		'title' => $page->post_title,
		'excerpt' => $page->post_excerpt,
		'template' => get_page_template_slug( $page ),
		'menu_order' => $order,
	);
	WP_CLI::log( "Page exportée : $path" );
}

$site = array(
	'pages' => $index,
	'front_page' => 'accueil',
	'options' => array(
		'blogname' => get_option( 'blogname' ),
		'blogdescription' => get_option( 'blogdescription' ),
		'permalink_structure' => get_option( 'permalink_structure' ),
		'timezone_string' => get_option( 'timezone_string' ),
		'WPLANG' => get_option( 'WPLANG' ),
		'blog_public' => (int) get_option( 'blog_public' ),
	),
);

file_put_contents( ABSPATH . 'contenu/site.json', wp_json_encode( $site, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "\n" );
WP_CLI::success( 'Contenu exporté dans contenu/.' );
