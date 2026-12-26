import { VideoToMp3Workspace } from "@/components/VideoToMp3Workspace";
import { UsePage, usePageMeta } from "@/components/UsePage";

const SLUG = "mp4-to-mp3";

export const metadata = usePageMeta(SLUG);

export default function Page() {
  return (
    <UsePage slug={SLUG}>
      <VideoToMp3Workspace />
    </UsePage>
  );
}
