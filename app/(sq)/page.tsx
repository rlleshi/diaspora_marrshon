import { HomePage } from "@/components/home-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "sq",
  path: "/",
  title: "Revolucioni Flamingo i diasporës: shqiptarët jashtë vendit në protestat e Tiranës | Flamingo Revolution Diaspora",
  description:
    "Protestat kundër qeverisë në Tiranë që nga 31 maji 2026 dhe shqiptarët jashtë vendit që iu bashkuan: pjesëmarrja ditë pas dite, harta e protestave në botë, siguria në protestë, skandalet e qeverisë Rama dhe njohja e të folurit shqip.",
});

export default function Page() {
  return <HomePage locale="sq" />;
}
