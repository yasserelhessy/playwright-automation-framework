/// <reference types="node" />
import { execSync } from 'child_process';
import dotenv from 'dotenv';
// Load environment variables from .env file
dotenv.config({ path: './env/.env' });

//setting retry count for flaky tests
const retryValue = parseInt(process.env.CUCUMBER_RETRY_COUNT || '0', 10);
//sett custom parallel execution value
const parallelValue = parseInt(process.env.CUCUMBER_PARALLEL_EXECUTION || '1', 10);
// Define a reusable base command for Cucumber
const common = [
  './src/features/**/*.feature',
  '--import ts-node/register',  
  '--import ./src/support/**/*.ts',
  '--import ./src/step-definitions/**/*.ts',
  '--import ./src/utils/cucumber-timeout.ts',
  '--format json:./reports/cucumber-report.json',
  '--format html:./reports/cucumber-report.html',
  `--retry ${retryValue}`,
  `--parallel ${parallelValue}`,
  '--tags "not @ignore"'
].join(' ');

// Define allowed profile names (type-safe)
type Profile = 'smoke' | 'regression' | 'login' | 'contactUs' | 'only';

// Map profiles to commands
const profiles: Record<Profile, string> = {
  smoke: `${common} --tags "@smoke"`,
  regression: `${common} --tags "@regression"`,
  login: `${common} --tags "@login"`,
  contactUs: `${common} --tags "@contact-us"`,
  only: `${common} --tags "@only"`,
};

// Get profile from CLI argument
const profile = process.argv[2] as Profile;

// Validate profile
if (!profile || !profiles[profile]) {
  console.error(`
❌ Invalid or missing profile!

Usage:
  ts-node src/index.ts <profile>

Available profiles:
  - smoke
  - regression
  - login
  - contactUs
  - only
  `);
  process.exit(1);
}

// Build final command
const command = `npx cucumber-js ${profiles[profile]}`;

// Print command
console.log(`\n🚀 Running tests with profile: ${profile}`);
console.log(`📌 Command: ${command}\n`);

// Execute command
try {
  execSync(command, { stdio: 'inherit' });
} catch (error) {
  console.error('❌ Test execution failed.');
  process.exit(1);
}