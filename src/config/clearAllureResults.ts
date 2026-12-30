import { rmSync } from 'node:fs';

export default function clearAllureResults() {
    rmSync('allure-results', { recursive: true, force: true });
}
