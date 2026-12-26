import { VideoToImages } from "@/components/VideoToImages";
import { UsePage, usePageMeta } from "@/components/UsePage";

const SLUG = "video-to-image-sequence";

export const metadata = usePageMeta(SLUG);

export default function Page() {
  return (
    <UsePage slug={SLUG}>
      <VideoToImages />
    </UsePage>
  );
}
