const http = require('http');
const { app } = require('./src/server');

const TEST_PORT = 5099;
let testServer;

const request = (method, path, body = null, headers = {}) => {
  return new Promise((resolve, reject) => {
    const postData = body ? JSON.stringify(body) : null;
    const reqHeaders = {
      'Content-Type': 'application/json',
      ...headers,
    };
    if (postData) {
      reqHeaders['Content-Length'] = Buffer.byteLength(postData);
    }

    const req = http.request(
      {
        hostname: 'localhost',
        port: TEST_PORT,
        path,
        method,
        headers: reqHeaders,
      },
      (res) => {
        let resData = '';
        res.on('data', chunk => resData += chunk);
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(resData) });
          } catch (e) {
            resolve({ status: res.statusCode, body: resData });
          }
        });
      }
    );

    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
};

async function runTests() {
  console.log('--- STARTING BACKEND REST API TEST SUITE ---');
  let passed = 0;
  let failed = 0;

  const assert = (condition, testName) => {
    if (condition) {
      console.log(`  ✓ ${testName}`);
      passed++;
    } else {
      console.error(`  ❌ FAILED: ${testName}`);
      failed++;
    }
  };

  try {
    // 1. Healthcheck
    const health = await request('GET', '/api/health');
    assert(health.status === 200 && health.body.success === true, 'GET /api/health should return 200 OK');

    // 2. Auth Login (Buyer)
    const buyerLogin = await request('POST', '/api/auth/login', {
      email: 'buyer@demo.com',
      password: 'password123',
    });
    assert(buyerLogin.status === 200 && buyerLogin.body.token, 'POST /api/auth/login should authenticate buyer');
    const buyerToken = buyerLogin.body?.token;

    // 3. Auth Login (Admin)
    const adminLogin = await request('POST', '/api/auth/login', {
      email: 'swapnilpujarisp3131@gmail.com',
      password: 'swapnil@31',
    });
    assert(adminLogin.status === 200 && adminLogin.body.token, 'POST /api/auth/login should authenticate admin');
    const adminToken = adminLogin.body?.token;

    // 4. Auth Me
    const me = await request('GET', '/api/auth/me', null, { Authorization: `Bearer ${buyerToken}` });
    assert(me.status === 200 && me.body.user.email === 'buyer@demo.com', 'GET /api/auth/me with JWT should return profile');

    // 5. Get Properties (All)
    const props = await request('GET', '/api/properties');
    assert(props.status === 200 && props.body.data.length > 0, `GET /api/properties should return ${props.body.data?.length} listings`);
    const samplePropId = props.body.data[0]._id;

    // 6. Property Filters
    const rajProps = await request('GET', '/api/properties?locality=Rajarampuri');
    assert(rajProps.status === 200 && rajProps.body.data.length > 0, 'GET /api/properties?locality=Rajarampuri should filter by locality');

    // 7. Get Property By ID
    const singleProp = await request('GET', `/api/properties/${samplePropId}`);
    assert(singleProp.status === 200 && singleProp.body.data._id === samplePropId, 'GET /api/properties/:id should return single listing');

    // 8. AI Price Prediction
    const prediction = await request('POST', '/api/predictions/predict', {
      city: 'Kolhapur',
      locality: 'Rajarampuri',
      propertyType: 'Flat / Apartment',
      area: 1200,
      bhk: '2 BHK',
    });
    assert(prediction.status === 200 && prediction.body.data.predictedPrice > 0, `POST /api/predictions/predict should return valuation (₹${prediction.body.data?.predictedPrice})`);

    // 9. AI Recommendations
    const recs = await request('GET', '/api/recommendations?locality=Rajarampuri');
    assert(recs.status === 200 && recs.body.data.length > 0, 'GET /api/recommendations should return scored properties');

    // 10. Investment Analysis
    const invest = await request('GET', `/api/analytics/investment/${samplePropId}`);
    assert(invest.status === 200 && invest.body.data.rentalAnalytics, 'GET /api/analytics/investment/:id should return rental & capital metrics');

    // 11. AI Assistant Chatbot
    const chat = await request('POST', '/api/chat', { message: 'Show properties in Rajarampuri' });
    assert(chat.status === 200 && chat.body.reply.length > 0, 'POST /api/chat should provide contextual response');

    // 12. Inquiry Submission
    const inq = await request('POST', '/api/inquiries', {
      propertyId: samplePropId,
      name: 'Rohan Sharma',
      email: 'rohan@example.com',
      phone: '+91 98900 11223',
      message: 'I would like to schedule a site visit this Saturday.',
    });
    assert(inq.status === 201, 'POST /api/inquiries should register buyer inquiry');

    // 13. Admin Stats (Role protected)
    const stats = await request('GET', '/api/admin/stats', null, { Authorization: `Bearer ${adminToken}` });
    assert(stats.status === 200 && stats.body.data.totalProperties > 0, 'GET /api/admin/stats should return dashboard statistics for Admin');

    console.log(`\n===================================`);
    console.log(`TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
    console.log(`===================================`);

    if (testServer) testServer.close();
    process.exit(failed > 0 ? 1 : 0);
  } catch (err) {
    console.error('Test Suite Exception:', err);
    if (testServer) testServer.close();
    process.exit(1);
  }
}

// Start test server on dedicated test port
testServer = app.listen(TEST_PORT, () => {
  runTests();
});
