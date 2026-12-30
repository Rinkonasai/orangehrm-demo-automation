import { defineConfig } from 'allure';

export default defineConfig({
    name: 'OrangeHRM UI Tests',
    output: './allure-report',
    plugins: {
        awesome: {
            options: {
                singleFile: true,
            },
        },
    },
});
