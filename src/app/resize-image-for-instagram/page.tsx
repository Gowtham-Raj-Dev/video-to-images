import { ImageResizeWorkspace } from "@/components/ImageResizeWorkspace";
import { UsePage, usePageMeta } from "@/components/UsePage";

const SLUG = "resize-image-for-instagram";

export const metadata = usePageMeta(SLUG);

export default function Page() {
  return (
    <UsePage slug={SLUG}>
      <ImageResizeWorkspace />
    </UsePage>
  );
}
