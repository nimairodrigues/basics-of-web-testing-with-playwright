import {test, expect} from '@playwright/test'

test.describe('testes tat ctc', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('/index.html')
    })

    test.afterEach(async ({page}) => {
        await page.waitForTimeout(3000)
    })

    test('Testando formulario', async ({page}) => {
        await page.locator('#firstName').fill('Amanda')
        await page.locator('#lastName').fill('Rodrigues')
        await page.locator('#email').fill('amandarodrigues@gmail.com')
        await page.locator('#open-text-area').fill('Qualquer coisa')
        await page.locator('[type="submit"]').click()
        await expect(page.locator('.success')).toBeVisible()
        await expect(page.locator('.success'), "erro").toHaveText('Message successfully sents.')
    })

    test('testando envio form vazio', async ({page}) => {
        await page.locator('[type="submit"]:has-text("Send")').click()
        await expect(page.locator('.error')).toHaveText('Validate the required fields!')
    })

    test('testando email inválido', async ({page}) => {
        await page.locator('#email').fill('amandarodriguesgmailcom')
        await page.locator('[type="submit"]').click()
        await expect(page.locator('.error')).toBeVisible()
        await expect(page.locator('.error')).toHaveText('Validate the required fields!')
    })
    
})