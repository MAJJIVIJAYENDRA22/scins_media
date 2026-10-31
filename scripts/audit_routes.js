const http = require('http');

const routes = [
  '/',
  '/conferences',
  '/conferences/polymer-science-2026',
  '/conferences/biomaterials-tissue-engineering-2026',
  '/conferences/green-sustainable-chemistry-2026',
  '/register',
  '/about',
  '/contact',
  '/terms',
  '/terms-and-conditions',
  '/admin',
  '/sitemap.xml',
  '/robots.txt',
  '/api/v1/health',
  '/api/v1/conferences',
  '/api/v1/conferences/1',
  '/api/v1/speakers',
  '/api/v1/sessions',
  '/api/v1/schedule-items',
  '/api/v1/registration-categories?conference_id=1',
  '/api/v1/registration-categories?conference_id=2',
  '/api/v1/registration-categories?conference_id=3',
  '/api/v1/testimonials',
  '/api/v1/terms',
  '/api/v1/faqs'
];

(async () => {
  let failCount = 0;
  for (const route of routes) {
    await new Promise((resolve) => {
      http.get('http://localhost:3000' + route, (res) => {
        let len = 0;
        res.on('data', c => len += c.length);
        res.on('end', () => {
          const ok = res.statusCode >= 200 && res.statusCode < 400;
          if (!ok) failCount++;
          console.log((ok ? '✓ PASS' : '✗ FAIL') + ' [' + res.statusCode + '] ' + route + ' (' + len + ' bytes)');
          resolve();
        });
      }).on('error', (e) => {
        failCount++;
        console.log('✗ ERROR ' + route + ': ' + e.message);
        resolve();
      });
    });
  }
  console.log('\nAudit Completed. Failures:', failCount);
  process.exit(failCount > 0 ? 1 : 0);
})();
