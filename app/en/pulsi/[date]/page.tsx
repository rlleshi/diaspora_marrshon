import { NightPage, nightMetadata } from "@/components/night-page";
import { participation } from "@/data/participation";

type Props = { params: Promise<{ date: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return participation.map((d) => ({ date: d.date }));
}

export async function generateMetadata({ params }: Props) {
  return nightMetadata((await params).date, "en");
}

export default async function Page({ params }: Props) {
  return <NightPage date={(await params).date} locale="en" />;
}
