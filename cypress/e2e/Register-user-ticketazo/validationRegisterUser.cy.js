const URL_REGISTER = 'https://ticketazo.com.ar/auth/registerUser';

//COMPLETAR LOS CAMPOS  
describe(('Se completan los campos sin excepcion'), () => {
    beforeEach(() => {
        cy.visit(URL_REGISTER);
    })
    it('No proseguir con campos vacios', ()=> {
        cy.get('button[type="submit"]').click();
        cy.contains('Completa este campo').should('be.visible');
    })
})

// DNI NO MÁS DE 8 DIGITOS NUMERICOS

describe(('Muestra un mensaje cuando el DNI tiene más de 8 digitos'), () => {
    beforeEach(() => {
        cy.visit(URL_REGISTER);
    })
    it('este campo debe aceptar solo 8 numeros', ()=> {
        cy.get('[data-cy="input-dni"]').type('4578215654');
        cy.get('body').click();
        cy.get('[data-cy="input-dni"]').should('have.value', '45782156');
    })
})

// EMAIL CON @
describe(('Muestra un mensaje sino tiene el @'), () => {
    beforeEach(() => {
        cy.visit(URL_REGISTER);
    })
    it('este campo debe tener un @', ()=> {
        cy.get('[data-cy="input-email"]').type('endgmail');
        cy.get('[data-cy="input-email"]').blur();
        cy.get('[data-cy="input-email"]:invalid').should('exist');
    })
})

//TELEFONO PERMITE SOLO NUMEROS
describe(('Este campo no permite caracteres'), () => {
    beforeEach(() => {
        cy.visit(URL_REGISTER);
    })
    it('Campo de telefono solo permite numeros', ()=> {
        cy.get('[data-cy="input-telefono"]').type('jsdfbdsfbhdf');
        cy.get('[data-cy="input-telefono"]').blur();
    })
})

//CONTRASEÑA SEGURA, MÁS DE 8 CARACTERES

describe(('Contraseña segura 8 caracteres como minimo'), () => {
    beforeEach(() => {
        cy.visit(URL_REGISTER);
    })
    it('Campo de contraseña segura', ()=> {
        cy.get('[data-cy="input-password"]').type('4587');
        cy.get('[data-cy="input-password"]').blur();
    })
})



