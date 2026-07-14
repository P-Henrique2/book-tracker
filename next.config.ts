import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      //Google Books cover thumbnails
      { protocol: "https", hostname: "books.google.com" },
      //Open Library covers, kept for when that source is wired in
      { protocol: "https", hostname: "covers.openlibrary.org" },
      /*Manually-entered books can point to any host for their cover URL —
      next/image requires an explicit allowlist, so this wildcard covers
      that case. Search-sourced covers still only ever come from the two
      hosts above; this pattern exists purely for user-typed URLs.*/
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
