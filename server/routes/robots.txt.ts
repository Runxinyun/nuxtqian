// server/routes/robots.txt.ts   ← 必须放 routes 目录！
export default defineEventHandler((event) => {
  const host = getHeader(event, 'host');
  const protocol =
    getHeader(event, 'x-forwarded-proto') === 'https' || event.node.req.headers['x-forwarded-proto'] === 'https'
      ? 'https'
      : 'http';
  const baseUrl = `${protocol}://${host}`;

  const robots = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;

  setHeader(event, 'Content-Type', 'text/plain');
  setHeader(event, 'Cache-Control', 'public, max-age=3600'); // 1小时缓存足够
  return robots;
});
