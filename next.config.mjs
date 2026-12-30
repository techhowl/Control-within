const REPLACED_IMAGES = {
  "/2ndfold.png": "/2ndfold.webp",
  "/about-1.png": "/about-1.webp",
  "/hero_4.png": "/hero_4.webp",
  "/implant_1.png": "/implant_1.webp",
  "/implant_2ndfold.png": "/implant_2ndfold-v2.webp",
  "/implant_process_1.png": "/implant_process_1.webp",
  "/implant_process_2.png": "/implant_process_2.webp",
  "/implant_process_3.png": "/implant_process_3.webp",
  "/implant_process_4.png": "/implant_process_4.webp",
  "/ius_2ndfold.png": "/ius_2ndfold.webp",
  "/IUS_1.png": "/IUS_1.webp",
  "/IUS_process.png": "/IUS_process.webp",
  "/ius_process_2.png": "/ius_process_2.webp",
  "/ius_process_3.png": "/ius_process_3.webp",
  "/ius_process_4.png": "/ius_process_4.webp",
  "/IUS-process-5.png": "/IUS-process-5.webp",
  "/newsection_implant_bg.png": "/newsection_implant_bg.webp",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Dev-only: let a tunnel host (cloudflared/ngrok/localtunnel) load the dev
  // server's client assets. Without this, Next blocks cross-origin dev requests,
  // so the page renders but client JS never hydrates and the locator modal
  // won't open.
  allowedDevOrigins: ["*.trycloudflare.com", "*.ngrok-free.app", "*.loca.lt"],

  // These PNGs were replaced by much smaller WebP files. Old addresses keep
  // working for pages already open or cached, and for any outside link.
  async redirects() {
    return Object.entries(REPLACED_IMAGES).map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }));
  },
};

export default nextConfig;
