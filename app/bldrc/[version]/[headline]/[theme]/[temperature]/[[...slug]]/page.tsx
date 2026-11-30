"use client";

import Formv5 from "@/app/bldrc/[version]/v5";
import SplashScreenV4 from "@/app/components/SplashScreen/SplashScreenV4";
import VersionRenderer from "@/components/version-renderer";
import { useParams } from "next/navigation";

export default function Home() {
  const { version, theme, slug } = useParams<{
    version?: string;
    theme?: string;
    slug?: string[];
  }>();

  if (version === "v5") {
    return (
      <SplashScreenV4>
        <Formv5 />
      </SplashScreenV4>
    );
  }

  return <VersionRenderer version={version} theme={theme} slug={slug} />;
}
