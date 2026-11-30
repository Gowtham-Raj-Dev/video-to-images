import type { Metadata } from "next";
import CommunityBoard from "@/components/CommunityBoard";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Community Messages — Frame & Video Tool Feedback",
  description:
    "Share feedback, request frame extraction or compression features, or report bugs for Frame Studio (videotoimages.codelove.in).",
  path: "/community",
});

export default function CommunityPage() {
  return (
    <section className="container-px w-full py-10">
      <CommunityBoard
        site="videotoimages.codelove.in"
        siteName="Video to Images"
        subtitle="Request new frame extraction formats, compression presets, audio/video tools, or report bugs. Replies from Gowtham appear right here."
        topics={["Frame Extractor", "Video Compressor", "Video to MP3", "Crop / Resize", "Image Tools"]}
        placeholder="Which frame, video, or image tool feature would you like added?"
        theme="auto"
        accent="#6366f1"
        accentInk="#ffffff"
      />
    </section>
  );
}
