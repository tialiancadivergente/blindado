"use client";

import VersionRenderer from "@/app/tribo/components/version-renderer";
import { useParams } from "next/navigation";

export default function Home() {
  const { version } = useParams<{
    version?: string;
  }>();

  return <VersionRenderer version={version} />;
}