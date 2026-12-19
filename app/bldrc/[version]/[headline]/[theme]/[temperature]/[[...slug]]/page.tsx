"use client";

import Formv10 from "@/app/bldrc/[version]/v10";
import Formv11 from "@/app/bldrc/[version]/v11";
import Formv12 from "@/app/bldrc/[version]/v12";
import Formv13 from "@/app/bldrc/[version]/v13";
import Formv14 from "@/app/bldrc/[version]/v14";
import Formv5 from "@/app/bldrc/[version]/v5";
import Formv6 from "@/app/bldrc/[version]/v6";
import Formv7 from "@/app/bldrc/[version]/v7";
import Formv8 from "@/app/bldrc/[version]/v8";
import Formv9 from "@/app/bldrc/[version]/v9";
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

  if (version === "v6") {
    return (
      <SplashScreenV4>
        <Formv6 />
      </SplashScreenV4>
    );
  }

  if (version === "v7") {
    return (
      <SplashScreenV4>
        <Formv7 />
      </SplashScreenV4>
    );
  }

  if (version === "v8") {
    return (
      <SplashScreenV4>
        <Formv8 />
      </SplashScreenV4>
    );
  }

  if (version === "v9") {
    return (
      <SplashScreenV4>
        <Formv9 />
      </SplashScreenV4>
    );
  }

  if (version === "v10") {
    return (
      <SplashScreenV4>
        <Formv10 />
      </SplashScreenV4>
    );
  }

  if (version === "v11") {
    return (
      <SplashScreenV4>
        <Formv11 />
      </SplashScreenV4>
    );
  }

    if (version === "v12") {
    return (
      <SplashScreenV4>
        <Formv12 />
      </SplashScreenV4>
    );
  }

    if (version === "v13") {
    return (
      <SplashScreenV4>
        <Formv13 />
      </SplashScreenV4>
    );
  }

  if (version === "v14") {
    return (
      <SplashScreenV4>
        <Formv14 />
      </SplashScreenV4>
    );
  }

  return <VersionRenderer version={version} theme={theme} slug={slug} />;
}
