/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { dev }) => {
    // Windows + OneDrive can corrupt webpack's filesystem cache under `.next/cache`,
    // causing intermittent ENOENT / MODULE_NOT_FOUND errors in dev.
    // Disabling persistent cache in dev avoids "internal server error" loops.
    if (dev) {
      config.cache = false
    }
    return config
  },
}

module.exports = nextConfig
