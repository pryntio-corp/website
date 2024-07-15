/** @type {import('next').NextConfig} */
const nextConfig = {
  skipTrailingSlashRedirect: true,
  trailingSlash: true,
  output: 'export',
  distDir: 'build'
};

export default nextConfig;
