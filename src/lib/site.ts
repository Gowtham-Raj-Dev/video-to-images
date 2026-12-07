const IS_PROD = process.env.NODE_ENV === "production";

export const SITE = {
  name: "Frame Studio",
  shortName: "Frame Studio",
  tagline: "Convert, compress, crop & resize video and images — right in your browser.",
  description:
    "Free browser-based tools to extract video frames, convert video to MP3, and compress, crop or resize videos and images. Files never leave your device.",
  url: IS_PROD ? "https://videotoimages.codelove.in" : "http://localhost:3000",
  basePath: "",
  creator: "Gowtham",
  creatorUrl: "https://gowtham.codelove.in",
  brand: "CodeLove",
  brandUrl: "https://codelove.in",
  email: "support@codelove.in",
  twitter: "@codelove",
} as const;

/** Default social share image (1200×630), served from /public. */
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${SITE.name} — free video and image tools that run in your browser`,
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Tools", href: "/tools" },
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "FAQ", href: "/#faq" },
  { label: "Community", href: "/community" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LINKS = {
  Product: [
    { label: "All Tools", href: "/tools" },
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "FAQ", href: "/#faq" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Community", href: "/community" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;

/** The CodeLove network — the main site plus its sister tools (`title` is the link's hover text). */
export const NETWORK_LINKS: readonly { label: string; href: string; title?: string }[] = [
  { label: "CodeLove", href: "https://codelove.in", title: "CodeLove — main site" },
  { label: "Gowtham Portfolio", href: "https://gowtham.codelove.in", title: "Gowtham — Creative Web Developer & Founder of CodeLove" },
  { label: "Free 3D Models", href: "https://models.codelove.in", title: "Free 3D model library" },
  { label: "Free 3D Games", href: "https://games.codelove.in", title: "Free 3D games in your browser" },
  { label: "Insta Downloader", href: "https://downloader.codelove.in", title: "Free Instagram Reels, video & photo downloader" },
  { label: "Link in Bio", href: "https://linkinbio.codelove.in", title: "Free link-in-bio pages" },
  { label: "Video to GIF", href: "https://videotogif.codelove.in", title: "Convert video to GIF" },
  { label: "Video Cut", href: "https://videocut.codelove.in", title: "Cut & split videos into Shorts right in your browser" },
  { label: "Free AI Video Maker", href: "https://videomaker.codelove.in", title: "Free AI video maker: script to talking cartoon or text video" },
  { label: "Free YouTube Automation", href: "https://utubeflow.codelove.in", title: "Bulk upload & schedule YouTube videos for free" },
  { label: "Free Java Games", href: "https://javaplay.codelove.in", title: "Play old Java J2ME phone games free in your browser or on Android" },
  { label: "VOLTARC Arcade", href: "https://voltarc.codelove.in", title: "Play 3,000+ instant HTML5 & 3D browser games" },
  { label: "Satisfying Video Maker", href: "https://satisfying-video-maker.codelove.in", title: "Browser physics simulation & ASMR video studio" },
  { label: "Toolkit – Free Online Tools", href: "https://toolkit.codelove.in", title: "Free online file, image & developer converters" },
  { label: "Webly – Website Tools", href: "https://webly.codelove.in", title: "Free website tools: analytics, SEO audit & site checks" },
  { label: "Minisites – Small Website", href: "https://minisites.codelove.in", title: "Free small website builder — your own site at minisites.codelove.in/yourname" },
  { label: "Noise Remover", href: "https://noiseremover.codelove.in", title: "Free AI noise remover & audio tools: clean voice, cut, join, convert" },
  { label: "Audio to Text", href: "https://audiototext.codelove.in", title: "Free audio & video to text with timestamps: Tamil, Tanglish, English" },
  { label: "Audio Translator", href: "https://audiotranslator.codelove.in", title: "Free Tamil audio & video to English text, subtitles and voice" },
];

/** Guides on the main CodeLove site that cover what this site's tools do. */
export const GUIDE_LINKS: readonly { label: string; href: string }[] = [
  { label: "How to extract frames from video", href: "https://codelove.in/learn/guide/how-to-extract-frames-from-video" },
  { label: "How to extract audio from video as MP3", href: "https://codelove.in/learn/guide/how-to-extract-audio-from-video-as-mp3" },
];
