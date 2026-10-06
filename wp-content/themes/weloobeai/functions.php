<?php
/**
 * WELOOBEAI theme setup and editable contact settings.
 *
 * @package WELOOBEAI
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'WELOOBEAI_VERSION', '2.3.0' );

// Calque nuit du hero vidéo : 88 % -> 82 % sous le texte, puis 40 % à droite (contraste AA vérifié sur la vidéo).
define( 'WELOOBEAI_HERO_GRADIENT', 'linear-gradient(90deg,rgba(14,24,34,0.88) 0%,rgba(14,24,34,0.82) 55%,rgba(14,24,34,0.4) 100%)' );

function weloobeai_setup() {
	load_theme_textdomain( 'weloobeai', get_template_directory() . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'custom-logo', array( 'width' => 214, 'height' => 48, 'flex-width' => true, 'flex-height' => true ) );
	add_theme_support( 'editor-styles' );
	// L'éditeur affiche le site tel qu'il est publié (même design, même thème sombre).
	add_editor_style( array( 'assets/css/site-reference.css', 'assets/css/reference-overrides.css', 'assets/css/theme-dark.css' ) );
	// Les espacements viennent des classes du design : pas de marges automatiques de WordPress entre les blocs.
	add_theme_support( 'disable-layout-styles' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'wp-block-styles' );
	add_post_type_support( 'page', 'excerpt' );
	register_block_pattern_category( 'weloobeai', array( 'label' => __( 'WELOOBEAI', 'weloobeai' ) ) );
}
add_action( 'after_setup_theme', 'weloobeai_setup' );

function weloobeai_assets() {
	$version = WELOOBEAI_VERSION;
	wp_enqueue_style( 'weloobeai-reference', get_theme_file_uri( 'assets/css/site-reference.css' ), array(), $version );
	wp_enqueue_style( 'weloobeai-reference-overrides', get_theme_file_uri( 'assets/css/reference-overrides.css' ), array( 'weloobeai-reference' ), $version );
	wp_enqueue_style( 'weloobeai-theme-dark', get_theme_file_uri( 'assets/css/theme-dark.css' ), array( 'weloobeai-reference-overrides' ), $version );
	wp_enqueue_script( 'weloobeai-theme', get_theme_file_uri( 'assets/js/theme.js' ), array(), $version, true );
	$custom_logo_id = (int) get_theme_mod( 'custom_logo' );
	wp_localize_script( 'weloobeai-theme', 'weloobeaiSettings', array(
		'whatsapp' => weloobeai_contact_value( 'whatsapp', false ),
		'contacts' => wp_parse_args( get_option( 'weloobeai_settings', array() ), weloobeai_default_settings() ),
		'customLogoUrl' => $custom_logo_id ? wp_get_attachment_image_url( $custom_logo_id, 'full' ) : '',
		'homeUrl' => trailingslashit( home_url() ),
		'themeUrl' => get_theme_file_uri(),
	) );
}
add_action( 'wp_enqueue_scripts', 'weloobeai_assets' );

function weloobeai_meta_description() {
	if ( is_front_page() ) {
		$description = get_bloginfo( 'description', 'display' );
	} elseif ( is_page( 'investisseurs' ) ) {
		$description = "Levée de 5 000 000 XAF pour 12 mois d'opérations : résumé exécutif, modèle économique, feuille de route et profil du fondateur de WELOOBEAI.";
	} elseif ( is_page( 'contact' ) ) {
		$description = 'Contactez WELOOBEAI par WhatsApp ou par e-mail : agents IA, abonnements, formations, investissement ou co-fondation.';
	} else {
		$description = get_the_excerpt();
	}
	if ( $description ) {
		printf( "\n<meta name=\"description\" content=\"%s\">\n", esc_attr( wp_strip_all_tags( $description ) ) );
	}
}
add_action( 'wp_head', 'weloobeai_meta_description', 1 );

function weloobeai_default_settings() {
	return array(
		'email' => '{{EMAIL}}',
		'whatsapp' => '{{NUMERO_WHATSAPP}}',
		'linkedin' => '{{LINKEDIN_HERVE}}',
		'linkedin_company' => '{{LINKEDIN_WELOOBEAI}}',
		'instagram' => '{{INSTAGRAM_WELOOBEAI}}',
		'facebook' => '{{FACEBOOK_WELOOBEAI}}',
	);
}

function weloobeai_contact_value( $key, $escape = true ) {
	$settings = wp_parse_args( get_option( 'weloobeai_settings', array() ), weloobeai_default_settings() );
	$value = isset( $settings[ $key ] ) ? trim( (string) $settings[ $key ] ) : '';
	return $escape ? esc_html( $value ) : $value;
}

function weloobeai_sanitize_settings( $input ) {
	$defaults = weloobeai_default_settings();
	$output = array();
	foreach ( $defaults as $key => $default ) {
		$value = isset( $input[ $key ] ) ? trim( (string) $input[ $key ] ) : '';
		$output[ $key ] = 'email' === $key ? sanitize_email( $value ) : sanitize_text_field( $value );
	}
	return $output;
}

function weloobeai_contact_shortcode( $attributes ) {
	$attributes = shortcode_atts( array( 'key' => 'email', 'label' => '' ), $attributes, 'weloobeai_contact' );
	$allowed = array( 'email', 'whatsapp', 'linkedin', 'instagram', 'facebook' );
	if ( ! in_array( $attributes['key'], $allowed, true ) ) {
		return '';
	}
	$value = weloobeai_contact_value( $attributes['key'], false );
	if ( '' === $value || false !== strpos( $value, '{{' ) ) {
		// Coordonnée pas encore renseignée : renvoie vers la page Contact plutôt que d'afficher un repère {{…}}.
		return sprintf( '<a href="%s">notre page Contact</a>', esc_url( home_url( '/contact/' ) ) );
	}
	$href = $value;
	if ( 'email' === $attributes['key'] ) {
		$href = 'mailto:' . sanitize_email( $value );
	} elseif ( 'whatsapp' === $attributes['key'] ) {
		$href = 'https://wa.me/' . preg_replace( '/\D+/', '', $value );
	}
	$label = '' !== $attributes['label'] ? $attributes['label'] : $value;
	return sprintf( '<a href="%s">%s</a>', esc_url( $href ), esc_html( $label ) );
}
add_shortcode( 'weloobeai_contact', 'weloobeai_contact_shortcode' );

function weloobeai_pre_document_title( $title ) {
	if ( is_front_page() ) {
		return get_bloginfo( 'name' ) . ' | Agence IA & transformation digitale au Cameroun';
	}
	if ( is_page( 'investisseurs' ) ) {
		return 'Dossier investisseur | ' . get_bloginfo( 'name' );
	}
	if ( is_singular() ) {
		return get_the_title() . ' | ' . get_bloginfo( 'name' );
	}
	return get_bloginfo( 'name' );
}
add_filter( 'pre_get_document_title', 'weloobeai_pre_document_title' );

function weloobeai_logo_shortcode() {
	$home = esc_url( home_url( '/' ) );
	$theme = esc_url( get_theme_file_uri() );
	$custom_logo_id = (int) get_theme_mod( 'custom_logo' );
	$custom_logo = $custom_logo_id ? wp_get_attachment_image_url( $custom_logo_id, 'full' ) : false;
	$light_logo = $custom_logo ? '<img class="logo-on-light" src="' . esc_url( $custom_logo ) . '" alt="">' : '<img class="logo-on-light" src="' . $theme . '/assets/images/logo.svg" alt="">';
	return '<a class="site-brand" href="' . $home . '" aria-label="WELOOBEAI, accueil"><img class="logo-on-dark" src="' . $theme . '/assets/images/logo-light.svg" alt="WELOOBEAI">' . $light_logo . '</a>';
}
add_shortcode( 'weloobeai_logo', 'weloobeai_logo_shortcode' );

function weloobeai_settings_menu() {
	add_options_page( __( 'Coordonnées WELOOBEAI', 'weloobeai' ), __( 'Coordonnées WELOOBEAI', 'weloobeai' ), 'manage_options', 'weloobeai-settings', 'weloobeai_settings_page' );
}
add_action( 'admin_menu', 'weloobeai_settings_menu' );

function weloobeai_register_settings() {
	register_setting( 'weloobeai_settings_group', 'weloobeai_settings', array( 'type' => 'array', 'sanitize_callback' => 'weloobeai_sanitize_settings', 'default' => weloobeai_default_settings() ) );
}
add_action( 'admin_init', 'weloobeai_register_settings' );

function weloobeai_settings_page() {
	$fields = array(
		'email' => __( 'Adresse e-mail', 'weloobeai' ),
		'whatsapp' => __( 'WhatsApp (format international)', 'weloobeai' ),
		'linkedin' => __( 'LinkedIn du fondateur', 'weloobeai' ),
		'linkedin_company' => __( 'LinkedIn WELOOBEAI', 'weloobeai' ),
		'instagram' => __( 'Instagram WELOOBEAI', 'weloobeai' ),
		'facebook' => __( 'Facebook WELOOBEAI', 'weloobeai' ),
	);
	$settings = wp_parse_args( get_option( 'weloobeai_settings', array() ), weloobeai_default_settings() );
	?>
	<div class="wrap">
		<h1><?php esc_html_e( 'Coordonnées WELOOBEAI', 'weloobeai' ); ?></h1>
		<form action="options.php" method="post">
			<?php settings_fields( 'weloobeai_settings_group' ); ?>
			<table class="form-table"><tbody>
				<?php foreach ( $fields as $key => $label ) : ?>
					<tr><th scope="row"><label for="weloobeai-<?php echo esc_attr( $key ); ?>"><?php echo esc_html( $label ); ?></label></th><td><input class="regular-text" id="weloobeai-<?php echo esc_attr( $key ); ?>" name="weloobeai_settings[<?php echo esc_attr( $key ); ?>]" value="<?php echo esc_attr( $settings[ $key ] ); ?>"></td></tr>
				<?php endforeach; ?>
			</tbody></table>
			<?php submit_button(); ?>
		</form>
	</div>
	<?php
}

function weloobeai_create_site_pages() {
	$pages = array(
		'Accueil' => 'front-page',
		'Investisseurs' => 'investisseurs',
		'Contact' => 'contact',
		'Mentions légales' => 'legal',
	);
	$page_ids = array();
	foreach ( $pages as $title => $pattern ) {
		$existing = get_page_by_path( sanitize_title( $title ) );
		if ( $existing ) {
			$page_ids[ $pattern ] = $existing->ID;
			continue;
		}
		$content = '';
		if ( 'front-page' !== $pattern ) {
			$pattern_file = get_theme_file_path( 'patterns/' . sanitize_file_name( $pattern ) . '.php' );
			if ( file_exists( $pattern_file ) ) {
				ob_start();
				include $pattern_file;
				$content = ob_get_clean();
				$content = preg_replace( '/^.*?\?>\s*/s', '', $content, 1 );
			}
		}
		$page_ids[ $pattern ] = wp_insert_post( array(
			'post_type' => 'page',
			'post_status' => 'publish',
			'post_title' => $title,
			'post_name' => 'Accueil' === $title ? 'accueil' : sanitize_title( $title ),
			'post_content' => $content,
		) );
	}
	if ( ! empty( $page_ids['front-page'] ) ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $page_ids['front-page'] );
	}
	update_option( 'timezone_string', 'Africa/Douala' );
	update_option( 'WPLANG', 'fr_FR' );
	update_option( 'blogname', 'WELOOBEAI' );
	update_option( 'blogdescription', 'Agence IA & transformation digitale pour les PME camerounaises.' );
	update_option( 'permalink_structure', '/%postname%/' );
	flush_rewrite_rules();
	foreach ( array( 'hello-world', 'sample-page' ) as $slug ) {
		$demo = get_page_by_path( $slug, OBJECT, array( 'post', 'page' ) );
		if ( $demo ) {
			wp_delete_post( $demo->ID, true );
		}
	}
}
add_action( 'after_switch_theme', 'weloobeai_create_site_pages' );

/**
 * Médias du hero vidéo, retrouvés dans la médiathèque d'après leur nom de fichier.
 */
function weloobeai_hero_media() {
	$find = function ( $filename ) {
		$ids = get_posts( array(
			'post_type' => 'attachment',
			'post_status' => 'inherit',
			'posts_per_page' => 1,
			'fields' => 'ids',
			'orderby' => 'ID',
			'order' => 'DESC',
			'meta_query' => array( array( 'key' => '_wp_attached_file', 'value' => '/' . $filename, 'compare' => 'LIKE' ) ),
		) );
		return $ids ? (int) $ids[0] : 0;
	};
	$video_id = $find( 'hero.mp4' );
	$poster_id = $find( 'hero-poster.jpg' );
	return array(
		'video_id' => $video_id,
		'video' => $video_id ? wp_get_attachment_url( $video_id ) : '',
		'poster' => $poster_id ? wp_get_attachment_url( $poster_id ) : '',
	);
}

/**
 * Variantes d'une vidéo de la médiathèque : « nom.webm » et « nom-mobile.mp4 » placées à côté de « nom.mp4 ».
 * Si la vidéo est remplacée par un fichier sans variantes, seule la vidéo choisie est utilisée.
 */
function weloobeai_video_variants( $url ) {
	$variants = array( 'webm' => '', 'mobile' => '' );
	$uploads = wp_get_upload_dir();
	if ( ! $url || 0 !== strpos( $url, $uploads['baseurl'] ) ) {
		return $variants;
	}
	$relative = substr( $url, strlen( $uploads['baseurl'] ) );
	$base = preg_replace( '/\.mp4$/i', '', $relative );
	if ( $base === $relative ) {
		return $variants;
	}
	foreach ( array( 'webm' => $base . '.webm', 'mobile' => $base . '-mobile.mp4' ) as $key => $candidate ) {
		if ( file_exists( $uploads['basedir'] . $candidate ) ) {
			$variants[ $key ] = $uploads['baseurl'] . $candidate;
		}
	}
	return $variants;
}

/**
 * Front : les couvertures vidéo .wlb-video-hero (hero d'accueil et partie « page-hero ») ne chargent pas
 * la vidéo d'office. Le poster s'affiche tout de suite ; assets/js/video-hero.js choisit ensuite la source
 * (WebM, MP4 ou mobile) ou garde le poster seul. Le script n'est chargé que sur les pages qui en ont une.
 */
function weloobeai_render_video_cover( $block_content, $block ) {
	$class = $block['attrs']['className'] ?? '';
	if ( is_admin() || ! preg_match( '/\b(wlb-video-hero|weloobeai-hero-cover)\b/', $class ) ) {
		return $block_content;
	}
	$tags = new WP_HTML_Tag_Processor( $block_content );
	if ( $tags->next_tag( 'section' ) ) {
		if ( false !== strpos( $class, 'weloobeai-hero-cover' ) ) {
			$tags->set_attribute( 'aria-labelledby', 'hero-title' );
		}
		$tags->set_attribute( 'data-hero-video', '' );
	}
	$has_video = false;
	if ( $tags->next_tag( array( 'tag_name' => 'video', 'class_name' => 'wp-block-cover__video-background' ) ) ) {
		$src = weloobeai_current_upload_url( (string) $tags->get_attribute( 'src' ) );
		$poster = weloobeai_current_upload_url( (string) $tags->get_attribute( 'poster' ) );
		// Thème déplacé sur un autre site : si le fichier enregistré dans le bloc n'existe pas, on reprend la vidéo de la médiathèque.
		if ( ! weloobeai_local_upload_exists( $src ) ) {
			$media = weloobeai_hero_media();
			if ( $media['video'] ) {
				$src = $media['video'];
				$poster = $media['poster'] ? $media['poster'] : $poster;
			}
		}
		$variants = weloobeai_video_variants( $src );
		$tags->remove_attribute( 'src' );
		$tags->remove_attribute( 'autoplay' );
		$tags->set_attribute( 'preload', 'metadata' );
		$tags->set_attribute( 'aria-hidden', 'true' );
		$tags->set_attribute( 'data-src', $src );
		if ( $poster ) {
			$tags->set_attribute( 'poster', $poster );
			weloobeai_hero_poster( $poster );
		}
		if ( $variants['webm'] ) {
			$tags->set_attribute( 'data-src-webm', $variants['webm'] );
		}
		if ( $variants['mobile'] ) {
			$tags->set_attribute( 'data-src-mobile', $variants['mobile'] );
		}
		$has_video = '' !== $src;
	}
	$block_content = $tags->get_updated_html();
	if ( $has_video ) {
		wp_enqueue_script( 'weloobeai-video-hero', get_theme_file_uri( 'assets/js/video-hero.js' ), array(), WELOOBEAI_VERSION, array( 'in_footer' => true, 'strategy' => 'defer' ) );
		$button = '<button type="button" class="weloobeai-hero-toggle" data-hero-toggle hidden aria-label="Mettre la vidéo en pause">'
			. '<svg class="weloobeai-hero-toggle__pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'
			. '<svg class="weloobeai-hero-toggle__play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z"/></svg>'
			. '</button>';
		$position = strrpos( $block_content, '</section>' );
		if ( false !== $position ) {
			$block_content = substr_replace( $block_content, $button, $position, 0 );
		}
	}
	return $block_content;
}
add_filter( 'render_block_core/cover', 'weloobeai_render_video_cover', 10, 2 );

/**
 * Ramène une URL de la médiathèque enregistrée sous une autre adresse (ex. http://localhost/wordpress)
 * à l'adresse courante du site (ex. tunnel HTTPS), pour retrouver les variantes WebM et mobile.
 */
function weloobeai_current_upload_url( $url ) {
	$uploads = wp_get_upload_dir();
	$path = (string) wp_parse_url( $url, PHP_URL_PATH );
	$base_path = (string) wp_parse_url( $uploads['baseurl'], PHP_URL_PATH );
	if ( '' === $path || '' === $base_path || 0 !== strpos( $path, $base_path . '/' ) ) {
		return $url;
	}
	return $uploads['baseurl'] . substr( $path, strlen( $base_path ) );
}

function weloobeai_local_upload_exists( $url ) {
	$uploads = wp_get_upload_dir();
	if ( ! $url || 0 !== strpos( $url, $uploads['baseurl'] ) ) {
		return '' !== $url;
	}
	return file_exists( $uploads['basedir'] . substr( $url, strlen( $uploads['baseurl'] ) ) );
}

/**
 * Mémorise le poster du premier hero vidéo rendu, pour le précharger dans le <head>
 * (dans un thème bloc, le modèle est rendu avant wp_head).
 */
function weloobeai_hero_poster( $url = null ) {
	static $poster = '';
	if ( null !== $url && '' === $poster ) {
		$poster = $url;
	}
	return $poster;
}

function weloobeai_preload_hero_poster() {
	$poster = weloobeai_hero_poster();
	if ( $poster ) {
		printf( "<link rel=\"preload\" as=\"image\" href=\"%s\" fetchpriority=\"high\">\n", esc_url( $poster ) );
	}
}
add_action( 'wp_head', 'weloobeai_preload_hero_poster', 2 );

/**
 * Hero de page : sur une 404 ou une archive, le titre et le sous-titre ne viennent pas d'une publication.
 * Le sous-titre n'affiche que l'extrait saisi à la main (jamais un extrait généré depuis le contenu).
 */
function weloobeai_page_hero_title( $block_content, $block ) {
	if ( false === strpos( $block['attrs']['className'] ?? '', 'wlb-page-hero__title' ) ) {
		return $block_content;
	}
	$title = '';
	if ( is_404() ) {
		$title = 'Page introuvable';
	} elseif ( is_search() ) {
		$title = sprintf( 'Résultats pour « %s »', get_search_query() );
	} elseif ( is_archive() ) {
		$title = wp_strip_all_tags( get_the_archive_title() );
	} elseif ( is_home() ) {
		$posts_page = (int) get_option( 'page_for_posts' );
		$title = $posts_page ? get_the_title( $posts_page ) : 'Actualités';
	}
	if ( '' === $title ) {
		return $block_content;
	}
	return '<h1 class="wp-block-post-title wlb-page-hero__title">' . esc_html( $title ) . '</h1>';
}
add_filter( 'render_block_core/post-title', 'weloobeai_page_hero_title', 10, 2 );

function weloobeai_page_hero_excerpt( $block_content, $block ) {
	if ( false === strpos( $block['attrs']['className'] ?? '', 'wlb-page-hero__excerpt' ) ) {
		return $block_content;
	}
	$text = null;
	if ( is_404() ) {
		$text = "Cette page n'existe pas ou a été déplacée.";
	} elseif ( is_archive() ) {
		$text = wp_strip_all_tags( get_the_archive_description() );
	} elseif ( is_home() || is_search() ) {
		$text = '';
	} elseif ( ! has_excerpt() ) {
		return '';
	}
	if ( null === $text ) {
		return $block_content;
	}
	return '' === $text ? '' : '<div class="wp-block-post-excerpt wlb-page-hero__excerpt"><p class="wp-block-post-excerpt__excerpt">' . esc_html( $text ) . '</p></div>';
}
add_filter( 'render_block_core/post-excerpt', 'weloobeai_page_hero_excerpt', 10, 2 );

/**
 * Modèle « Page sans hero vidéo » : en-tête opaque dès le haut de page.
 */
function weloobeai_body_class( $classes ) {
	if ( is_page() && 'page-no-hero' === get_page_template_slug() ) {
		$classes[] = 'wlb-solid-header';
	}
	return $classes;
}
add_filter( 'body_class', 'weloobeai_body_class' );

/**
 * Elementor : Satoshi et Quattrocento Sans sont auto-hébergées par le thème (site-reference.css).
 * Déclarées comme polices locales, elles ne sont jamais demandées à Google Fonts.
 */
function weloobeai_elementor_local_fonts( $fonts ) {
	$fonts['Satoshi'] = 'system';
	$fonts['Quattrocento Sans'] = 'system';
	return $fonts;
}
add_filter( 'elementor/fonts/additional_fonts', 'weloobeai_elementor_local_fonts' );
add_filter( 'elementor/frontend/print_google_fonts', '__return_false' );

/**
 * Elementor : pas de Font Awesome ni d'eicons pour les visiteurs sur les pages construites avec Elementor
 * (les icônes sont rendues en SVG en ligne) ; l'éditeur et la barre d'administration gardent leurs icônes.
 */
function weloobeai_elementor_trim_assets() {
	if ( is_user_logged_in() ) {
		return;
	}
	foreach ( array( 'elementor-icons', 'font-awesome', 'elementor-icons-shared-0', 'elementor-icons-fa-solid', 'elementor-icons-fa-regular', 'elementor-icons-fa-brands' ) as $handle ) {
		wp_dequeue_style( $handle );
	}
}
add_action( 'wp_enqueue_scripts', 'weloobeai_elementor_trim_assets', 100 );

/**
 * Coordonnées dans les blocs HTML du thème (en-tête, pied de page, sections) :
 * renseignées dans Réglages > Coordonnées WELOOBEAI, elles remplacent les repères {{…}} et reçoivent le bon lien ;
 * non renseignées, l'élément est marqué « wlb-contact-missing » et masqué (aucun {{…}} visible).
 */
function weloobeai_contact_tokens() {
	return array(
		'email' => '{{EMAIL}}',
		'whatsapp' => '{{NUMERO_WHATSAPP}}',
		'linkedin' => '{{LINKEDIN_HERVE}}',
		'linkedin_company' => '{{LINKEDIN_WELOOBEAI}}',
		'instagram' => '{{INSTAGRAM_WELOOBEAI}}',
		'facebook' => '{{FACEBOOK_WELOOBEAI}}',
	);
}

function weloobeai_contact_is_set( $key ) {
	$value = weloobeai_contact_value( $key, false );
	return '' !== $value && false === strpos( $value, '{{' );
}

function weloobeai_contact_href( $key, $current_href = '' ) {
	$value = weloobeai_contact_value( $key, false );
	if ( 'email' === $key ) {
		return 'mailto:' . sanitize_email( $value );
	}
	if ( 'whatsapp' === $key ) {
		$query = (string) wp_parse_url( html_entity_decode( $current_href ), PHP_URL_QUERY );
		return 'https://wa.me/' . preg_replace( '/\D+/', '', $value ) . ( $query ? '?' . $query : '' );
	}
	return $value;
}

function weloobeai_render_contacts( $block_content ) {
	if ( is_admin() || false === strpos( $block_content, 'data-weloobeai-contact' ) && false === strpos( $block_content, '{{' ) ) {
		return $block_content;
	}
	$tags = new WP_HTML_Tag_Processor( $block_content );
	while ( $tags->next_tag() ) {
		$key = $tags->get_attribute( 'data-weloobeai-contact' );
		if ( ! is_string( $key ) ) {
			continue;
		}
		if ( weloobeai_contact_is_set( $key ) ) {
			$tags->set_attribute( 'href', weloobeai_contact_href( $key, (string) $tags->get_attribute( 'href' ) ) );
		} else {
			$tags->add_class( 'wlb-contact-missing' );
			$tags->remove_attribute( 'href' );
			$tags->set_attribute( 'aria-hidden', 'true' );
			$tags->set_attribute( 'tabindex', '-1' );
		}
	}
	$block_content = $tags->get_updated_html();
	foreach ( weloobeai_contact_tokens() as $key => $token ) {
		$block_content = str_replace( $token, weloobeai_contact_is_set( $key ) ? esc_html( weloobeai_contact_value( $key, false ) ) : '', $block_content );
	}
	return $block_content;
}
// Les coordonnées peuvent se trouver dans un bloc HTML ou dans un texte modifiable (paragraphe, titre, liste).
foreach ( array( 'core/html', 'core/paragraph', 'core/heading', 'core/list-item' ) as $weloobeai_block ) {
	add_filter( 'render_block_' . $weloobeai_block, 'weloobeai_render_contacts' );
}
unset( $weloobeai_block );

/**
 * Bloc « Visuel WELOOBEAI » : éléments décoratifs du design (illustrations, aperçus, onglets, formulaire).
 * Sur le site, il produit exactement le HTML enregistré (avec les coordonnées appliquées) ;
 * dans l'éditeur, il s'affiche comme sur le site, sans code (assets/js/blocks.js).
 */
function weloobeai_register_blocks() {
	wp_register_script( 'weloobeai-blocks', get_theme_file_uri( 'assets/js/blocks.js' ), array( 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-element', 'wp-dom-ready' ), WELOOBEAI_VERSION, true );
	wp_add_inline_script(
		'weloobeai-blocks',
		'window.weloobeaiEditor = ' . wp_json_encode( array(
			'contacts' => wp_parse_args( get_option( 'weloobeai_settings', array() ), weloobeai_default_settings() ),
			'tokens' => weloobeai_contact_tokens(),
		) ) . ';',
		'before'
	);
	register_block_type( 'weloobeai/visuel', array(
		'api_version' => 3,
		'editor_script_handles' => array( 'weloobeai-blocks' ),
		'attributes' => array(
			'content' => array( 'type' => 'string', 'default' => '' ),
			'label' => array( 'type' => 'string', 'default' => '' ),
		),
		'supports' => array( 'html' => false, 'className' => false, 'customClassName' => false, 'reusable' => false, 'inserter' => false, 'lock' => true ),
		'render_callback' => function ( $attributes ) {
			return weloobeai_render_contacts( (string) ( $attributes['content'] ?? '' ) );
		},
	) );
}
add_action( 'init', 'weloobeai_register_blocks' );

/**
 * Éditeur : styles propres à l'édition (positionnements, titre de page, visuels).
 */
function weloobeai_editor_styles() {
	add_editor_style( 'assets/css/editor.css' );
}
add_action( 'after_setup_theme', 'weloobeai_editor_styles', 20 );

/**
 * Pages construites avec les blocs du thème : le bouton « Modifier avec Elementor » est masqué,
 * car ouvrir ces pages avec Elementor effacerait leur contenu.
 */
function weloobeai_hide_elementor_switch() {
	$post = get_post();
	if ( ! $post || 'page' !== $post->post_type ) {
		return;
	}
	if ( 'builder' === get_post_meta( $post->ID, '_elementor_edit_mode', true ) || 'pleine-largeur-elementor' === get_page_template_slug( $post ) ) {
		return;
	}
	wp_add_inline_style( 'wp-edit-blocks', '#elementor-switch-mode, #elementor-switch-mode-button, .elementor-switch-mode-button, #elementor-editor-button { display: none !important; }' );
}
add_action( 'enqueue_block_editor_assets', 'weloobeai_hide_elementor_switch', 100 );

/**
 * Styles au choix dans l'éditeur (panneau « Styles » du bloc) : boutons et listes aux couleurs WELOOBEAI.
 */
function weloobeai_block_styles() {
	foreach ( array( 'wlb-gold' => 'Or', 'wlb-ghost' => 'Contour', 'wlb-green' => 'Vert' ) as $name => $label ) {
		register_block_style( 'core/button', array( 'name' => $name, 'label' => $label, 'is_default' => 'wlb-gold' === $name ) );
	}
	foreach ( array( 'wlb-check' => 'Coches', 'wlb-dash' => 'Tirets', 'wlb-tags' => 'Étiquettes' ) as $name => $label ) {
		register_block_style( 'core/list', array( 'name' => $name, 'label' => $label ) );
	}
	// Ancienne version de la page Investisseurs : retirée de la bibliothèque pour éviter les doublons.
	unregister_block_pattern( 'weloobeai/investors' );
}
add_action( 'init', 'weloobeai_block_styles', 20 );
