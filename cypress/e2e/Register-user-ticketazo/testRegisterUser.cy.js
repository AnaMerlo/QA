const URL_REGISTER = 'https://ticketazo.com.ar/auth/registerUser';

describe('Register User Tests', () => {
    beforeEach(() => {
        cy.visit(URL_REGISTER);
    });

    it('Register user with data valid', () => {
        cy.fixture('RegisterUser.json').then((user) =>{

            cy.register(user.name, user.lastname, user.phone, user.dni, user.province, user.locality, user.dateOfBirthday, user.email, user.confirmEmail, user.password,
                user.repeatPassword
            )
        })
        cy.log("Test successfully");
    })
})