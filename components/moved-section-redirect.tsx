"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Sends old shared links like /#history on to the page that section lives on now. */
export function MovedSectionRedirect({ moved }: { moved: Record<string, string> }) {
  const router = useRouter();
  const target = JSON.stringify(moved);

  useEffect(() => {
    const href = new Map(Object.entries<string>(JSON.parse(target))).get(window.location.hash.slice(1));
    if (href) router.replace(href);
  }, [target, router]);

  return null;
}
