describe('Página de cadastro AdoPet', () => {

    beforeEach(() => {
        cy.visit('https://adopet-frontend-cypress.vercel.app/');
        cy.get('[data-test="register-button"]').click();
    })

    it('Deve preencher os campos do formulário corretamente para cadastrar um novo usuário', () => {
        cy.cadastrar('Marjorie Anoquevem','marjori4@email.com', 'Senha123');
        cy.url().should('include', '/login');
  })

    it('Preencher os campos do formulário incorretamente e exibir mensagens ao usuário', () => {
        cy.get('[data-test="submit-button"]').click();
        cy.contains('É necessário informar um endereço de email').should('be.visible');
        cy.contains('Crie uma senha').should('be.visible');
        cy.contains('Repita a senha criada acima').should('be.visible'); 
    })
    
})