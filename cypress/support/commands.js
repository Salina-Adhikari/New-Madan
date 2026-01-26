import 'cypress-xpath';
Cypress.Commands.add('Register',(date_of_birth,email,gender,name,password,password_confirmation,phone_number )=>{
    cy.request({
        method:'POST',
        url:"https://newmadanfurnishers.com/api/register",
        headers:{
            "Content-type":"application/json",
            "Accept":"application/json"
        },
        body:{
            date_of_birth:date_of_birth,
            email:email,
            gender:gender,
            name:name,
            password:password,
            password_confirmation:password_confirmation,
            phone_number:phone_number
        }

    }).then((response) =>{
        let response_1=response.status
        expect(response_1).to.be.oneOf([200,201])
    })
})

Cypress.Commands.add('moduel_log',(email,password,remember_me) =>{
    cy.request({
        method:'POST',
        url:"https://newmadanfurnishers.com/api/login",
        headers:{
            "Content-type":"application/json",
            "Accept":"application/json"
        },
        body:{
            
            email:email,
            password:password,
            remember_me:remember_me
        }
    }).then((response) =>{
        let response_2=response.status
        let token=response.body.data.access_token // when request use teh body one nadwehn using the cy.api then at that time use .data
        cy.wrap(token).as('token')
        
        
    })
})
Cypress.Commands.add('Add_Cart',(token,heigth,price,type,width,quantity,variant_id,height)=>{
    cy.request({
        method:'POST',
        url:"https://newmadanfurnishers.com/api/common/cart/add",
        headers:{
            "Content-type":"application/json",
            "Accept":"application/json",
            "Authorization":`Bearer ${token}`

        },
        body:{
            "variant_id":variant_id,
            quantity:quantity,
            attributes:{
                width:width,
                height:height,
                type:type,
                price:price
            }


        }


    }).then((response) =>{
        let response_3=response.status
        expect(response_3).to.be.oneOf([201,200])
    })

    
})

    
    
    

