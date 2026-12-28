import 'cypress-file-upload';

Cypress.Commands.add('setupApi', () => {
	cy.intercept('GET', /\/json\/folders\.json\??/).as('getFolders');
	cy.intercept('GET', '/api.php?type=folders').as('getFolders2');
	cy.intercept('GET', /\/json\/images\.json\??/).as('getImages');
	cy.intercept('GET', '/api.php?type=images').as('getImages2');
	cy.intercept('GET', '/api.php?type=images').as('getImagesSubfolder');
	cy.intercept('POST', '/api.php?type=images').as('uploadImage');
	cy.intercept('POST', '/api.php?type=folders').as('createFolder');
});
