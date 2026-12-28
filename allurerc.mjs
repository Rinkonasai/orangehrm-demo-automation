import { defineConfig } from 'allure';

export default defineConfig({
    name: 'OrangeHRM UI Tests',
    output: './allure-report',
    plugins: {
        awesome: {
            options: {
                // One index.html that opens with a double-click, also when downloaded from GitHub
                singleFile: true,
            },
        },
    },
});
