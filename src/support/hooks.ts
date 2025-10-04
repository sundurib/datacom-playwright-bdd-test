import { Before, After, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { CustomWorld } from './world';
import { ITestCaseHookParameter } from '@cucumber/cucumber';
import * as fs from 'fs';
import * as path from 'path';

let totalTests = 0;
let failedTests = 0;

BeforeAll(async function() {
    console.log('Test Suite Started:', new Date().toISOString());
    const screenshotsDir = path.join(process.cwd(), 'reports', 'screenshots');
    if (fs.existsSync(screenshotsDir)) {
        fs.rmSync(screenshotsDir, { recursive: true, force: true });
    }
});

Before(async function(this: CustomWorld) {
    totalTests++;
    console.log(`Starting Test #${totalTests}`);
    await this.init();
    await this.page.goto('https://qa-practice.netlify.app/bugs-form');
});

After(async function(this: CustomWorld, scenario: ITestCaseHookParameter) {
    if (scenario.result?.status === 'FAILED') {
        failedTests++;
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const screenshotName = `${scenario.pickle.name.replace(/[^a-zA-Z0-9]/g, '_')}_${timestamp}`;

        const image = await this.page.screenshot({
            path: `reports/screenshots/${screenshotName}_full.png`,
            fullPage: true
        });

        const metadata = {
            testName: scenario.pickle.name,
            browser: 'chromium',
            viewport: await this.page.viewportSize(),
            url: this.page.url(),
            timestamp: new Date().toISOString()
        };

        await this.attach(JSON.stringify(metadata, null, 2), 'application/json');
        await this.attach(image, 'image/png');
    }
    await this.cleanup();
});

AfterAll(async function() {
    const summary = {
        totalTests,
        passedTests: totalTests - failedTests,
        failedTests,
        passRate: `${((totalTests - failedTests) / totalTests * 100).toFixed(2)}%`,
        endTime: new Date().toISOString()
    };

    const reportPath = path.join(process.cwd(), 'reports', 'execution-summary.json');
    fs.writeFileSync(reportPath, JSON.stringify(summary, null, 2));

    console.log('Test Suite Completed');
    console.table(summary);
});
