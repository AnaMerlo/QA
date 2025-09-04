Cypress.Commands.add('register', (name, lastname, phone, dni, province, locality, dateOfBirthday, email, confirmEmail, password, repeatPassword) => {
        cy.get('[data-cy="input-nombres"]').clear().type(name);
        cy.get('[data-cy="input-apellido"]').clear().type(lastname);
        cy.get('[data-cy="input-telefono"]').clear().type(phone);        
        cy.get('[data-cy="input-dni"]').clear().type(dni);
        cy.get('[data-cy=select-provincia]').clear().type(province);
        cy.contains(province).click();
        
        cy.get('[data-cy="select-localidad"]').type(locality);
        
        cy.get('[data-cy="input-fecha-nacimiento"]').within(() => {
                cy.get('[data-type="day"]').click().type('10')
                cy.get('[data-type="month"]').click().type('10')
                cy.get('[data-type="year"]').click().type('1993')
        })
        cy.get('[data-cy="input-email"]').clear().type(email);
        cy.get('[data-cy="input-confirmar-email"]').type(confirmEmail);
        cy.get('[data-cy="input-password"]').type(password);
        cy.get('[data-cy="input-repetir-password"]').type(repeatPassword);

        cy.get('button[type="submit"]').click()
        cy.wait(2000);
})
