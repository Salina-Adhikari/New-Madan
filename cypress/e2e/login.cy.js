import login from "./pageObjects/page1.js"
import home from "./pageObjects/home.js"
require ('cypress-xpath')
describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://newmadanfurnishers.com/')
    cy.get(login.person).click()
    cy.contains('Login').click()
    cy.get(login.email_login).click().type("testuser@email.com")
    cy.get(login.password_login).click().type("password")
    // cy.xpath(login.register_xpath).click()
    // cy.get('p').should('contain','Create your account')
    // cy.get(login.name).click().type("Helen Keller")
    // cy.get(login.email).click().type("sammy_nini@email.com")
    // cy.get(login.number).click().type(98076543212)
    // cy.contains('div','Date of Birth').find('input').then(input =>{
    //   cy.wrap(input).click({force:true}).type('1956-08-15')
    // })
    // cy.get('select').select('Other')
    // cy.get(login.password).click().type("sammy123we@@")
    // cy.get(login.re_password).click().type("sammy123we@@")
    // cy.get(login.privacy).click()
    // cy.get(login.submit).click()
    // cy.wait(1000)
    // cy.get(login.log_password).click().type('sammy123we@@')
    cy.get(login.remember).click()
    cy.get(login.login).click()
    // // cy.xpath(login.forget_xpath).click()
   
    cy.get('[role="group"]:visible').find("a[href='/category/sofa']").scrollIntoView().click({force:true})
    cy.get(home.sofa).click()
    cy.get(home.width).click().type(14)
    cy.xpath(home.calculate).click()
    cy.contains('+').click(3)
    // cy.contains('-').click()
    cy.xpath(home.add_xpath).click()
    cy.get(home.cart).click()
    cy.xpath(home.proceed_xpath).click()
    // cy.xpath(home.visit_xpath).click()
    cy.get('body').type('{esc}')
    cy.contains('Ship to Me').click()
    // cy.contains('Store Pickup').click()
    // cy.contains('Express').click()
    cy.contains("Add a shipping address").click()
    
    



  


    


  })
})