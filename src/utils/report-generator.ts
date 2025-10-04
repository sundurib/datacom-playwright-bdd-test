import reporter from 'multiple-cucumber-html-reporter';
import * as fs from 'fs';
import * as path from 'path';

try {
    const reportsDir = path.join(process.cwd(), 'reports');
    const screenshotsDir = path.join(reportsDir, 'screenshots');
    const htmlReportDir = path.join(reportsDir, 'html');

    [reportsDir, screenshotsDir, htmlReportDir].forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    });

    reporter.generate({
        jsonDir: reportsDir,
        reportPath: htmlReportDir,
        metadata: {
            browser: {
                name: 'chromium',
                version: 'latest'
            },
            device: 'Local Machine',
            platform: {
                name: process.platform,
                version: process.version
            }
        },
        customData: {
            title: 'Test Execution Info',
            data: [
                { label: 'Project', value: 'Datacom Playwright Tests' },
                { label: 'Environment', value: 'QA' },
                { label: 'Execution Start Time', value: new Date().toISOString() }
            ]
        },
        disableLog: false,
        pageTitle: 'Datacom Test Report',
        reportName: 'Datacom Test Results',
        displayDuration: true,
        durationInMS: true
    });

    console.log('HTML report generated successfully in reports/html directory');
} catch (error) {
    console.error('Error generating report:', error);
    process.exit(1);
}
