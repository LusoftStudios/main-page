import { generateLandingMetadata } from "@/lib/seo/landing-metadata";
import { LandingPage } from "@/components/landing/LandingPage";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return generateLandingMetadata(locale, "socialMediaCr");
}

export default function Page({ params }: Props) {
  return <LandingPage landingId="socialMediaCr" params={params} />;
}
