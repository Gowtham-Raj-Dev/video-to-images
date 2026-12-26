import { VideoCropWorkspace } from "@/components/VideoCropWorkspace";
import { UsePage, usePageMeta } from "@/components/UsePage";

const SLUG = "crop-video-to-square";

export const metadata = usePageMeta(SLUG);

export default function Page() {
  return (
    <UsePage slug={SLUG}>
      <VideoCropWorkspace />
    </UsePage>
  );
}
