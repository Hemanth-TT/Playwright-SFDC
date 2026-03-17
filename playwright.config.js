// @ts-check
import { devices } from '@playwright/test';
import { worker } from 'node:cluster';



const config = ({
  testDir: './tests',
  retries: 1,
  workers:3,

  //for each testout
  timeout: 40 * 1000,

  //assertion timeout
  expect: {
    timeout: 15000
  },

  reporter:[
    ['allure-playwright'],
    ['html']
  ],

  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    trace: 'retain-on-failure'
  },

});

module.exports = config

