declare module 'multiple-cucumber-html-reporter' {
    interface ReportOptions {
        jsonDir: string;
        reportPath: string;
        metadata?: {
            browser?: {
                name: string;
                version: string;
            };
            device?: string;
            platform?: {
                name: string;
                version: string;
            };
        };
        customData?: {
            title: string;
            data: Array<{
                label: string;
                value: string;
            }>;
        };
        disableLog?: boolean;
        displayDuration?: boolean;
        durationInMS?: boolean;
        pageTitle?: string;
        reportName?: string;
        hideMetadata?: boolean;
    }

    function generate(options: ReportOptions): void;

    export = {
        generate
    };
}
