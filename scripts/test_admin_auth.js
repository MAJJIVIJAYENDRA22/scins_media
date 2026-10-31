const http = require('http');

function post(path, body, token) {
  return new Promise((resolve) => {
    const data = JSON.stringify(body || {});
    const headers = {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data)
    };
    if (token) headers['Authorization'] = 'Bearer ' + token;
    const req = http.request({
      hostname: 'localhost',
      port: 3000,
      path,
      method: 'POST',
      headers
    }, (res) => {
      let raw = '';
      res.on('data', c => raw += c);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(raw) });
        } catch {
          resolve({ status: res.statusCode, raw });
        }
      });
    });
    req.on('error', (err) => resolve({ status: 500, error: err.message }));
    req.write(data);
    req.end();
  });
}

function get(path, token) {
  return new Promise((resolve) => {
    const headers = {};
    if (token) headers['Authorization'] = 'Bearer ' + token;
    http.get({
      hostname: 'localhost',
      port: 3000,
      path,
      headers
    }, (res) => {
      let raw = '';
      res.on('data', c => raw += c);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(raw) });
        } catch {
          resolve({ status: res.statusCode, raw });
        }
      });
    }).on('error', (err) => resolve({ status: 500, error: err.message }));
  });
}

(async () => {
  console.log('Testing Admin Authentication & Authorization:');

  // Test 1: Bad login credentials
  const badLogin = await post('/api/v1/auth/login', { email: 'admin@scinsmedia.com', password: 'wrongpassword123' });
  console.log('Test 1 (Bad Login): status =', badLogin.status, 'success =', badLogin.data?.success, badLogin.status === 401 ? '✓ PASS' : '✗ FAIL');

  // Test 2: Valid login
  const validLogin = await post('/api/v1/auth/login', { email: 'admin@scinsmedia.com', password: 'admin' });
  console.log('Test 2 (Valid Login): status =', validLogin.status, 'token received =', Boolean(validLogin.data?.data?.token), validLogin.status === 200 ? '✓ PASS' : '✗ FAIL');
  const token = validLogin.data?.data?.token;

  // Test 3: Protected route WITHOUT token
  const unauth = await get('/api/v1/audit-logs');
  console.log('Test 3 (Protected Route without Token): status =', unauth.status, unauth.status === 401 ? '✓ PASS' : '✗ FAIL');

  // Test 4: Protected route WITH token
  const authRoute = await get('/api/v1/audit-logs', token);
  console.log('Test 4 (Protected Route with Token): status =', authRoute.status, 'logs count =', authRoute.data?.data?.length, authRoute.status === 200 ? '✓ PASS' : '✗ FAIL');

  // Test 5: Verify auth status endpoint (/api/v1/auth/me)
  const authMe = await get('/api/v1/auth/me', token);
  console.log('Test 5 (Auth /me Endpoint): status =', authMe.status, 'user email =', authMe.data?.data?.email, authMe.status === 200 ? '✓ PASS' : '✗ FAIL');

  // Test 6: Verify auth status endpoint (/api/v1/auth/me) WITHOUT token
  const unauthMe = await get('/api/v1/auth/me');
  console.log('Test 6 (Auth /me Endpoint without Token): status =', unauthMe.status, unauthMe.status === 401 ? '✓ PASS' : '✗ FAIL');
})();
