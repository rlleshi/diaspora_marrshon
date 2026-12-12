import { SafetyPage } from "@/components/safety-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "sq",
  path: "/siguria",
  title: "Siguria në protestë: të drejtat e tua, gazi lotsjellës dhe ndihma juridike falas | Flamingo Revolution Diaspora",
  description:
    "Udhëzues praktik për protestën: çfarë të marrësh me vete, çfarë të bësh nëse të ndalon policia ose të zë gazi lotsjellës, ndihma e parë, urgjenca 127 dhe kontakte (të pakonfirmuara) për ndihmë juridike e mjekësore falas.",
});

export default function Page() {
  return <SafetyPage locale="sq" />;
}
