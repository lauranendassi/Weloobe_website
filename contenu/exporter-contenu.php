<?php
/**
 * Exporte le contenu du site WELOOBEAI vers le dossier contenu/ (pages + réglages publics).
 * Aucun compte, mot de passe ni coordonnée n'est exporté.
 *
 * Usage (depuis la racine WordPress) :
 *   php wp-cli.phar eval-file contenu/exporter-contenu.php
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit( "À lancer avec WP-CLI : php wp-cli.phar eval-file contenu/exporter-contenu.php\n" );
}

$dir = ABSPATH . 'contenu/pages/';
if ( ! is_dir( $dir ) ) {
	wp_mkdir_p( $dir );
}

$slugs = array( 'accueil', 'investisseurs', 'contact', 'mentions-legales' );
$index = array();

foreach ( $slugs as $order => $slug ) {
	$page = get_page_by_path( $slug, OBJECT, 'page' );
	if ( ! $page ) {
		WP_CLI::warning( "Page introuvable : $slug" );
		continue;
	}
	file_put_contents( $dir . $slug . '.html', $page->post_content );
	$index[] = array(
		'slug' => $slug,
		'title' => $page->post_title,
		'excerpt' => $page->post_excerpt,
		'template' => get_page_template_slug( $page ),
		'menu_order' => $order,
	);
	WP_CLI::log( "Page exportée : $slug" );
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
	'media' => array( 'hero-poster.jpg', 'hero.mp4', 'hero.webm', 'hero-mobile.mp4' ),
);

file_put_contents( ABSPATH . 'contenu/site.json', wp_json_encode( $site, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "\n" );
WP_CLI::success( 'Contenu exporté dans contenu/.' );
