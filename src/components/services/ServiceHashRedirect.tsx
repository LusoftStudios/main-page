"use client";

import { useEffect } from "react";
import { useRouter } from "@/i18n/navigation";
import { isServiceId } from "@/lib/site-config";

export function ServiceHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash && isServiceId(hash)) {
      router.replace({
        pathname: "/services/[slug]",
        params: { slug: hash },
      });
    }
  }, [router]);

  return null;
}
