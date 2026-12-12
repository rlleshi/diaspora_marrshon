import { SafetyPage } from "@/components/safety-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/siguria",
  title: "Protest safety in Albania: your rights if detained, tear gas and free legal aid | Flamingo Revolution Diaspora",
  description:
    "A practical protest guide: what to bring, what to do if police detain you or you are hit by tear gas, first aid, the 127 emergency line and unverified contacts for free legal and medical help.",
});

export default function Page() {
  return <SafetyPage locale="en" />;
}
