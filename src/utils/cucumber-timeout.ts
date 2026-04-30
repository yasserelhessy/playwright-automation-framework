import {setDefaultTimeout} from '@cucumber/cucumber';
import { config as loadEnv } from 'dotenv';


const envConfig = loadEnv({ path: './env/.env' });

// Set the default timeout for Cucumber steps to 60 seconds (60000 milliseconds)
setDefaultTimeout(60000);
setDefaultTimeout(parseInt(envConfig.parsed?.CUCUMBER_STEP_TIMEOUT || '60000', 60000));
console.log(`Cucumber step timeout set to ${envConfig.parsed?.CUCUMBER_STEP_TIMEOUT || '60000'} milliseconds`);

