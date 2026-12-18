"use client";

import Formv5 from "@/app/tribo/[version]/v5";
import SplashScreenV4 from "@/app/components/SplashScreen/SplashScreenV4";

type VersionRendererProps = {
  version?: string;
};

export function VersionRenderer({ version }: VersionRendererProps) {
  if (version === "v5") {
    return (
      <SplashScreenV4>
        <Formv5 />
      </SplashScreenV4>
    );
  }

  return null;
}

export default VersionRenderer;