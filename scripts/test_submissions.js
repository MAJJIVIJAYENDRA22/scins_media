const http = require('http');

function post(path, body) {
  return new Promise((resolve) => {
    const data = JSON.stringify(body || {});
    const headers = {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data)
    };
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
  console.log('Testing Abstract Submissions & Enquiries:');

  // Test 1: Submit Abstract
  const abstractPayload = {
    conference_id: 1,
    title: 'Advanced Sustainable Polymers in Tissue Engineering',
    abstract_text: 'This study investigates renewable bio-based polymers synthesized for tissue regeneration and surgical scaffolds.',
    keywords: 'biopolymers, tissue engineering, regenerative medicine',
    research_domain: 'Biomaterials & Bioengineering',
    presentation_preference: 'Oral',
    primary_author_name: 'Dr. Jane Smith, Ph.D.',
    primary_author_email: 'jane.smith@stanford.edu',
    primary_author_phone: '+1 (650) 723-2300',
    primary_author_affiliation: 'Stanford Bioengineering Department',
    primary_author_country: 'United States'
  };

  const absRes = await post('/api/v1/abstracts', abstractPayload);
  console.log('Test 1 (Submit Abstract): status =', absRes.status, 'submission_id =', absRes.data?.data?.submission_id, absRes.status === 201 || absRes.status === 200 ? '✓ PASS' : '✗ FAIL');

  // Test 2: Contact Form Submission
  const contactPayload = {
    name: 'Prof. Alexander Wright',
    email: 'a.wright@oxford.ac.uk',
    phone: '+44 1865 270000',
    subject: 'Inquiry regarding Plenary Keynote Session Schedule',
    message: 'Could you please confirm the travel logistics and audiovisual equipment specifications for the keynote plenary hall?',
    conference_id: 1
  };
  const contactRes = await post('/api/v1/contact', contactPayload);
  console.log('Test 2 (Contact Us Form): status =', contactRes.status, 'success =', contactRes.data?.success, contactRes.status === 200 || contactRes.status === 201 ? '✓ PASS' : '✗ FAIL');

  // Test 3: Brochure Enquiry Submission
  const brochurePayload = {
    conference_id: 1,
    conference_name: '2nd World Congress on Biopolymers & Bioplastics',
    full_name: 'Dr. Elena Rostova',
    email: 'elena.rostova@sorbonne.fr',
    mobile_number: '+33 1 40 46 22 11',
    country: 'France',
    query_message: 'Requesting updated scientific session track brochure and exhibitor sponsorship prospectus.'
  };
  const brochureRes = await post('/api/v1/brochure-enquiries', brochurePayload);
  console.log('Test 3 (Brochure Enquiry): status =', brochureRes.status, 'success =', brochureRes.data?.success, brochureRes.status === 200 || brochureRes.status === 201 ? '✓ PASS' : '✗ FAIL');
})();
