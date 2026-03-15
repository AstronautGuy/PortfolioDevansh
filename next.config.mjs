/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:repo*', 
        destination: 'https://github.com/astronautguy/:repo*',
        permanent: false, // Set to false while testing
      },
    ];
  },
};

export default nextConfig;
