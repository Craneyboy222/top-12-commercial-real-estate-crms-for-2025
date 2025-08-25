import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  globalSetup: async ({ baseURL }) => {
    // Perform global setup, such as database seeding
  },
  globalTeardown: async () => {
    // Cleanup after tests run
  },
};

export default config;