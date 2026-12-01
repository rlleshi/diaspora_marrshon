import { MarchPage } from "@/components/march-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "sq",
  path: "/marshimi",
  title: "Protestat në Shqipëri 2026: dhuna ndaj protestuesve dhe diaspora | Flamingo Revolution Diaspora",
  description:
    "Protestat e Revolucionit Flamingo që nga 31 maji 2026: dhuna ndaj protestuesve, arrestimet e të lënduarit sipas burimeve, shkaqet, kronologjia dhe çfarë ka bërë diaspora.",
});

export default function Page() {
  return <MarchPage locale="sq" />;
}
