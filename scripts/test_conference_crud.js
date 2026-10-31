const http = require('http');

function request(path, method, body, token) {
  return new Promise((resolve) => {
    const data = body ? JSON.stringify(body) : '';
    const headers = {};
    if (data) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = Buffer.byteLength(data);
    }
    if (token) headers['Authorization'] = 'Bearer ' + token;

    const req = http.request({
      hostname: 'localhost',
      port: 3000,
      path,
      method,
      headers
    }, (res) => {
      let raw = '';
      res.on('data', c => raw += c);
      res.on('end', () => {
        try { resolve({ status: res.statusCode, data: JSON.parse(raw) }); }
        catch { resolve({ status: res.statusCode, raw }); }
      });
    });
    req.on('error', (err) => resolve({ status: 500, error: err.message }));
    if (data) req.write(data);
    req.end();
  });
}

(async () => {
  console.log('=== End-to-End Testing of Admin Conference Management Workflow ===');

  // Step 1: Admin Login
  const loginRes = await request('/api/v1/auth/login', 'POST', { email: 'admin@scinsmedia.com', password: 'admin' });
  const token = loginRes?.data?.data?.token;
  if (!token) {
    console.error('Failed to authenticate admin');
    process.exit(1);
  }
  console.log('1. Admin Login: ✓ PASS');

  // Step 2: Create New Conference
  const createPayload = {
    title: 'World Nanotech & Advanced Materials Symposium 2026',
    short_title: 'Nanotech 2026',
    slug: 'world-nanotech-advanced-materials-2026',
    theme: 'Next-Generation Nanoscale Synthesis and Characterization',
    description: 'Premier global forum bringing together nanotechnologists, quantum physicists, and materials scientists.',
    domain: 'Nanotechnology & Materials',
    city: 'Zurich',
    country: 'Switzerland',
    venue: 'Zurich Convention Center',
    start_date: '2026-11-10',
    end_date: '2026-11-12',
    mode: 'hybrid',
    status: 'draft',
    conference_code: 'NANO-2026-TEST'
  };

  const createRes = await request('/api/v1/conferences', 'POST', createPayload, token);
  const createdConf = createRes?.data?.data;
  const confId = createdConf?.id;
  const confSlug = createdConf?.slug;
  console.log('2. Create Conference: status =', createRes.status, 'ID =', confId, 'Slug =', confSlug, (createRes.status === 201 && confId) ? '✓ PASS' : '✗ FAIL');

  if (!confId) process.exit(1);

  // Step 3: Edit Conference (Updating theme, preserving slug)
  const updatePayload = {
    ...createdConf,
    theme: 'Next-Generation Nanoscale Synthesis and Characterization - Updated Edition',
    hotel_name: 'The Dolder Grand Zurich',
    accommodation_price_per_day: 180
  };
  const updateRes = await request('/api/v1/conferences/' + confId, 'PUT', updatePayload, token);
  const updatedConf = updateRes?.data?.data;
  const slugPreserved = updatedConf?.slug === confSlug;
  console.log('3. Edit Conference: status =', updateRes.status, 'Slug Preserved =', slugPreserved, (updateRes.status === 200 && slugPreserved) ? '✓ PASS' : '✗ FAIL');

  // Step 4: Add Package (Step 12) strictly assigned to this conference
  const catPayload = {
    conference_id: confId,
    name: 'Full Academic Speaker Pass',
    price: 850,
    early_bird_price: 650,
    currency: 'USD',
    is_active: true,
    display_order: 1
  };
  const catRes = await request('/api/v1/registration-categories', 'POST', catPayload, token);
  const createdCat = catRes?.data?.data;
  console.log('4. Add Conference Package: status =', catRes.status, 'Pkg ID =', createdCat?.id, 'Conf ID =', createdCat?.conference_id, (catRes.status === 201 && createdCat?.conference_id === confId) ? '✓ PASS' : '✗ FAIL');

  // Step 5: Add Committee Member to this conference
  const commPayload = {
    conference_id: confId,
    name: 'Prof. Markus Von Bergen, Ph.D.',
    designation: 'Chair of Nanomaterials',
    institution: 'ETH Zurich',
    country: 'Switzerland',
    committee_role: 'Honorary Conference Chair',
    display_order: 1,
    is_published: true
  };
  const commRes = await request('/api/v1/committee', 'POST', commPayload, token);
  const createdComm = commRes?.data?.data;
  console.log('5. Add Committee Member: status =', commRes.status, 'Member ID =', createdComm?.id, (commRes.status === 201 && createdComm?.id) ? '✓ PASS' : '✗ FAIL');

  // Step 6: Test Reorder Committee
  if (createdComm?.id) {
    const reorderRes = await request('/api/v1/committee/reorder', 'PUT', {
      orders: [{ id: createdComm.id, display_order: 1 }]
    }, token);
    console.log('6. Reorder Committee: status =', reorderRes.status, reorderRes.status === 200 ? '✓ PASS' : '✗ FAIL');
  }

  // Step 7: Update Display Order of Conference
  const orderRes = await request('/api/v1/conferences/' + confId + '/order', 'PATCH', { display_order: 99 }, token);
  console.log('7. Update Conference Display Order: status =', orderRes.status, orderRes.status === 200 ? '✓ PASS' : '✗ FAIL');

  // Step 8: Update Conference Status to Published
  const pubRes = await request('/api/v1/conferences/' + confId + '/status', 'PATCH', { status: 'published' }, token);
  console.log('8. Publish Conference: status =', pubRes.status, 'status =', pubRes?.data?.data?.status, pubRes.status === 200 ? '✓ PASS' : '✗ FAIL');

  // Step 9: Delete Test Conference
  const delRes = await request('/api/v1/conferences/' + confId, 'DELETE', null, token);
  console.log('9. Delete Conference: status =', delRes.status, delRes.status === 200 ? '✓ PASS' : '✗ FAIL');

  // Step 10: Verify Deletion (Conference must NOT exist anymore)
  const getDel = await request('/api/v1/conferences/' + confId, 'GET', null);
  console.log('10. Verify Deletion: status =', getDel.status, getDel.status === 404 ? '✓ PASS (Deleted successfully and does not reappear)' : '✗ FAIL');
})();
