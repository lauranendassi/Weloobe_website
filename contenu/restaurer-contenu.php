<?php
/**
 * Reconstruit le site WELOOBEAI à partir du dossier contenu/ :
 * thème activé, médias du hero enregistrés, pages créées ou mises à jour, page d'accueil et réglages.
 * Peut être relancé sans risque : les pages existantes (même identifiant d'URL) sont mises à jour.
 *
 * Usage (depuis la racine WordPress) :
 *   php wp-cli.phar eval-file contenu/restaurer-contenu.php
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit( "À lancer avec WP-CLI : php wp-cli.phar eval-file contenu/restaurer-contenu.php\n" );
}

require_once ABSPATH . 'wp-admin/includes/image.php';

$site = json_decode( (string) file_get_contents( ABSPATH . 'contenu/site.json' ), true );
if ( ! is_array( $site ) ) {
	WP_CLI::error( 'contenu/site.json est introuvable ou illisible.' );
}

// 1. Thème
if ( 'weloobeai' !== get_stylesheet() ) {
	switch_theme( 'weloobeai' );
	WP_CLI::log( 'Thème WELOOBEAI activé.' );
}

// 2. Médias du hero : fichiers déjà présents dans wp-content/uploads/2026/10/, enregistrés dans la médiathèque.
$uploads = wp_get_upload_dir();
foreach ( $site['media'] as $file ) {
	$relative = '2026/10/' . $file;
	$path = $uploads['basedir'] . '/' . $relative;
	if ( ! file_exists( $path ) ) {
		WP_CLI::warning( "Fichier manquant : wp-content/uploads/$relative" );
		continue;
	}
	$existing = get_posts( array( 'post_type' => 'attachment', 'post_status' => 'inherit', 'fields' => 'ids', 'meta_key' => '_wp_attached_file', 'meta_value' => $relative ) );
	if ( $existing ) {
		continue;
	}
	$type = wp_check_filetype( $file );
	$id = wp_insert_attachment( array(
		'post_mime_type' => $type['type'],
		'post_title' => 'WELOOBEAI ' . preg_replace( '/\.[^.]+$/', '', $file ),
		'post_status' => 'inherit',
	), $path );
	wp_update_attachment_metadata( $id, wp_generate_attachment_metadata( $id, $path ) );
	WP_CLI::log( "Média enregistré : $file" );
}

// 3. Pages
foreach ( $site['pages'] as $page ) {
	$content = (string) file_get_contents( ABSPATH . 'contenu/pages/' . $page['slug'] . '.html' );
	$existing = get_page_by_path( $page['slug'], OBJECT, 'page' );
	$data = array(
		'post_type' => 'page',
		'post_status' => 'publish',
		'post_name' => $page['slug'],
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
		WP_CLI::warning( $page['slug'] . ' : ' . $id->get_error_message() );
		continue;
	}
	update_post_meta( $id, '_wp_page_template', $page['template'] ? $page['template'] : 'default' );
	WP_CLI::log( ( $existing ? 'Page mise à jour : ' : 'Page créée : ' ) . $page['slug'] );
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
