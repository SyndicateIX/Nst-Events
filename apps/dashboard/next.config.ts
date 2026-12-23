import type { NextConfig } from "next";

function resolveApiInternalUrl(): string | null {
  const configured =
    process.env.API_INTERNAL_URL ||
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL;

  if (configured && /^https?:\/\//i.test(configured.trim())) {
    return configured.trim().replace(/\/+$/, '');
  }

  if (process.env.NODE_ENV === 'production') {
    // On Vercel without an explicit backend URL, avoid rewriting to the
    // Kubernetes-only `nst-api-service` hostname (which causes 502 DNS_HOSTNAME_NOT_FOUND).
    if (process.env.VERCEL === '1') {
      return null;
    }
    return 'http://nst-api-service';
  }

  return 'http://localhost:3001';
}

const apiInternalUrl = resolveApiInternalUrl();

const nextConfig: NextConfig = {
  output: 'standalone',
  devIndicators: false,
  images: {
    dangerouslyAllowSVG: false,
  },
  async rewrites() {
    if (!apiInternalUrl) {
      return { beforeFiles: [], fallback: [] };
    }

    return {
      beforeFiles: [
        {
          source: '/clubs',
          has: [{ type: 'header', key: 'x-client-platform' }],
          destination: `${apiInternalUrl}/clubs`,
        },
        {
          source: '/clubs/:path*',
          has: [{ type: 'header', key: 'x-client-platform' }],
          destination: `${apiInternalUrl}/clubs/:path*`,
        },
        {
          source: '/users',
          has: [{ type: 'header', key: 'x-client-platform' }],
          destination: `${apiInternalUrl}/users`,
        },
        {
          source: '/users/:path*',
          has: [{ type: 'header', key: 'x-client-platform' }],
          destination: `${apiInternalUrl}/users/:path*`,
        },
        {
          source: '/v1/:path*',
          destination: `${apiInternalUrl}/v1/:path*`,
        },
        {
          source: '/auth/:path*',
          destination: `${apiInternalUrl}/auth/:path*`,
        },
      ],
      fallback: [
        {
          source: '/clubs',
          destination: `${apiInternalUrl}/clubs`,
        },
        {
          source: '/clubs/:path*',
          destination: `${apiInternalUrl}/clubs/:path*`,
        },
        {
          source: '/users',
          destination: `${apiInternalUrl}/users`,
        },
        {
          source: '/users/:path*',
          destination: `${apiInternalUrl}/users/:path*`,
        },
        {
          source: '/v1/:path*',
          destination: `${apiInternalUrl}/v1/:path*`,
        },
        {
          source: '/auth/:path*',
          destination: `${apiInternalUrl}/auth/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;
