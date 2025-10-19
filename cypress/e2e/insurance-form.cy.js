describe('Auto Insurance Quote Form Test', () => {

    beforeEach(() => {
        cy.visit('https://secureformsolutions.com/form/insurancewebsitedemo.com/auto', {
            timeout: 120000
        })
    })

    it('Täida vorm', () => {
        // Oota, kuni vorm laetud
        cy.wait(3000)

        // Eesnimi - esimene text väli
        cy.get('input[type="text"]:visible').eq(0).clear().type('Liisa')

        // Perekonnanimi - teine text väli
        cy.get('input[type="text"]:visible').eq(1).clear().type('Eesmaa')

        // E-mail - LIHTNE viis
        cy.get('input:visible').eq(2).clear().type('liisa@test.ee')

        // Telefon
        cy.get('input:visible').eq(3).clear().type('5551234567')

        // ZIP - viies visible input
        cy.get('input:visible').eq(4).clear().type('12345')

        // Dropdown
        cy.get('select:visible').select(1)

        // Checkbox
        cy.get('input[type="checkbox"]:visible').check({ force: true })

        // Kliki nuppu
        cy.contains('button', 'Continue to Step 2').click()
    })
})