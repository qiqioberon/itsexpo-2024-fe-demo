/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const redirects = [
      {
        source: '/login',
        destination: '/auth/login',
        permanent: true,
      },
      {
        source: '/register',
        destination: '/auth/register',
        permanent: true,
      },
      {
        source: '/admin',
        destination: '/admin/gigs',
        permanent: true,
      },
    ];

    if (process.env.NEXT_PUBLIC_RUN_MODE === 'production') {
      return [
        ...redirects,
        {
          source: '/sandbox/:slug*',
          destination: '/not-found',
          permanent: true,
        },
      ];
    }
    return redirects;
  },

  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, PUT, DELETE, OPTIONS',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'Content-Type, Authorization',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
