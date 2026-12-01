import { RootDocument, rootMetadata, rootViewport } from "@/components/root-document";
import "../flamingo-tokens.css";
import "../globals.css";
import "../flamingo.css";

export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
