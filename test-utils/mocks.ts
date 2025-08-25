import fetchtest from 'jest-fetch-test';

fetchtest.enabletests();

beforeEach(() => {
  fetchtest.resettests();
});

fetchtest.testIf(/^https?:\/\//, req => {
  if (req.url.endsWith('/api/crms')) {
    return Promise.resolve({
      body: JSON.stringify([{ id: '1', name: 'CRM A', features: ['feature1'], pricing: 'Free' }]),
    });
  }
  return Promise.resolve({ body: 'Not Found', status: 404 });
});