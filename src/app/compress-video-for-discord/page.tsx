import { VideoCompressorWorkspace } from "@/components/VideoCompressorWorkspace";
import { UsePage, usePageMeta } from "@/components/UsePage";

const SLUG = "compress-video-for-discord";

export const metadata = usePageMeta(SLUG);

export default function Page() {
  return (
    <UsePage slug={SLUG}>
      <VideoCompressorWorkspace />
    </UsePage>
  );
}
