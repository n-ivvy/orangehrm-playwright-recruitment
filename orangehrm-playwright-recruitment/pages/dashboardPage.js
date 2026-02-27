
class DashboardPage {
  constructor(page) {
    this.page = page;
    this.recruitmentMenu = page.locator('span:has-text("Recruitment")');
  }

  async goToRecruitment() {
    await this.recruitmentMenu.click();
  }
}

module.exports = DashboardPage;
