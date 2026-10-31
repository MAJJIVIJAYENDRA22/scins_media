const http = require('http');

function post(path, body) {
  return new Promise((resolve) => {
    const data = JSON.stringify(body);
    const req = http.request({
      hostname: 'localhost',
      port: 3000,
      path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    }, (res) => {
      let raw = '';
      res.on('data', c => raw += c);
      res.on('end', () => {
        try { resolve({ status: res.statusCode, data: JSON.parse(raw) }); }
        catch { resolve({ status: res.statusCode, raw }); }
      });
    });
    req.on('error', (err) => resolve({ status: 500, error: err.message }));
    req.write(data);
    req.end();
  });
}

(async () => {
  console.log('Testing Delegate Registration:');

  const payload = {
    conference_id: 1,
    first_name: 'Dr. Michael',
    last_name: 'Chang',
    email: 'm.chang' + Date.now() + '@mit.edu',
    phone: '+1 (617) 253-1000',
    country: 'United States',
    institution: 'MIT Department of Materials Science',
    department: 'Polymer Synthesis Lab',
    designation: 'Associate Professor',
    attendance_mode: 'In-Person',
    accommodation_required: true,
    accommodation_days: 3,
    currency: 'USD',
    selected_categories: [
      { id: 1, name: 'Speaker', quantity: 1 }
    ]
  };

  const res = await post('/api/v1/registrations', payload);
  console.log('Registration Status:', res.status, 'Success:', res.data?.success);
  console.log('Registration ID:', res.data?.data?.registration_id);
  console.log('Amount:', res.data?.data?.amount, res.data?.data?.currency);
  console.log('Accommodation:', res.data?.data?.accommodation_days, 'days at', res.data?.data?.accommodation_rate, '/day =', res.data?.data?.accommodation_amount);
  console.log('Passes:', res.data?.data?.category_name);

  const passed = res.status === 201 && res.data?.success && res.data?.data?.registration_id;
  console.log('Result:', passed ? '✓ PASS' : '✗ FAIL');
})();
