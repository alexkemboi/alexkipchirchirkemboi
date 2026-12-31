/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async redirects() {
    // Business systems moved into Selected work
    return [{ source: '/solutions', destination: '/portfolio', permanent: true }]
  },
}

module.exports = nextConfig
