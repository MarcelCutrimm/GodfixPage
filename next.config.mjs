/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // GitHub Pages em subpasta? Descomente e coloque o nome do repositório:
  // basePath: "/nome-do-repositorio",
};
export default nextConfig;
