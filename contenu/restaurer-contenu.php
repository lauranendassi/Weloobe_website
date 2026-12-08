<?php
/**
 * Reconstruit le site WELOOBEAI à partir du dossier contenu/ :
 * thème activé, pages françaises et anglaises créées ou mises à jour, page d'accueil et réglages.
 * Peut être relancé sans risque : les pages existantes (même chemin d'URL) sont mises à jour.
 *
 * Usage (depuis la racine WordPress) :
 *   php wp-cli.phar eval-file contenu/restaurer-contenu.php
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit( "À lancer avec WP-CLI : php wp-cli.phar eval-file contenu/restaurer-contenu.php\n" );
}

$site = json_decode( (string) file_get_contents( ABSPATH . 'contenu/site.json' ), true );
if ( ! is_array( $site ) ) {
	WP_CLI::error( 'contenu/site.json est introuvable ou illisible.' );
}

// 1. Thème
if ( 'weloobeai' !== get_stylesheet() ) {
	switch_theme( 'weloobeai' );
	WP_CLI::log( 'Thème WELOOBEAI activé.' );
}

// 2. Anciens médias du hero vidéo (versions précédentes du site) : retirés de la médiathèque et du disque.
foreach ( array( 'hero.mp4', 'hero.webm', 'hero-mobile.mp4', 'hero-poster.jpg' ) as $file ) {
	$ids = get_posts( array( 'post_type' => 'attachment', 'post_status' => 'inherit', 'fields' => 'ids', 'posts_per_page' => -1, 'meta_key' => '_wp_attached_file', 'meta_value' => '2026/10/' . $file ) );
	foreach ( $ids as $id ) {
		wp_delete_attachment( $id, true );
		WP_CLI::log( "Média retiré : $file" );
	}
}

// 3. Pages (les pages parentes, comme « en », sont listées avant leurs sous-pages)
foreach ( $site['pages'] as $page ) {
	$path = $page['path'];
	$content = (string) file_get_contents( ABSPATH . 'contenu/pages/' . $path . '.html' );
	$existing = get_page_by_path( $path, OBJECT, 'page' );
	$parent = 0;
	if ( false !== strpos( $path, '/' ) ) {
		$parent_page = get_page_by_path( dirname( $path ), OBJECT, 'page' );
		$parent = $parent_page ? $parent_page->ID : 0;
	}
	$data = array(
		'post_type' => 'page',
		'post_status' => 'publish',
		'post_name' => basename( $path ),
		'post_parent' => $parent,
		'post_title' => $page['title'],
		'post_excerpt' => $page['excerpt'],
		'post_content' => wp_slash( $content ),
		'menu_order' => (int) $page['menu_order'],
	);
	if ( $existing ) {
		$data['ID'] = $existing->ID;
	}
	$id = wp_insert_post( $data, true );
	if ( is_wp_error( $id ) ) {
		WP_CLI::warning( $path . ' : ' . $id->get_error_message() );
		continue;
	}
	update_post_meta( $id, '_wp_page_template', $page['template'] ? $page['template'] : 'default' );
	WP_CLI::log( ( $existing ? 'Page mise à jour : ' : 'Page créée : ' ) . $path );
}

// 4. Page d'accueil et réglages
$front = get_page_by_path( $site['front_page'], OBJECT, 'page' );
if ( $front ) {
	update_option( 'show_on_front', 'page' );
	update_option( 'page_on_front', $front->ID );
}
foreach ( $site['options'] as $name => $value ) {
	update_option( $name, $value );
}
flush_rewrite_rules();

WP_CLI::success( 'Site WELOOBEAI restauré. Pensez à renseigner Réglages > Coordonnées WELOOBEAI.' );
