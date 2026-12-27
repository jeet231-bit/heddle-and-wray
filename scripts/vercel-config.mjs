/** Builds vercel.json from the site's real routes. Any other address gets 404.html with a 404 status. */
export function vercelConfig(routes) {
  const config = {
    $schema: 'https://openapi.vercel.sh/vercel.json',
    framework: 'vite',
    buildCommand: 'npm run build',
    outputDirectory: 'dist',
    trailingSlash: false,
    rewrites: routes.filter((r) => r !== '/').map((r) => ({ source: r, destination: `${r}.html` })),
    headers: [
      { source: '/photos/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ],
  }
  return JSON.stringify(config, null, 2) + '\n'
}
