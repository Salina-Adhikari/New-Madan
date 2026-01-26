import login from "./pageObjects/page1.js"
import home from "./pageObjects/home.js"
const email = `test_${Date.now()}@test.com`;
require ('cypress-xpath')
describe('Madan', () => {
  before(() =>{
    cy.visit('https://newmadanfurnishers.com/')
    cy.wait(1000)
  })
  it('Registering', () => {
    // cy.get(login.person).click()
    // cy.xpath(login.register_xpath).click()
    cy.Register(Cypress.env('date_of_birth'),email,Cypress.env('gender'),Cypress.env('name'),Cypress.env('password'),Cypress.env('password_confirmation'),Cypress.env('phone_number'))
    cy.moduel_log(email,Cypress.env('password'),"False")
    cy.get('@token').then((t) =>{
      cy.Add_Cart(t,Cypress.env('height'),Cypress.env('price'),Cypress.env('type'),Cypress.env('width'),Cypress.env('quantity'),Cypress.env('variant_id'))

    })



  })



    



  


    


  })
