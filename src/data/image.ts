interface WorkBase {
  /** Stable identity; never change after publication. */
  id?: string;
  alt: string;
  title: string;
  tags: string[];
  /** YYYY-MM-DD */
  date: string;
  /** false の作品はデータを残したままギャラリー表示から除外する */
  visible?: boolean;
  /** 拡大表示の下に出す説明文。省略時、Web サイトは alt を説明として使う */
  description?: string;
  /** 関連するページの URL（https）。拡大表示の説明にリンクとして出す（例: ロゴ → そのロゴのサイト） */
  link?: string;
}

export interface ImageWork extends WorkBase {
  type: 'image';
  /** src/assets/gallery/ 内のファイル名 */
  src: string;
}

export interface VideoWork extends WorkBase {
  type: 'video';
  /** サムネイルの URL */
  src: string;
  /** YouTube の動画 ID */
  videoId: string;
}

/** Web サイト。ギャラリー内の iframe でそのまま操作できる */
export interface SiteWork extends WorkBase {
  type: 'site';
  /** 埋め込む URL（https） */
  url: string;
  /**
   * サイトの画面写真（src/assets/sites/ 内のファイル名）。
   * サイトが読み込まれるまでの間に表示し、何も見えない時間を作らない。無ければタイトルを表示する
   */
  poster?: string;
}

export type ImageData = ImageWork | VideoWork | SiteWork;

export const images: ImageData[] = [
  // Cat Illustrations
  {
    src: 'image_cat_ann1.jpg',
    alt: 'Cat Ann Illustration 1',
    title: 'Ann the Cat 1',
    tags: ['猫', 'イラスト'],
    date: '2024-12-01',
    type: 'image'
  },
  {
    src: 'image_cat_ann2.jpg',
    alt: 'Cat Ann Illustration 2',
    title: 'Ann the Cat 2',
    tags: ['猫', 'イラスト'],
    date: '2024-12-02',
    type: 'image'
  },
  {
    src: 'image_cat_ann3.jpg',
    alt: 'Cat Ann Illustration 3',
    title: 'Ann the Cat 3',
    tags: ['猫', 'イラスト'],
    date: '2024-12-03',
    type: 'image'
  },
  {
    src: 'image_cat_ann6.jpg',
    alt: 'Cat Ann Illustration 6',
    title: 'Ann the Cat 6',
    tags: ['猫', 'イラスト'],
    date: '2024-12-06',
    type: 'image'
  },
  {
    src: 'image_cat_ann4.jpg',
    alt: 'Cat Ann Illustration 4',
    title: 'Ann the Cat 4',
    tags: ['猫', 'イラスト'],
    date: '2024-12-04',
    type: 'image'
  },
  {
    src: 'image_cat_ann5.jpg',
    alt: 'Cat Ann Illustration 5',
    title: 'Ann the Cat 5',
    tags: ['猫', 'イラスト', 'オリジナル'],
    date: '2024-12-05',
    type: 'image'
  },

  {
    src: 'image_cat_mona1.jpg',
    alt: 'Cat Mona Illustration',
    title: 'Mona the Cat',
    tags: ['猫', 'イラスト'],
    date: '2024-11-30',
    type: 'image'
  },

  // Character Illustrations
  {
    src: 'image_girl.jpg',
    alt: 'Girl Character Illustration',
    title: 'Girl Character',
    tags: ['イラスト', 'オリジナル'],
    date: '2024-11-25',
    type: 'image'
  },
  {
    src: 'image_girl_kisapiyo.jpg',
    alt: 'Kisapiyo Girl Illustration',
    title: 'Kisapiyo Girl',
    tags: ['イラスト'],
    date: '2024-11-24',
    type: 'image'
  },
  {
    src: 'image_illust_dragon.jpg',
    alt: 'Dragon Illustration',
    title: 'Dragon Fantasy',
    tags: ['イラスト', 'オリジナル'],
    date: '2024-11-20',
    type: 'image'
  },
  {
    src: 'image_illust_sea.jpg',
    alt: 'Sea Illustration',
    title: 'Sea Scene',
    tags: ['イラスト', 'オリジナル'],
    date: '2024-12-25',
    type: 'image'
  },
  {
    src: 'image_illust_splatoon.png',
    alt: 'Splatoon Illustration',
    title: 'Splatoon Character',
    tags: ['イラスト'],
    date: '2024-12-26',
    type: 'image'
  },
  {
    src: 'image_illust_girl2.jpg',
    alt: 'Girl Character 2',
    title: 'Girl Character 2',
    tags: ['イラスト'],
    date: '2024-11-19',
    type: 'image'
  },
  {
    src: 'image_illust_girl3.jpg',
    alt: 'Girl Character 3',
    title: 'Girl Character 3',
    tags: ['イラスト'],
    date: '2024-11-18',
    type: 'image'
  },
  {
    src: 'image_illust_girl4.jpg',
    alt: 'Girl Character 4',
    title: 'Girl Character 4',
    tags: ['イラスト'],
    date: '2024-11-17',
    type: 'image'
  },
  {
    src: 'image_illust_girl5.jpg',
    alt: 'Girl Character 5',
    title: 'Girl Character 5',
    tags: ['イラスト'],
    date: '2024-11-16',
    type: 'image'
  },
  {
    src: 'image_illust_girl6.jpg',
    alt: 'Girl Character 6',
    title: 'Girl Character 6',
    tags: ['イラスト'],
    date: '2024-11-15',
    type: 'image'
  },
  {
    src: 'image_illust_girl_miku.png',
    alt: 'Hatsune Miku Illustration',
    title: 'Hatsune Miku',
    tags: ['イラスト', 'マンガ'],
    date: '2024-11-14',
    type: 'image'
  },
  {
    src: 'image_illust_girl_raden.jpg',
    alt: 'Raden Girl Illustration',
    title: 'Raden Girl',
    tags: ['イラスト'],
    date: '2024-11-15',
    type: 'image'
  },

  // Manga/Anime Fan Art
  {
    src: 'image_manga_deku.jpg',
    alt: 'Deku Fan Art',
    title: 'Deku from My Hero Academia',
    tags: ['マンガ'],
    date: '2024-11-10',
    type: 'image'
  },
  {
    src: 'image_manga_gojo.jpg',
    alt: 'Gojo Fan Art',
    title: 'Gojo from Jujutsu Kaisen',
    tags: ['マンガ'],
    date: '2024-11-09',
    type: 'image'
  },
  {
    src: 'image_manga_horks.jpg',
    alt: 'Horks Fan Art',
    title: 'Horks Character',
    tags: ['マンガ'],
    date: '2024-11-08',
    type: 'image'
  },
  {
    src: 'image_manga_horks_2.jpg',
    alt: 'Horks Fan Art 2',
    title: 'Horks Character 2',
    tags: ['マンガ'],
    date: '2024-11-08',
    type: 'image'
  },
  {
    src: 'image_manga_illust_mizuhara.jpg',
    alt: 'Mizuhara Illustration',
    title: 'Mizuhara Character',
    tags: ['マンガ', 'イラスト'],
    date: '2024-12-27',
    type: 'image'
  },
  {
    src: 'image_manga_illust_ruka.jpg',
    alt: 'Ruka Illustration',
    title: 'Ruka Character',
    tags: ['マンガ', 'イラスト'],
    date: '2024-12-28',
    type: 'image'
  },
  {
    src: 'image_manga_illust_sterpratinum.jpg',
    alt: 'Star Platinum Illustration',
    title: 'Star Platinum Character',
    tags: ['マンガ', 'イラスト'],
    date: '2024-12-29',
    type: 'image'
  },
  {
    src: 'image_manga_illust_takagi.jpg',
    alt: 'Takagi Illustration',
    title: 'Takagi Character',
    tags: ['マンガ', 'イラスト'],
    date: '2024-12-30',
    type: 'image'
  },
  {
    src: 'image_manga_illust_tamaki.jpg',
    alt: 'Tamaki Illustration',
    title: 'Tamaki Character',
    tags: ['マンガ', 'イラスト'],
    date: '2024-12-31',
    type: 'image'
  },
  {
    src: 'image_manga_illust_zeno.jpg',
    alt: 'Zeno Illustration',
    title: 'Zeno Character',
    tags: ['マンガ', 'イラスト'],
    date: '2025-01-01',
    type: 'image'
  },
  {
    src: 'image_manga_itadori.jpg',
    alt: 'Itadori Fan Art',
    title: 'Itadori from Jujutsu Kaisen',
    tags: ['マンガ'],
    date: '2024-11-07',
    type: 'image'
  },
  {
    src: 'image_manga_nagi.jpg',
    alt: 'Nagi Fan Art',
    title: 'Nagi Character',
    tags: ['マンガ'],
    date: '2024-11-06',
    type: 'image'
  },
  {
    src: 'image_manga_shigaraki.jpg',
    alt: 'Shigaraki Fan Art',
    title: 'Shigaraki from My Hero Academia',
    tags: ['マンガ'],
    date: '2024-11-05',
    type: 'image'
  },
  {
    src: 'image_icon_astra.jpg',
    alt: 'Astra Icon',
    title: 'Astra Character Icon',
    tags: ['イラスト', 'VALORANT', 'オリジナル'],
    date: '2024-10-30',
    type: 'image'
  },
  {
    src: 'image_icon_omen.png',
    alt: 'Omen Icon',
    title: 'Omen Character Icon',
    tags: ['イラスト', 'VALORANT', '猫', 'オリジナル'],
    date: '2024-10-29',
    type: 'image'
  },

  // Hand Studies
  {
    src: 'image_hand1.jpg',
    alt: 'Hand Study 1',
    title: 'Hand Study Practice 1',
    tags: ['イラスト'],
    date: '2024-10-20',
    type: 'image'
  },
  {
    src: 'image_hand2.jpg',
    alt: 'Hand Study 2',
    title: 'Hand Study Practice 2',
    tags: ['イラスト'],
    date: '2024-10-19',
    type: 'image'
  },
  {
    src: 'image_hand3.jpg',
    alt: 'Hand Study 3',
    title: 'Hand Study Practice 3',
    tags: ['イラスト'],
    date: '2024-10-18',
    type: 'image'
  },
  {
    src: 'image_hand4.jpg',
    alt: 'Hand Study 4',
    title: 'Hand Study Practice 4',
    tags: ['イラスト'],
    date: '2024-10-17',
    type: 'image'
  },
  {
    src: 'image_hand5.jpg',
    alt: 'Hand Study 5',
    title: 'Hand Study Practice 5',
    tags: ['イラスト'],
    date: '2024-10-16',
    type: 'image'
  },
  {
    src: 'image_hand6.jpg',
    alt: 'Hand Study 6',
    title: 'Hand Study Practice 6',
    tags: ['イラスト'],
    date: '2024-10-15',
    type: 'image'
  },
  {
    src: 'image_hand7.jpg',
    alt: 'Hand Study 7',
    title: 'Hand Study Practice 7',
    tags: ['イラスト'],
    date: '2024-10-14',
    type: 'image'
  },

  // Photography
  {
    src: 'image_photo_cat_nora.jpg',
    alt: 'Cat Nora Photo',
    title: 'Nora the Cat',
    tags: ['猫', '写真'],
    date: '2024-10-10',
    type: 'image'
  },
  {
    src: 'image_photo_misc4.jpg',
    alt: 'Misc Photo 4',
    title: 'Misc Photo 4',
    tags: ['写真'],
    date: '2025-01-02',
    type: 'image'
  },
  {
    src: 'image_photo_misc6.jpg',
    alt: 'Misc Photo 6',
    title: 'Misc Photo 6',
    tags: ['写真'],
    date: '2025-01-03',
    type: 'image'
  },
  {
    src: 'image_photo_shoes.jpg',
    alt: 'Shoes Photography',
    title: 'Shoe Collection',
    tags: ['写真'],
    date: '2024-10-09',
    type: 'image'
  },
  {
    src: 'image_photo_sky1.jpg',
    alt: 'Sky Photo 1',
    title: 'Beautiful Sky 1',
    tags: ['空', '写真'],
    date: '2024-10-08',
    type: 'image'
  },
  {
    src: 'image_photo_sky2.jpg',
    alt: 'Sky Photo 2',
    title: 'Beautiful Sky 2',
    tags: ['空', '写真'],
    date: '2024-10-07',
    type: 'image'
  },
  {
    src: 'image_photo_sky3.jpg',
    alt: 'Sky Photo 3',
    title: 'Beautiful Sky 3',
    tags: ['空', '写真'],
    date: '2024-10-06',
    type: 'image'
  },
  {
    src: 'image_photo_sky4.jpg',
    alt: 'Sky Photo 4',
    title: 'Beautiful Sky 4',
    tags: ['空', '写真'],
    date: '2024-10-05',
    type: 'image'
  },
  {
    src: 'image_photo_sky5.jpg',
    alt: 'Sky Photo 5',
    title: 'Beautiful Sky 5',
    tags: ['空', '写真'],
    date: '2024-10-06',
    type: 'image'
  },
  {
    src: 'image_photo_sky6.jpg',
    alt: 'Sky Photo 6',
    title: 'Beautiful Sky 6',
    tags: ['空', '写真'],
    date: '2024-10-03',
    type: 'image'
  },
  {
    src: 'image_photo_sky7.jpg',
    alt: 'Sky Photo 7',
    title: 'Beautiful Sky 7',
    tags: ['空', '写真'],
    date: '2024-10-02',
    type: 'image'
  },

  // Logos and Generated Art
  {
    src: 'image_logo_ylab.jpg',
    alt: 'Y-Lab Logo',
    title: 'Y-Lab Brand Logo',
    tags: ['ロゴ', 'イラスト', 'オリジナル'],
    date: '2024-09-29',
    type: 'image'
  },
  {
    src: 'image_logo_shandy.jpg',
    alt: 'Shandy Logo',
    title: 'Shandy Brand Logo',
    tags: ['ロゴ', 'イラスト', 'オリジナル'],
    date: '2024-09-30',
    type: 'image'
  },
  {
    src: 'image_logo_shandy_t-shirt_head.jpg',
    alt: 'Shandy T-shirt Design Head',
    title: 'Shandy T-shirt Head Design',
    tags: ['ロゴ', 'イラスト', 'オリジナル'],
    date: '2024-09-28',
    type: 'image'
  },
  {
    src: 'image_logo_shandy_t-shirt_tail.jpg',
    alt: 'Shandy T-shirt Design Tail',
    title: 'Shandy T-shirt Tail Design',
    tags: ['ロゴ', 'イラスト', 'オリジナル'],
    date: '2024-09-27',
    type: 'image'
  },
  // 自作サイトのアプリアイコン（出典: 各サイトのリポジトリの PWA アイコン。link で対応するサイトを開ける）
  {
    src: 'image_logo_flex_railway_map.png',
    alt: 'Flex Railway Map のアプリアイコン',
    title: 'Flex Railway Map ロゴ',
    description: 'Flex Railway Map のアプリアイコン（PWA のホーム画面アイコン）として作ったロゴです．',
    link: 'https://flex-railway-map.netlify.app/',
    tags: ['ロゴ', 'オリジナル'],
    date: '2026-09-29',
    type: 'image'
  },
  {
    src: 'image_logo_memorio.png',
    alt: 'Memorio のアプリアイコン',
    title: 'Memorio ロゴ',
    description: 'Memorio のアプリアイコン（PWA のホーム画面アイコン）として作ったロゴです．',
    link: 'https://memorio3.netlify.app/',
    tags: ['ロゴ', 'オリジナル', 'AI'],
    date: '2026-09-29',
    type: 'image'
  },
  {
    src: 'image_logo_music_atlas.png',
    alt: 'Music Atlas のアプリアイコン',
    title: 'Music Atlas ロゴ',
    description: 'Music Atlas のアプリアイコン（PWA のホーム画面アイコン）として作ったロゴです．',
    link: 'https://music-atlas.netlify.app/',
    tags: ['ロゴ', 'オリジナル', 'AI'],
    date: '2026-09-28',
    type: 'image'
  },
  {
    src: 'image_logo_takus.png',
    alt: 'TAKUS のアプリアイコン',
    title: 'TAKUS ロゴ',
    description: 'TAKUS のアプリアイコン（PWA のホーム画面アイコン）として作ったロゴです．',
    link: 'https://waste-tax.netlify.app/onboarding',
    tags: ['ロゴ', 'オリジナル', 'AI'],
    date: '2026-09-28',
    type: 'image'
  },
  {
    src: 'image_logo_throw_flow_darts.png',
    alt: 'ThrowFlowDarts のアプリアイコン',
    title: 'ThrowFlowDarts ロゴ',
    description: 'ThrowFlowDarts のアプリアイコン（PWA のホーム画面アイコン）として作ったロゴです．',
    link: 'https://throw-frow-darts.netlify.app/',
    tags: ['ロゴ', 'オリジナル', 'AI'],
    date: '2026-08-11',
    type: 'image'
  },
  {
    src: 'image_logo_nodoame.png',
    alt: 'ゲーム用ポートフォリオ のアプリアイコン',
    title: 'ゲーム用ポートフォリオ ロゴ',
    description: 'ゲーム用ポートフォリオ のアプリアイコン（PWA のホーム画面アイコン）として作ったロゴです．',
    link: 'https://nodoame27181.netlify.app/',
    tags: ['ロゴ', 'オリジナル'],
    date: '2026-07-05',
    type: 'image'
  },
  {
    src: 'image_logo_valorant_point_viewer.png',
    alt: 'VALORANT Point Viewer のアプリアイコン',
    title: 'VALORANT Point Viewer ロゴ',
    description: 'VALORANT Point Viewer のアプリアイコン（PWA のホーム画面アイコン）として作ったロゴです．',
    link: 'https://valorant-point-viewer.netlify.app/',
    tags: ['ロゴ', 'オリジナル', 'AI'],
    date: '2026-05-17',
    type: 'image'
  },
  {
    src: 'image_logo_color_recommend.png',
    alt: '色相・トーン推薦アプリ のアプリアイコン',
    title: '色相・トーン推薦アプリ ロゴ',
    description: '色相・トーン推薦アプリ のアプリアイコン（PWA のホーム画面アイコン）として作ったロゴです．',
    link: 'https://color-recommend.netlify.app/',
    tags: ['ロゴ', 'オリジナル', 'AI'],
    date: '2026-02-07',
    type: 'image'
  },
  {
    src: 'image_gen1.jpg',
    alt: 'Generated Art 1',
    title: 'AI Generated Art 1',
    tags: ['ジェネラティブアート'],
    date: '2024-09-25',
    type: 'image'
  },
  {
    src: 'image_gen2.jpg',
    alt: 'Generated Art 2',
    title: 'AI Generated Art 2',
    tags: ['ジェネラティブアート'],
    date: '2024-09-24',
    type: 'image'
  },

  // YouTube Videos（VALORANT以外）
  {
    src: 'https://img.youtube.com/vi/1-tDSvjpxn4/maxresdefault.jpg',
    alt: 'YouTube Video 4',
    title: 'YouTube Video 4',
    tags: ['動画', '猫', 'イラスト', 'オリジナル'],
    date: '2024-12-05',
    type: 'video',
    videoId: '1-tDSvjpxn4'
  },
  {
    src: 'https://img.youtube.com/vi/xGOPNPI7R18/maxresdefault.jpg',
    alt: 'YouTube Video 8',
    title: 'YouTube Video 8',
    tags: ['動画', 'スノボ'],
    date: '2025-01-08',
    type: 'video',
    videoId: 'xGOPNPI7R18'
  },
  {
    src: 'https://img.youtube.com/vi/geEyOgN0SxU/maxresdefault.jpg',
    alt: 'YouTube Video 9',
    title: 'YouTube Video 9',
    tags: ['動画', 'スノボ'],
    date: '2025-01-09',
    type: 'video',
    videoId: 'geEyOgN0SxU'
  },

  // 追加アプリアイコン（既存公開プロフィールの資産）
  {
    "id": "logo:hit-flow",
    "type": "image",
    "src": "image_logo_hit-flow.svg",
    "title": "Hit Flow ロゴ",
    "alt": "Hit Flow のアプリアイコン",
    "description": "既存ランチャーのアプリアイコンデザイン。",
    "link": "https://develop.hit-flow.pages.dev/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "logo:md2d",
    "type": "image",
    "src": "image_logo_md2d.svg",
    "title": "MD2D ロゴ",
    "alt": "MD2D のアプリアイコン",
    "description": "既存のアプリアイコンデザイン。",
    "link": "https://md2d.pages.dev/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "logo:gallery-portfolio",
    "type": "image",
    "src": "image_logo_gallery-sign.png",
    "title": "ギャラリーポートフォリオ ロゴ",
    "alt": "ギャラリーポートフォリオ のアプリアイコン",
    "description": "既存ランチャーのアプリアイコンデザイン。",
    "link": "https://emar27181-gallery-portfolio.netlify.app/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "logo:portfolio",
    "type": "image",
    "src": "image_logo_portfolio.png",
    "title": "ポートフォリオ ロゴ",
    "alt": "ポートフォリオ のアプリアイコン",
    "description": "既存のアプリアイコンデザイン。",
    "link": "https://emar27181-portfolio.netlify.app/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "logo:smoke-atlas",
    "type": "image",
    "src": "image_logo_smoke-map-cigarette.svg",
    "title": "Smoke Atlas ロゴ",
    "alt": "Smoke Atlas のアプリアイコン",
    "description": "既存ランチャーのアプリアイコンデザイン。",
    "link": "https://smoke-map.netlify.app/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "logo:window-brain",
    "type": "image",
    "src": "image_logo_window-brain.svg",
    "title": "Window Brain ロゴ",
    "alt": "Window Brain のアプリアイコン",
    "description": "既存ランチャーのアプリアイコンデザイン。",
    "link": "https://window-brain.netlify.app/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "logo:pad-atras",
    "type": "image",
    "src": "image_logo_pad-atras.svg",
    "title": "PAD Atras（開発中） ロゴ",
    "alt": "PAD Atras（開発中） のアプリアイコン",
    "description": "既存ランチャーのアプリアイコンデザイン。",
    "link": "https://pad-atras.netlify.app/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "logo:lvme",
    "type": "image",
    "src": "image_logo_lvme.png",
    "title": "LVME ロゴ",
    "alt": "LVME のアプリアイコン",
    "description": "既存のアプリアイコンデザイン。",
    "link": "https://lvme-app.netlify.app/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "logo:board-game-craft",
    "type": "image",
    "src": "image_logo_board-game-craft.png",
    "title": "Board Game Craft ロゴ",
    "alt": "Board Game Craft のアプリアイコン",
    "description": "既存のアプリアイコンデザイン。",
    "link": "https://board-game-craft.netlify.app/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "logo:card-pocket",
    "type": "image",
    "src": "image_logo_card-pocket.svg",
    "title": "Card Pocket（デモ） ロゴ",
    "alt": "Card Pocket（デモ） のアプリアイコン",
    "description": "既存ランチャーのアプリアイコンデザイン。",
    "link": "https://card-pocket.netlify.app/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "logo:mahjong-yaku-visualizer",
    "type": "image",
    "src": "image_logo_mahjong-yaku-visualizer.svg",
    "title": "麻雀役ビジュアライザー ロゴ",
    "alt": "麻雀役ビジュアライザー のアプリアイコン",
    "description": "既存のアプリアイコンデザイン。",
    "link": "https://mahjong-yaku-visualizer.netlify.app/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "logo:way-point-map",
    "type": "image",
    "src": "image_logo_way-point-map.png",
    "title": "Way Point Map ロゴ",
    "alt": "Way Point Map のアプリアイコン",
    "description": "既存のアプリアイコンデザイン。",
    "link": "https://way-point-map.netlify.app/",
    "tags": [
      "ロゴ",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },

  // Web Sites（試作の展示のため末尾に置く。出典: https://emar27181-portfolio.netlify.app/ の制作物。日付は各リポジトリの最終更新日。
  // poster の画面写真の出典は emar27181/my-homepage-project-Resume の src/assets）
  {
    url: 'https://emar27181-portfolio.netlify.app/',
    poster: 'emar27181-portfolio.png',
    alt: '経歴などをまとめたポートフォリオサイトです．',
    title: 'ポートフォリオ',
    tags: ['サイト', 'オリジナル'],
    date: '2026-09-16',
    type: 'site'
  },
  {
    url: 'https://flex-railway-map.netlify.app/',
    poster: 'flex-railway-map.png',
    alt: '情報が多すぎる路線図を必要な路線だけに絞って見やすく表示できるサービスです．',
    title: 'Flex Railway Map',
    tags: ['サイト', 'オリジナル'],
    date: '2026-09-29',
    type: 'site'
  },
  {
    url: 'https://memorio3.netlify.app/',
    alt: '日々の出来事を記録し、振り返るための個人用ログです．',
    title: 'Memorio',
    tags: ['サイト', 'オリジナル'],
    date: '2026-09-29',
    type: 'site'
  },
  {
    url: 'https://music-atlas.netlify.app/',
    poster: 'music-atlas.jpg',
    alt: '聴いている音楽の統計をまとめたサイトです．カラオケ向きの曲の分析や、聴いている曲の分布をプロットで確認できます．',
    title: 'Music Atlas',
    tags: ['サイト', 'オリジナル'],
    date: '2026-09-28',
    type: 'site'
  },
  {
    url: 'https://waste-tax.netlify.app/onboarding',
    poster: 'waste-tax.jpg',
    alt: '研修で作成したサイトを普段から利用できるように模倣・再構成したサイトです．',
    title: 'TAKUS',
    tags: ['サイト', 'オリジナル'],
    date: '2026-09-28',
    type: 'site'
  },
  {
    url: 'https://throw-frow-darts.netlify.app/',
    poster: 'throw-frow-darts.jpg',
    alt: '自宅でのダーツの記録を、音とデザインでゲームのように楽しく記録できるアプリです．',
    title: 'ThrowFlowDarts',
    tags: ['サイト', 'オリジナル'],
    date: '2026-08-11',
    type: 'site'
  },
  {
    url: 'https://way-point-map.netlify.app/',
    poster: 'way-point-map.jpg',
    alt: 'ゴルフ場をマップ上で1球あたりの単価などで比較できるサイトです．フィルタリングやヒートマップにも対応しています．',
    title: 'Way Point Map',
    tags: ['サイト', 'オリジナル'],
    date: '2026-07-20',
    visible: false,
    type: 'site'
  },
  {
    url: 'https://window-brain.netlify.app/',
    poster: 'window-brain.jpg',
    alt: '使っていないモニターに時計・BGM・天気などのウィジェットを自由に配置できるサイトです．',
    title: 'Window Brain',
    tags: ['サイト', 'オリジナル'],
    date: '2026-07-05',
    type: 'site'
  },
  {
    url: 'https://nodoame27181.netlify.app/',
    poster: 'nodoame27181.png',
    alt: 'ゲームアカウントに関する情報やプレイ実績をまとめたポートフォリオサイトです．',
    title: 'ゲーム用ポートフォリオ',
    tags: ['サイト', 'オリジナル'],
    date: '2026-07-05',
    type: 'site'
  },
  {
    url: 'https://valorant-point-viewer.netlify.app/',
    poster: 'valorant-point-viewer.png',
    alt: 'VALORANT の各マップの定点動画をマップ上で確認できるサイトです．',
    title: 'VALORANT Point Viewer',
    tags: ['サイト', 'VALORANT', 'オリジナル'],
    date: '2026-05-17',
    visible: false,
    type: 'site'
  },
  {
    url: 'https://card-pocket.netlify.app/',
    poster: 'card-pocket.png',
    alt: '持ち運びの面倒な会員証をデジタルで管理するサービスのデモサイトです．',
    title: 'Card Pocket（デモ）',
    tags: ['サイト', 'オリジナル'],
    date: '2026-03-19',
    visible: false,
    type: 'site'
  },
  {
    url: 'https://color-recommend.netlify.app/',
    poster: 'color-recommend.png',
    alt: '研究内容であるイラスト制作における色の推薦のデモです．',
    title: '色相・トーン推薦アプリ',
    tags: ['サイト', 'オリジナル'],
    date: '2026-02-07',
    visible: false,
    type: 'site'
  },
  {
    url: 'https://mahjong-yaku-visualizer.netlify.app/',
    poster: 'mahjong-yaku-visualizer.png',
    alt: '麻雀の役を視覚的に確認できるサイトです．',
    title: '麻雀役ビジュアライザー',
    tags: ['サイト', 'オリジナル'],
    date: '2026-01-16',
    type: 'site'
  },

  // 追加公開作品・デモ（追加日は登録日。Sandboxは開発版）
  {
    "id": "site:hit-flow",
    "type": "site",
    "title": "Hit Flow",
    "alt": "ブラウザで遊べるFPS・ミニゲーム。",
    "url": "https://develop.hit-flow.pages.dev/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "site:md2d",
    "type": "site",
    "title": "MD2D",
    "alt": "Markdownからスライドを作成しPPTXなどに出力。",
    "url": "https://md2d.pages.dev/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "site:gallery-portfolio",
    "type": "site",
    "title": "ギャラリーポートフォリオ",
    "alt": "制作したイラストや動画などをグリッド上に展示しています．",
    "url": "https://emar27181-gallery-portfolio.netlify.app/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-20",
    "visible": false
  },
  {
    "id": "site:smoke-atlas",
    "type": "site",
    "title": "Smoke Atlas",
    "alt": "指定喫煙所を地図で確認できるWebアプリ。",
    "url": "https://smoke-map.netlify.app/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "site:pad-atras",
    "type": "site",
    "title": "PAD Atras（開発中）",
    "alt": "手持ちモンスターを基に編成を支援する非公式ツール。",
    "url": "https://pad-atras.netlify.app/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "site:lvme",
    "type": "site",
    "title": "LVME",
    "alt": "生活習慣の記録とキャラクター育成。",
    "url": "https://lvme-app.netlify.app/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "site:board-game-craft",
    "type": "site",
    "title": "Board Game Craft",
    "alt": "ボードゲームを制作しブラウザで遊べるツール。",
    "url": "https://board-game-craft.netlify.app/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-20"
  },
  {
    "id": "site:rail-schematic",
    "type": "site",
    "title": "Rail Schematic Lab",
    "alt": "実駅座標をもとに模式路線図を生成する実験。",
    "url": "https://develop--sandbox-hub.netlify.app/sandbox/rail-schematic/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-18"
  },
  {
    "id": "site:element-lab",
    "type": "site",
    "title": "Element Lab",
    "alt": "元素周期表と化学反応を操作できる実験。",
    "url": "https://develop--sandbox-hub.netlify.app/sandbox/element-lab/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-15"
  },
  {
    "id": "site:knowledge-atlas-info",
    "type": "site",
    "title": "Knowledge Atlas",
    "alt": "知識の概念グラフを探索するデモ。",
    "url": "https://develop--sandbox-hub.netlify.app/sandbox/knowledge-atlas-info/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-13"
  },
  {
    "id": "site:art-atlas",
    "type": "site",
    "title": "Art Atlas",
    "alt": "美術の相関グラフを探索するデモ。",
    "url": "https://develop--sandbox-hub.netlify.app/sandbox/art-atlas/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-11"
  },
  {
    "id": "site:history-atras",
    "type": "site",
    "title": "History Atras",
    "alt": "歴史の概念・人物・出来事の相関を探索するデモ。",
    "url": "https://develop--sandbox-hub.netlify.app/sandbox/history-atras/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-11"
  },
  {
    "id": "site:language-atlas",
    "type": "site",
    "title": "Language Atlas",
    "alt": "言語の概念グラフを探索するデモ。",
    "url": "https://develop--sandbox-hub.netlify.app/sandbox/language-atlas/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-10"
  },
  {
    "id": "site:it-atlas",
    "type": "site",
    "title": "IT Atlas",
    "alt": "情報科学・通信技術の概念グラフ。",
    "url": "https://develop--sandbox-hub.netlify.app/sandbox/it-atlas/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-10"
  },
  {
    "id": "site:snow-atras",
    "type": "site",
    "title": "Snow Atras",
    "alt": "ゲレンデ形状を共通縮尺で比較するデモ。",
    "url": "https://develop--sandbox-hub.netlify.app/sandbox/snow-atras/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-10"
  },
  {
    "id": "site:game-site-preview",
    "type": "site",
    "title": "SRUSA Sandbox",
    "alt": "架空データでゲームコミュニティの画面を操作するデモ。",
    "url": "https://develop--sandbox-hub.netlify.app/sandbox/game-site-preview/",
    "tags": [
      "サイト",
      "オリジナル"
    ],
    "date": "2026-12-10"
  },

  // VALORANT Videos（カスタム順ではデモサイト群の後、最後に表示）
  {
    src: 'https://img.youtube.com/vi/oos2PYWiRGM/maxresdefault.jpg',
    alt: 'YouTube Video 1',
    title: 'YouTube Video 1',
    tags: ['動画', 'VALORANT'],
    date: '2024-12-08',
    type: 'video',
    videoId: 'oos2PYWiRGM'
  },
  {
    src: 'https://img.youtube.com/vi/ERb40ovB060/maxresdefault.jpg',
    alt: 'YouTube Video 2',
    title: 'YouTube Video 2',
    tags: ['動画', 'VALORANT'],
    date: '2024-12-07',
    type: 'video',
    videoId: 'ERb40ovB060'
  },
  {
    src: 'https://img.youtube.com/vi/KTwFA1jQgFY/maxresdefault.jpg',
    alt: 'YouTube Video 3',
    title: 'YouTube Video 3',
    tags: ['動画', 'VALORANT'],
    date: '2024-12-06',
    type: 'video',
    videoId: 'KTwFA1jQgFY'
  },
  {
    src: 'https://img.youtube.com/vi/pqynYQGtxUM/maxresdefault.jpg',
    alt: 'YouTube Video 5',
    title: 'YouTube Video 5',
    tags: ['動画', 'VALORANT'],
    date: '2024-12-05',
    type: 'video',
    videoId: 'pqynYQGtxUM'
  },
  {
    src: 'https://img.youtube.com/vi/j3tKqZ3v0A0/maxresdefault.jpg',
    alt: 'YouTube Video 6',
    title: 'YouTube Video 6',
    tags: ['動画', 'VALORANT'],
    date: '2024-12-05',
    type: 'video',
    videoId: 'j3tKqZ3v0A0'
  },
  {
    src: 'https://img.youtube.com/vi/MPVyQnYQ6wo/maxresdefault.jpg',
    alt: 'YouTube Video 7',
    title: 'YouTube Video 7',
    tags: ['動画', 'VALORANT'],
    date: '2024-12-05',
    type: 'video',
    videoId: 'MPVyQnYQ6wo'
  },
  {
    src: 'https://img.youtube.com/vi/V_hx-ft8w88/maxresdefault.jpg',
    alt: 'YouTube Video 10',
    title: 'YouTube Video 10',
    tags: ['動画', 'VALORANT'],
    date: '2025-01-10',
    type: 'video',
    videoId: 'V_hx-ft8w88'
  },
  {
    src: 'https://img.youtube.com/vi/5IET-4mL9pA/maxresdefault.jpg',
    alt: 'YouTube Video 11',
    title: 'YouTube Video 11',
    tags: ['動画', 'VALORANT'],
    date: '2025-01-11',
    type: 'video',
    videoId: '5IET-4mL9pA'
  },
  {
    src: 'https://img.youtube.com/vi/0oLw64DxEww/maxresdefault.jpg',
    alt: 'CorrodeWaylay UltBuckeyAce の VALORANT プレイ動画',
    title: 'CorrodeWaylay UltBuckeyAce',
    tags: ['動画', 'VALORANT', 'corrode', 'waylay', 'bucky'],
    date: '2026-10-01',
    type: 'video',
    videoId: '0oLw64DxEww',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/1-ZWIAqR2sY/maxresdefault.jpg',
    alt: 'BindClove 1v2ClutchAce の VALORANT プレイ動画',
    title: 'BindClove 1v2ClutchAce',
    tags: ['動画', 'VALORANT', 'bind', 'clove', 'clutch', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: '1-ZWIAqR2sY'
  },
  {
    src: 'https://img.youtube.com/vi/1eNG96G7AEE/maxresdefault.jpg',
    alt: 'AscentClove AmainGhostAce の VALORANT プレイ動画',
    title: 'AscentClove AmainGhostAce',
    tags: ['動画', 'VALORANT', 'ascent', 'clove', 'ghost'],
    date: '2026-10-01',
    type: 'video',
    videoId: '1eNG96G7AEE',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/46a0f7dNVW4/maxresdefault.jpg',
    alt: 'LotusClove OPAce の VALORANT プレイ動画',
    title: 'LotusClove OPAce',
    tags: ['動画', 'VALORANT', 'lotus', 'clove', 'op'],
    date: '2026-10-01',
    type: 'video',
    videoId: '46a0f7dNVW4',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/471RvqnX2b0/maxresdefault.jpg',
    alt: 'BindClove TPAce の VALORANT プレイ動画',
    title: 'BindClove TPAce',
    tags: ['動画', 'VALORANT', 'bind', 'clove', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: '471RvqnX2b0',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/5vqrKEoRYUI/maxresdefault.jpg',
    alt: 'Sunset Jett Ghost Ace の VALORANT プレイ動画',
    title: 'Sunset Jett Ghost Ace',
    tags: ['動画', 'VALORANT', 'sunset', 'jett', 'ghost'],
    date: '2026-10-01',
    type: 'video',
    videoId: '5vqrKEoRYUI',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/7hmRh7a0aOk/maxresdefault.jpg',
    alt: 'IceboxViper ARetakeAce の VALORANT プレイ動画',
    title: 'IceboxViper ARetakeAce',
    tags: ['動画', 'VALORANT', 'icebox', 'viper', 'smooth', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: '7hmRh7a0aOk'
  },
  {
    src: 'https://img.youtube.com/vi/7w6fo0I36LI/maxresdefault.jpg',
    alt: 'Haven Clove Aentry Ace の VALORANT プレイ動画',
    title: 'Haven Clove Aentry Ace',
    tags: ['動画', 'VALORANT', 'haven', 'clove', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: '7w6fo0I36LI',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/89-XDPmumUE/maxresdefault.jpg',
    alt: 'BreezeChamber GuardianAce の VALORANT プレイ動画',
    title: 'BreezeChamber GuardianAce',
    tags: ['動画', 'VALORANT', 'breeze', 'chamber', 'guardian'],
    date: '2026-10-01',
    type: 'video',
    videoId: '89-XDPmumUE',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/8fKkBfd_St0/maxresdefault.jpg',
    alt: 'Ascent Chamber Ult Vandal Ace の VALORANT プレイ動画',
    title: 'Ascent Chamber Ult Vandal Ace',
    tags: ['動画', 'VALORANT', 'ascent', 'chamber', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: '8fKkBfd_St0',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/AQCEUsw5PSc/maxresdefault.jpg',
    alt: 'Bind Clove 1v3Clutch Ace の VALORANT プレイ動画',
    title: 'Bind Clove 1v3Clutch Ace',
    tags: ['動画', 'VALORANT', 'bind', 'clove', 'clutch', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'AQCEUsw5PSc'
  },
  {
    src: 'https://img.youtube.com/vi/Bx_StGqEbps/maxresdefault.jpg',
    alt: 'SplitChamber BmainUltAce の VALORANT プレイ動画',
    title: 'SplitChamber BmainUltAce',
    tags: ['動画', 'VALORANT', 'split', 'chamber', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'Bx_StGqEbps',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/EDLxam5-O7s/maxresdefault.jpg',
    alt: 'SplitChamber ElbowPeak3kAce の VALORANT プレイ動画',
    title: 'SplitChamber ElbowPeak3kAce',
    tags: ['動画', 'VALORANT', 'split', 'chamber', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'EDLxam5-O7s'
  },
  {
    src: 'https://img.youtube.com/vi/EWMlL4fZrDA/maxresdefault.jpg',
    alt: 'SplitChamber UltBuckeyAce の VALORANT プレイ動画',
    title: 'SplitChamber UltBuckeyAce',
    tags: ['動画', 'VALORANT', 'split', 'chamber', 'bucky'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'EWMlL4fZrDA',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/G0v9xTi48Gs/maxresdefault.jpg',
    alt: 'HavenOmen AentryAce の VALORANT プレイ動画',
    title: 'HavenOmen AentryAce',
    tags: ['動画', 'VALORANT', 'haven', 'omen', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'G0v9xTi48Gs',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/HiuCIyQBTuA/maxresdefault.jpg',
    alt: 'PearlAstra EcoAce の VALORANT プレイ動画',
    title: 'PearlAstra EcoAce',
    tags: ['動画', 'VALORANT', 'pearl', 'astra', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'HiuCIyQBTuA',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/KlgpnsWbaB4/maxresdefault.jpg',
    alt: 'Ascent Clove Guardian Ace の VALORANT プレイ動画',
    title: 'Ascent Clove Guardian Ace',
    tags: ['動画', 'VALORANT', 'ascent', 'clove', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'KlgpnsWbaB4'
  },
  {
    src: 'https://img.youtube.com/vi/LwHGuy6Aim4/maxresdefault.jpg',
    alt: 'Corrode Clove 2v5Clutch Ace の VALORANT プレイ動画',
    title: 'Corrode Clove 2v5Clutch Ace',
    tags: ['動画', 'VALORANT', 'corrode', 'clove', 'clutch', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'LwHGuy6Aim4'
  },
  {
    src: 'https://img.youtube.com/vi/MTzDHYeHkCU/maxresdefault.jpg',
    alt: 'CorrodeChamber AKULTAce の VALORANT プレイ動画',
    title: 'CorrodeChamber AKULTAce',
    tags: ['動画', 'VALORANT', 'corrode', 'chamber', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'MTzDHYeHkCU'
  },
  {
    src: 'https://img.youtube.com/vi/Na88qgPFLdY/maxresdefault.jpg',
    alt: 'Sunset Clove Guardian 1v3Clutch の VALORANT プレイ動画',
    title: 'Sunset Clove Guardian 1v3Clutch',
    tags: ['動画', 'VALORANT', 'sunset', 'clove', 'clutch', 'guardian', 'onemagazine'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'Na88qgPFLdY'
  },
  {
    src: 'https://img.youtube.com/vi/O52Jtotu4i8/maxresdefault.jpg',
    alt: 'Ascent Clove Asite Retake Ace の VALORANT プレイ動画',
    title: 'Ascent Clove Asite Retake Ace',
    tags: ['動画', 'VALORANT', 'ascent', 'clove', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'O52Jtotu4i8',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/PxTPOOY-bcU/maxresdefault.jpg',
    alt: 'SummitClove BanditOneMagazineAce の VALORANT プレイ動画',
    title: 'SummitClove BanditOneMagazineAce',
    tags: ['動画', 'VALORANT', 'summit', 'clove', 'smooth', 'onemagazine', 'bundit'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'PxTPOOY-bcU'
  },
  {
    src: 'https://img.youtube.com/vi/VN8g-57N2K4/maxresdefault.jpg',
    alt: 'SplitClove UltEntryAce の VALORANT プレイ動画',
    title: 'SplitClove UltEntryAce',
    tags: ['動画', 'VALORANT', 'split', 'clove', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'VN8g-57N2K4'
  },
  {
    src: 'https://img.youtube.com/vi/Yznxiz_tS4g/maxresdefault.jpg',
    alt: 'HavenClove ASiteDefenseAce の VALORANT プレイ動画',
    title: 'HavenClove ASiteDefenseAce',
    tags: ['動画', 'VALORANT', 'haven', 'clove', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'Yznxiz_tS4g'
  },
  {
    src: 'https://img.youtube.com/vi/ZaZhZKNV1zo/maxresdefault.jpg',
    alt: 'Split Clove Mid OnemagAce の VALORANT プレイ動画',
    title: 'Split Clove Mid OnemagAce',
    tags: ['動画', 'VALORANT', 'split', 'clove', 'onemagazine', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'ZaZhZKNV1zo'
  },
  {
    src: 'https://img.youtube.com/vi/bT70Au5LD6I/maxresdefault.jpg',
    alt: 'HavenClove UltEntryAce の VALORANT プレイ動画',
    title: 'HavenClove UltEntryAce',
    tags: ['動画', 'VALORANT', 'haven', 'clove', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'bT70Au5LD6I',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/bcWBmsi--uM/maxresdefault.jpg',
    alt: 'Breeze Waylay 1v3Clutch Ace の VALORANT プレイ動画',
    title: 'Breeze Waylay 1v3Clutch Ace',
    tags: ['動画', 'VALORANT', 'breeze', 'waylay', 'clutch', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'bcWBmsi--uM'
  },
  {
    src: 'https://img.youtube.com/vi/fJZP_eAKJvo/maxresdefault.jpg',
    alt: 'Haven Clove Ghost Ace の VALORANT プレイ動画',
    title: 'Haven Clove Ghost Ace',
    tags: ['動画', 'VALORANT', 'haven', 'clove', 'ghost'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'fJZP_eAKJvo',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/it45ShfTm4M/maxresdefault.jpg',
    alt: 'Fracture Chamber Guardian Ace の VALORANT プレイ動画',
    title: 'Fracture Chamber Guardian Ace',
    tags: ['動画', 'VALORANT', 'fracture', 'chamber', 'guardian'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'it45ShfTm4M',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/kNc8Uly578s/maxresdefault.jpg',
    alt: 'Sunset Clove 1v5Clutch Ace の VALORANT プレイ動画',
    title: 'Sunset Clove 1v5Clutch Ace',
    tags: ['動画', 'VALORANT', 'sunset', 'clove', 'clutch', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'kNc8Uly578s'
  },
  {
    src: 'https://img.youtube.com/vi/o7MzPYng680/maxresdefault.jpg',
    alt: 'Sunset Clove Market Ace の VALORANT プレイ動画',
    title: 'Sunset Clove Market Ace',
    tags: ['動画', 'VALORANT', 'sunset', 'clove', 'smooth', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'o7MzPYng680'
  },
  {
    src: 'https://img.youtube.com/vi/oe8jBlS6ojk/maxresdefault.jpg',
    alt: 'SummitClove BunditAce の VALORANT プレイ動画',
    title: 'SummitClove BunditAce',
    tags: ['動画', 'VALORANT', 'summit', 'clove', 'bundit'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'oe8jBlS6ojk',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/ooJdHWZ3KyU/maxresdefault.jpg',
    alt: 'HavenClove AMainPeakAce の VALORANT プレイ動画',
    title: 'HavenClove AMainPeakAce',
    tags: ['動画', 'VALORANT', 'haven', 'clove', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'ooJdHWZ3KyU',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/p35K09NJv8M/maxresdefault.jpg',
    alt: 'Breeze Clove Amain 6kills Ace の VALORANT プレイ動画',
    title: 'Breeze Clove Amain 6kills Ace',
    tags: ['動画', 'VALORANT', 'breeze', 'clove', '6kills', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'p35K09NJv8M'
  },
  {
    src: 'https://img.youtube.com/vi/qPOMfYDTVBg/maxresdefault.jpg',
    alt: 'Sunset Clove Entry Ace の VALORANT プレイ動画',
    title: 'Sunset Clove Entry Ace',
    tags: ['動画', 'VALORANT', 'sunset', 'clove', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'qPOMfYDTVBg',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/sYukq2KxnUs/maxresdefault.jpg',
    alt: 'Lotus Clove Onemag Tap Ace の VALORANT プレイ動画',
    title: 'Lotus Clove Onemag Tap Ace',
    tags: ['動画', 'VALORANT', 'lotus', 'clove', 'smooth', 'onemagazine', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'sYukq2KxnUs'
  },
  {
    src: 'https://img.youtube.com/vi/u2Vc9xUDxo8/maxresdefault.jpg',
    alt: 'Sunset Clove Defuse Clutch Ace の VALORANT プレイ動画',
    title: 'Sunset Clove Defuse Clutch Ace',
    tags: ['動画', 'VALORANT', 'sunset', 'clove', 'clutch', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'u2Vc9xUDxo8'
  },
  {
    src: 'https://img.youtube.com/vi/u5yhldgN1i4/maxresdefault.jpg',
    alt: 'HavenOmen ArushDefenseAce の VALORANT プレイ動画',
    title: 'HavenOmen ArushDefenseAce',
    tags: ['動画', 'VALORANT', 'haven', 'omen', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'u5yhldgN1i4',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/ukZkgIRBK5o/maxresdefault.jpg',
    alt: 'Sunset Clove Ghost 1v3Clutch Ace の VALORANT プレイ動画',
    title: 'Sunset Clove Ghost 1v3Clutch Ace',
    tags: ['動画', 'VALORANT', 'sunset', 'clove', 'clutch', 'ghost'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'ukZkgIRBK5o'
  },
  {
    src: 'https://img.youtube.com/vi/vU79pWsoA-I/maxresdefault.jpg',
    alt: 'SunsetChamber MidUltAce の VALORANT プレイ動画',
    title: 'SunsetChamber MidUltAce',
    tags: ['動画', 'VALORANT', 'sunset', 'chamber', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'vU79pWsoA-I',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/wnhM3KOPWHM/maxresdefault.jpg',
    alt: 'Bind Waylay Spectre Ace の VALORANT プレイ動画',
    title: 'Bind Waylay Spectre Ace',
    tags: ['動画', 'VALORANT', 'bind', 'waylay', 'spectre'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'wnhM3KOPWHM',
    visible: false
  },
  {
    src: 'https://img.youtube.com/vi/zw9QJLeZ2Uo/maxresdefault.jpg',
    alt: 'Ascent Waylay 1v3Clutch Ace の VALORANT プレイ動画',
    title: 'Ascent Waylay 1v3Clutch Ace',
    tags: ['動画', 'VALORANT', 'ascent', 'waylay', 'clutch', 'vandal'],
    date: '2026-10-01',
    type: 'video',
    videoId: 'zw9QJLeZ2Uo'
  },
];
