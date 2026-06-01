beforeEach(() => {
     cy.visit('http://localhost:3000/account/login');
});

describe('CP-01:CP-20', () => {
     it('CP-01. Inicio de sesión exitoso con credenciales válidas', () => {
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('facturacionleno@gmail.com');
          cy.get('[name="password"]').click();
          cy.get('[name="password"]').type('12345678');
          cy.get('#loginForm path[d="m9 18 .722-3.25"]').click();
          cy.get('#loginForm button.border').click();
     });
     it('CP-02. Login rechazado — email con formato correcto pero no registrado', () => {
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('noexiste@gmail.com ');
          cy.get('[name="password"]').click();
          cy.get('[name="password"]').type('Test1234!');
          cy.get('#loginForm path[d="m9 18 .722-3.25"]').click();
          cy.get('#loginForm button.border').click();
     });

     it('CP-03. Login rechazado — email sin símbolo @ (formato inválido)', () => {
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('facturacionlenogmail.com');
          cy.get('[name="password"]').click();
          cy.get('[name="password"]').type('12345678');
          cy.get('#loginForm path[d="m9 18 .722-3.25"]').click();
          cy.get('#loginForm button.border').click();
     });

     it('CP-04. Login rechazado — campo email vacío', () => {
          cy.get('[name="password"]').click();
          cy.get('[name="password"]').type('12345678');
          cy.get('#loginForm svg.lucide-eye-closed').click();
          cy.get('#loginForm button.border').click();
     });

     it('CP-05. Login — email con espacios al inicio y al final', () => {
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('   facturacionleno@gmail.com ');
          cy.get('[name="password"]').click();
          cy.get('[name="password"]').type('12345678');
          cy.get('#loginForm svg.lucide-eye-closed').click();
          cy.get('#loginForm button.border').click();
     });

     it('CP-06. Login rechazado — email con dominio sin extensión', () => {
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('facturacionleno@');
          cy.get('[name="password"]').click();
          cy.get('[name="password"]').type('12345678');
          cy.get('#loginForm svg.lucide-eye-closed').click();
          cy.get('#loginForm button.border').click();
     });

     it('CP-07. Login rechazado — contraseña incorrecta para usuario existente', () => {
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('facturacionleno@gmail.com');
          cy.get('[name="password"]').click();
          cy.get('[name="password"]').type('MalaMía123 ');
          cy.get('#loginForm svg.lucide-eye-closed').click();
          cy.get('#loginForm button.border').click();
     });

     it('CP-08. Login rechazado — campo contraseña vacío', () => {
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('facturacionleno@gmail.com');
          cy.get('#loginForm button.border').click();
     });

     it('CP-09. Login rechazado — ambos campos vacíos simultáneamente', () => {
          cy.get('#loginForm button.border').click();
     });

     it('CP-10. Login rechazado — contraseña de 5 caracteres (VL: Min-1, bajo el límite)', () => {
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('facturacionleno@gmail.com');
          cy.get('[name="password"]').click();
          cy.get('[name="password"]').type('Ab1!c');
          cy.get('#loginForm path[d="m9 18 .722-3.25"]').click();
          cy.get('#loginForm button.border').click();
     });

     it('CP-11. Login aceptado — contraseña de 6 caracteres (VL: Min, en el límite exacto)', () => {
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('marcos@hotmail.com');
          cy.get('[name="password"]').click();
          cy.get('[name="password"]').type('Ab1!cd');
          cy.get('#loginForm svg.lucide-eye-closed').click();
          cy.get('#loginForm button.border').click();
     });

     it('CP-12. Login aceptado — contraseña de 7 caracteres (VL: Min+1, sobre el límite)', () => {
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('testuser7@evershop.com');
          cy.get('[name="password"]').click();
          cy.get('[name="password"]').type('Ab1!cde');
          cy.get('#loginForm svg.lucide-eye-closed').click();
          cy.get('#loginForm button.border').click();
     });

     it('CP-13. Login aceptado — contraseña de 8 caracteres (VL: Nom, valor típico)', () => {
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('testuser8@evershop.com');
          cy.get('[name="password"]').click();
          cy.get('[name="password"]').type('Ab1!cdef');
          cy.get('#loginForm svg.lucide-eye-closed').click();
          cy.get('#loginForm button.border').click();
     });

     it('CP-14. Acceso denegado — ruta protegida /account sin sesión activa', () => {
          cy.visit('http://localhost:3000/account');
          cy.url().should('include', '/account/login');
     });

     it('CP-15. Cierre de sesión exitoso — logout completo', () => {
          cy.get('[name="email"]').type('facturacionleno@gmail.com');
          cy.get('[name="password"]').type('12345678');
          cy.get('#loginForm button.border').click();
          cy.url().should('not.include', '/login');
          cy.visit('http://localhost:3000/account');
          cy.contains('Logout').click();
          cy.url().should('eq', 'http://localhost:3000/');
          cy.visit('http://localhost:3000/account');
          cy.url().should('include', '/account/login');
     });

     it('CP-16. Navegación — enlace "Forgot your password?" redirige correctamente', () => {
          cy.get('#app a.text-destructive').click();
     });

     it('CP-17. Navegación — enlace "Create an account" redirige al registro', () => {
          cy.get('#app a.text-interactive').click();
     });

     it('CP-18. Navegación — enlace "Create an account" redirige al registro', () => {
          cy.get('#app a.text-destructive').click();
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('facturacionleno@gmail.com');
          cy.get('#resetPasswordForm button.border').click();
     });

     it('CP-19. Recuperación de contraseña — email no registrado', () => {
          cy.get('#app a.text-destructive').click();
          cy.get('[name="email"]').click();
          cy.get('[name="email"]').type('email_no_existe@gmail.com');
          cy.get('#resetPasswordForm button.border').click();
     });

     it('CP-20. Recuperación de contraseña — campo email vacío', () => {
          cy.get('#app a.text-destructive').click();
          cy.get('#resetPasswordForm button.border').click();
     });
});