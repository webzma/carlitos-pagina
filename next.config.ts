import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El cliente de Turso trae binarios nativos para el modo archivo local: no se empaqueta
  serverExternalPackages: ["@libsql/client", "libsql"],
  // Recordatorio de actualizaciones de seguridad de Next.js (revisión manual)
  experimental: {
    agentUpgrade: "security",
    // Las fotos de las rifas se comprimen en el navegador, pero pueden superar 1 MB
    serverActions: { bodySizeLimit: "5mb" },
  },
};

export default nextConfig;
