import { PIMPage } from '../pages/PIMPage.js';
import { RecruitmentPage } from '../pages/RecruitmentPage.js';
import { LeavePage } from '../pages/LeavePage.js';
import { MyInfoPage } from '../pages/MyInfoPage.js';
import { AdminPage } from '../pages/AdminPage.js';
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboard: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  admin: async ({ page }, use) => {
    await use(new AdminPage(page));
  },
  myInfo: async ({ page }, use) => {
    await use(new MyInfoPage(page));
  },
  leave: async ({ page }, use) => {
    await use(new LeavePage(page));
  },
  recruitment: async ({ page }, use) => {
    await use(new RecruitmentPage(page));
  },
  pim: async ({ page }, use) => {
    await use(new PIMPage(page));
  },
});

export { expect };
