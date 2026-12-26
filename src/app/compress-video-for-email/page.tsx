import { VideoCompressorWorkspace } from "@/components/VideoCompressorWorkspace";
import { UsePage, usePageMeta } from "@/components/UsePage";

const SLUG = "compress-video-for-email";

export const metadata = usePageMeta(SLUG);

export default function Page() {
  return (
    <UsePage slug={SLUG}>
      <VideoCompressorWorkspace />
    </UsePage>
  );
}
