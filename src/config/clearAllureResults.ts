import { rmSync } from 'node:fs';

// Allure adds new results to the old ones, so remove the last run's results before the tests start
export default function clearAllureResults() {
    rmSync('allure-results', { recursive: true, force: true });
}
