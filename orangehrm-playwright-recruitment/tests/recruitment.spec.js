
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/loginPage');
const DashboardPage = require('../pages/dashboardPage');
const RecruitmentPage = require('../pages/recruitmentPage');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('E2E 1 - Access Recruitment Module', async ({ page }) => {

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  await login.login('Admin', 'admin123');
  await dashboard.goToRecruitment();

  await expect(page).toHaveURL(/recruitment/);
});

test('E2E 2 - Search and open candidate', async ({ page }) => {

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const recruitment = new RecruitmentPage(page);

  await login.login('Admin', 'admin123');
  await dashboard.goToRecruitment();

  await recruitment.searchCandidate('John');
  await recruitment.openFirstCandidate();

  await expect(page.locator('body')).toContainText('Candidate');
});

test('E2E 3 - Shortlist candidate', async ({ page }) => {

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const recruitment = new RecruitmentPage(page);

  await login.login('Admin', 'admin123');
  await dashboard.goToRecruitment();

  await recruitment.searchCandidate('John');
  await recruitment.openFirstCandidate();
  await recruitment.shortlistCandidate();

  await expect(page.locator('body')).toContainText('Shortlisted');
});
