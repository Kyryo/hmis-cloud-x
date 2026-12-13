// @ts-check
import node from "@astrojs/node";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";

const src = (path) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

// Marketing site for Sigma HMIS. Pages are prerendered; the blog renders on
// demand so new posts appear without a rebuild.
export default defineConfig({
  output: "static",
  adapter: node({ mode: "standalone" }),
  integrations: [react()],
  // Product pages moved under /products. Keep the old addresses working.
  redirects: {
    "/features": "/products/front-desk",
    "/our-products": "/products",
    "/solutions/operations": "/products/pharmacy",
    "/solutions/outpatient": "/products/outpatient",
    "/solutions/inpatient": "/products/inpatient",
    "/solutions/dental": "/products/dental",
    "/solutions/theatre": "/products/theatre",
    "/solutions/therapy": "/products/therapy",
    "/solutions/laboratory": "/products/laboratory",
    "/solutions/radiology": "/products/radiology",
    "/solutions/occupational-health": "/products/occupational-health",
    "/solutions/billing": "/products/billing",
    "/solutions/claims": "/products/claims",
    "/solutions/payments": "/products/payments",
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": src(""),
        // The brand components were written for Next.js. These shims keep
        // their imports working without pulling Next into the site.
        "next/link": src("shims/next-link.tsx"),
        "next/image": src("shims/next-image.tsx"),
      },
    },
  },
});
