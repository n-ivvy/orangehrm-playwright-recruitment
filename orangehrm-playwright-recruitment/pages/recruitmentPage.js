
class RecruitmentPage {
  constructor(page) {
    this.page = page;
    this.candidateNameField = page.locator('input[placeholder="Type for hints..."]');
    this.searchBtn = page.locator('button[type="submit"]');
    this.firstCandidate = page.locator('.oxd-table-body .oxd-table-row').first();
    this.shortlistBtn = page.locator('button:has-text("Shortlist")');
  }

  async searchCandidate(name) {
    await this.candidateNameField.fill(name);
    await this.searchBtn.click();
  }

  async openFirstCandidate() {
    await this.firstCandidate.waitFor();
    await this.firstCandidate.click();
  }

  async shortlistCandidate() {
    await this.shortlistBtn.waitFor();
    await this.shortlistBtn.click();
  }
}

module.exports = RecruitmentPage;
