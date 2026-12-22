const { expect } = require('@playwright/test')
const { Toast } = require('./Components')

export class MoviesPage {

    constructor(page) {
        this.page = page
        this.toast = new Toast(page)
    }   
    


    async isLoggedIn() {
        await expect(this.page).toHaveURL(/.*admin/)
        await expect(this.page.locator('.logout')).toBeVisible()
    }

    async create(title, overview, company, release_year) {

        await this.page.locator('a[href$="register"]').click()

        await this.page.getByLabel('Titulo do filme').fill(title)
        await this.page.getByLabel('Sinopse').fill(overview)

        await this.page.locator('#select_company_id  .react-select__indicator')
            .click()
       
        await this.page.locator('.react-select__option')
            .filter({hasText: company}).click()

         await this.page.locator('#select_year  .react-select__indicator')
            .click()
       
        await this.page.locator('.react-select__option')
            .filter({hasText: release_year}).click()

        await this.page.getByRole('button', { name: 'Cadastrar'}).click()

        await this.toast.haveText('UhullCadastro realizado com sucesso!')



             

    }

}