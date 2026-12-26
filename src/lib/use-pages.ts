/** Keyword pages: one real job each, running on one of the existing tools. */
export interface UsePageData {
  slug: string;
  /** which tool (slug in tools.ts) the page runs */
  tool: string;
  /** full <title>, brand included, 60 chars at most */
  title: string;
  description: string;
  /** short name for links and breadcrumbs */
  label: string;
  h1: string;
  intro: string;
  steps: string[];
  sections: { h2: string; p: string }[];
  faqs: { q: string; a: string }[];
}

export const USE_PAGES: UsePageData[] = [
  {
    slug: "mp4-to-jpg",
    tool: "video-to-frame",
    title: "MP4 to JPG Converter – Free, No Upload | CodeLove",
    description:
      "Convert MP4 to JPG images in your browser. Turn a video clip into full-size JPG pictures, preview them and download a ZIP. Free, no upload, no watermark.",
    label: "MP4 to JPG",
    h1: "MP4 to JPG converter",
    intro:
      "Turn an MP4 clip into JPG pictures. Every image keeps the full width and height of the video, and the file stays on your device.",
    steps: [
      "Choose your MP4 file.",
      "Set Frame Rate to 10 FPS for fewer pictures, and leave Format on JPG.",
      "Click Start Extraction, look through the preview, then click Download ZIP.",
    ],
    sections: [
      {
        h2: "How many JPG files will you get?",
        p: "Multiply the length of the clip by the frame rate. A 10-second MP4 at 10 FPS gives 100 pictures, at 30 FPS it gives 300, and at 60 FPS it gives 600. If you only need one good photo, trim the clip to the few seconds around that moment first, so there is less to look through.",
      },
      {
        h2: "How sharp are the pictures?",
        p: "A JPG taken from a 1080p video is 1920 × 1080 pixels, about 2 megapixels. That is fine for a thumbnail, a post or a small print. A frame can only be as clear as the video itself, so fast movement or a dark scene will still look soft.",
      },
      {
        h2: "JPG, PNG or WebP?",
        p: "JPG files are small and open everywhere, so they suit most uses. Choose PNG when you plan to edit the picture and do not want any more compression. Choose WebP for small files on a website.",
      },
    ],
    faqs: [
      { q: "Can I save a single JPG from an MP4?", a: "Yes. Extract the frames, download the ZIP and keep the one picture you want. Using a short clip makes that quicker." },
      { q: "Is my MP4 uploaded?", a: "No. Your browser plays the video and saves the frames itself. The file is never sent to a server." },
      { q: "Why does a long video slow down?", a: "All the pictures are held in your device's memory until you download them. Use 10 FPS, or split a long video into shorter clips." },
    ],
  },
  {
    slug: "video-to-image-sequence",
    tool: "video-to-frame",
    title: "Video to Image Sequence – PNG or JPG | CodeLove",
    description:
      "Convert a video to a numbered PNG, JPG or WebP image sequence at 10, 30 or 60 FPS for Blender, After Effects or AI upscaling. Free and in your browser.",
    label: "Video to image sequence",
    h1: "Video to image sequence converter",
    intro:
      "Export a clip as numbered PNG, JPG or WebP frames that editing, 3D and animation software can load as one sequence.",
    steps: [
      "Choose your video (MP4, WebM or MOV).",
      "Pick the frame rate that matches your video, 30 or 60 FPS, and choose PNG for lossless frames.",
      "Click Start Extraction and download the ZIP with every frame in order.",
    ],
    sections: [
      {
        h2: "How the files are named",
        p: "Files are numbered from 001 in the order they appear in the video, with the same name before the number. Software that reads image sequences uses that number to put the frames in order. Unzip the folder first, then import from it.",
      },
      {
        h2: "Open the sequence in Blender or After Effects",
        p: "In Blender's Video Sequencer, choose Add, then Image/Sequence, and select all the files. In After Effects, import the first file and tick the sequence option in the import window. Set the project to the same frame rate you picked here, otherwise the motion will play too fast or too slow.",
      },
      {
        h2: "What to know about frame rates",
        p: "The choices are 10, 30 and 60 FPS. A video shot at 24 or 25 FPS exported at 30 will contain a few repeated frames. For exact 24 FPS work, use a desktop editor.",
      },
    ],
    faqs: [
      { q: "Is a PNG sequence lossless?", a: "The PNG files add no compression of their own. The video was already compressed when it was recorded, and that cannot be undone." },
      { q: "Is the sound included?", a: "No, images have no sound. Use the MP4 to MP3 page to save the audio separately." },
      { q: "How long can the video be?", a: "It depends on your device's memory. PNG frames are large, so work with clips of a few seconds to a minute." },
    ],
  },
  {
    slug: "compress-video-for-whatsapp",
    tool: "video-compressor",
    title: "Compress Video for WhatsApp Free Online | CodeLove",
    description:
      "Compress a video for WhatsApp in your browser. Make an MP4 smaller so it sends faster and uses less data. Free, no upload, no watermark, no signup.",
    label: "Compress video for WhatsApp",
    h1: "Compress a video for WhatsApp",
    intro:
      "Make a video smaller before you send it, so it uploads faster and uses less data for you and the person who gets it.",
    steps: [
      "Choose the video you want to send.",
      "Keep the slider at CRF 28, or move it towards Small Size for a smaller file.",
      "Click Start Compression, watch the result, then download it and send it on WhatsApp.",
    ],
    sections: [
      {
        h2: "Why compress it yourself?",
        p: "WhatsApp compresses videos on its own when you send them from the gallery, and you cannot see the result first. When you compress here, you can play the smaller video before you send it and try again if it looks too soft.",
      },
      {
        h2: "Send it as a document to keep the quality",
        p: "In a WhatsApp chat, tap attach and choose Document instead of Gallery. The file is then sent as it is, without being compressed a second time. This works well with a video you have already made smaller here.",
      },
      {
        h2: "Still too big?",
        p: "Move the slider closer to Small Size and compress again. You can also lower the resolution to 720p or 480p with the Video Resize tool, which often saves more than the slider alone. For a long clip, cutting out the parts nobody needs saves the most.",
      },
    ],
    faqs: [
      { q: "Can I choose an exact size, like 16 MB?", a: "No. You choose a quality level, not a size in MB. Check the size of the downloaded file and try a higher CRF number if it is still too big." },
      { q: "Will the video play on every phone?", a: "The result is an H.264 MP4, a format that Android phones and iPhones can both play." },
      { q: "Does it work on a phone?", a: "Yes, but video compression is heavy work. On a phone use short clips, and use a computer for long or 4K videos." },
    ],
  },
  {
    slug: "compress-video-for-discord",
    tool: "video-compressor",
    title: "Compress Video for Discord Free (10 MB) | CodeLove",
    description:
      "Compress a video for Discord's free 10 MB upload limit. Shrink game clips and screen recordings to a smaller MP4 in your browser. No upload, no watermark.",
    label: "Compress video for Discord",
    h1: "Compress a video for Discord",
    intro:
      "Shrink a game clip or screen recording so Discord accepts it. The work happens in your browser, so nothing is uploaded until you post it.",
    steps: [
      "Choose the clip Discord refused.",
      "Move the slider towards Small Size. CRF 30 to 32 is a good first try for game clips.",
      "Click Start Compression, download the file and check its size before you post it.",
    ],
    sections: [
      {
        h2: "Discord's upload limit",
        p: "Free Discord accounts can upload files up to 10 MB. Nitro plans and boosted servers allow more. The limit counts for each file, so two short clips can go through where one long clip fails.",
      },
      {
        h2: "How to get under 10 MB",
        p: "Length matters most. Trim the clip to the moment you want to show, then resize it to 720p, then compress it. A 20-second 720p clip will usually fit. A 3-minute 1080p recording will not fit without looking poor.",
      },
      {
        h2: "Why game clips stay large",
        p: "Fast camera movement, grass, smoke and particles change every frame, so there is less for the encoder to save. A calm screen recording of the same length can end up much smaller at the same setting.",
      },
    ],
    faqs: [
      { q: "Will the clip play inside Discord?", a: "Yes. The result is an H.264 MP4, which Discord plays right in the chat." },
      { q: "Can I set the size to exactly 10 MB?", a: "No. You pick a quality level and check the result. If it is a little over, raise the CRF number by 2 and compress again." },
      { q: "Is there a watermark?", a: "No. The compressed clip has no logo or text added to it." },
    ],
  },
  {
    slug: "compress-video-for-email",
    tool: "video-compressor",
    title: "Compress Video for Email Free Online | CodeLove",
    description:
      "Compress a video for email so it fits Gmail's 25 MB attachment limit. Make a smaller MP4 in your browser, with no upload, no signup and no watermark.",
    label: "Compress video for email",
    h1: "Compress a video for email",
    intro:
      "Make a video small enough to attach. It is compressed on your own computer, which also suits private or work recordings.",
    steps: [
      "Choose the video you want to attach.",
      "Start with CRF 28. Go to 30 or higher if the file has to be much smaller.",
      "Click Start Compression, download the MP4, check its size and attach it.",
    ],
    sections: [
      {
        h2: "How big can an email attachment be?",
        p: "Gmail lets you attach up to 25 MB in one email, counting all the files together. Many work and school mail systems set a lower limit. Aim for under 18 MB to be safe, because attachments grow by about a third while they are being sent.",
      },
      {
        h2: "Good settings for a talking video",
        p: "A person speaking to a camera or a recorded slide show compresses very well, because most of the picture stays still. Resize it to 720p and use CRF 30. Speech and text on the screen should still be clear.",
      },
      {
        h2: "When a link is the better choice",
        p: "If the video is longer than a few minutes, put it on Google Drive or OneDrive and send the link. The other person can watch it without downloading a big file, and you keep the full quality.",
      },
    ],
    faqs: [
      { q: "Is it safe for private videos?", a: "The compression runs in your browser and the video is not uploaded to us. It only leaves your computer when you send your email." },
      { q: "Will it open on the other person's computer?", a: "Yes. The file is a standard H.264 MP4 that plays on Windows, Mac and phones without extra software." },
      { q: "Why does the tool download something first?", a: "It loads the video engine, about 30 MB, the first time you use it. Your video stays on your device." },
    ],
  },
  {
    slug: "crop-video-to-square",
    tool: "video-crop",
    title: "Crop Video to Square (1:1) Free Online | CodeLove",
    description:
      "Crop a video to a 1:1 square for Instagram, Facebook or a profile. Drag the crop box to choose the part you keep. Free, in your browser, no watermark.",
    label: "Crop video to square",
    h1: "Crop a video to a square (1:1)",
    intro:
      "Cut a wide or tall video down to a square and decide which part of the picture stays. No black bars and no stretching.",
    steps: [
      "Choose your video.",
      "Click Square (1:1), then drag the box over the part you want to keep.",
      "Crop the video and download the new MP4.",
    ],
    sections: [
      {
        h2: "What you lose when you crop",
        p: "A square from a 1920 × 1080 video is at most 1080 × 1080, so close to half of the picture is cut away. Check that text, logos and faces near the edges stay inside the box for the whole clip, not only in the first frame.",
      },
      {
        h2: "When a square video works well",
        p: "Square videos suit feed posts, product clips, LinkedIn posts and slides, because they look the same on a phone and a computer. For Reels, Shorts and Stories use Portrait (9:16) instead. It is in the same tool.",
      },
      {
        h2: "If the subject moves around",
        p: "The crop box stays in one place for the whole video. If the person walks across the frame, split the video into parts and crop each part on its own.",
      },
    ],
    faqs: [
      { q: "Can I crop to another shape?", a: "Yes. Pick Portrait (9:16), Landscape (16:9) or Custom (Free) and drag the corners to any size." },
      { q: "Does cropping lower the quality?", a: "The part you keep is encoded again at high quality, so the difference is hard to see. It does have fewer pixels than the original." },
      { q: "Is the sound kept?", a: "Yes. Cropping changes only the picture." },
    ],
  },
  {
    slug: "mp4-to-mp3",
    tool: "video-to-mp3",
    title: "MP4 to MP3 Converter – Free, No Upload | CodeLove",
    description:
      "Convert MP4 to MP3 in your browser at 128, 192 or 320 kbps. Save the sound of a lecture, meeting or voice clip. Free, with no upload and no signup.",
    label: "MP4 to MP3",
    h1: "MP4 to MP3 converter",
    intro:
      "Save only the sound of an MP4 video as an MP3 file. Your video is converted on your own device.",
    steps: [
      "Choose your MP4 video.",
      "Pick the audio quality: 128k, 192k or 320k.",
      "Convert it, then download the MP3.",
    ],
    sections: [
      {
        h2: "Which bitrate should you pick?",
        p: "Use 128k for speech such as lectures, meetings and interviews. Use 192k for most music and mixed sound. 320k makes the biggest file and only helps if the video already has very good sound. It cannot make poor audio better.",
      },
      {
        h2: "How big will the MP3 be?",
        p: "At 128k, one minute is about 1 MB. At 192k it is about 1.4 MB and at 320k about 2.4 MB. A one-hour lecture at 128k is around 58 MB, far smaller than the video.",
      },
      {
        h2: "Use your own recordings",
        p: "This page converts files that are already on your device. It does not download from YouTube or other sites. Convert videos you made or have permission to use.",
      },
    ],
    faqs: [
      { q: "Can I convert MOV or WebM too?", a: "Yes. The same tool opens MP4, WebM and MOV files and saves an MP3." },
      { q: "Why did I get no audio?", a: "Some screen recordings have no sound track. Play the video first and check that you can hear it." },
      { q: "Is my video uploaded?", a: "No. The conversion runs inside your browser and the file stays on your device." },
    ],
  },
  {
    slug: "resize-image-for-instagram",
    tool: "image-resize",
    title: "Resize Image for Instagram Free Online | CodeLove",
    description:
      "Resize an image for Instagram to 1080×1080 or 1080×1350. Crop to fill or add borders so nothing is stretched. Free, in your browser, no upload.",
    label: "Resize image for Instagram",
    h1: "Resize an image for Instagram",
    intro:
      "Make a photo the right size for an Instagram post. Crop it to fill the frame, or add borders to keep the whole picture.",
    steps: [
      "Choose your photo.",
      "Under Quick Presets pick Square (1080x1080) or Portrait (1080x1350).",
      "Choose Crop to fill or Add borders, then resize and download.",
    ],
    sections: [
      {
        h2: "Instagram image sizes",
        p: "A square post is 1080 × 1080 pixels and a portrait post is 1080 × 1350. Stories and Reels covers are 1080 × 1920, which you can type in as a custom width and height. Portrait posts take up more of the screen than square ones.",
      },
      {
        h2: "Crop to fill or add borders?",
        p: "Crop to fill cuts off the edges so the photo covers the whole post. Add borders shrinks the photo until all of it fits and fills the empty space around it. Use borders for posters, group photos and anything with text near the edge.",
      },
      {
        h2: "Leave room for the profile grid",
        p: "Your profile grid shows a cropped preview of each post. Keep faces and titles near the middle so they are not cut off there.",
      },
    ],
    faqs: [
      { q: "Will the photo look stretched?", a: "Not with Crop to fill or Add borders. Only the Stretch option changes the shape of the picture." },
      { q: "Can I make a small photo bigger?", a: "You can, but it will look soft, because resizing cannot add detail. Start with a photo at least 1080 pixels wide." },
      { q: "Is my photo uploaded?", a: "No. It is resized in your browser and saved straight to your device." },
    ],
  },
];

export function getUsePage(slug: string): UsePageData {
  const page = USE_PAGES.find((p) => p.slug === slug);
  if (!page) throw new Error(`No use page "${slug}"`);
  return page;
}
