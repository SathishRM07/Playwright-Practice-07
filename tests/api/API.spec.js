
import {test, expect, request} from "@playwright/test"
import { apiEndpoint } from "../../test-data/Endpoints.js"

test("Get all users" , async ()=> {

    const apiRequest = await request.newContext()

    const response = await apiRequest.get(process.env.API_BASEURL + apiEndpoint.allUsers)

    //Serialization
    const body = await response.json()

    console.log(body)

    //Assert
    await expect(response.status()).toBe(200)

})


let token 

test("Post Login User - Auth User" , async ()=>{

    const apiRequest = await request.newContext()

    const response = await apiRequest.post(process.env.API_BASEURL + apiEndpoint.loginEndpoint , 
        {
            data : {
                "username" :  process.env.API_USERNAME ,
                "password" : process.env.API_PASSWORD
            } , 
            headers : {
                "Content-Type" : "application/json"
            }
        }
    );

    const body = await response.json()
    console.log(body)

    expect(response.status()).toBe(200)

    token = await body.accessToken

    const res = await apiRequest.get(process.env.API_BASEURL + apiEndpoint.authEndpoint)

    const bd = await res.json()
    console.log(bd)

    await expect( res.status()).toBe(200)

})

test("Add new User" , async ()=> {

    const apiRequest = await request.newContext()

    const response = await apiRequest.post(process.env.API_BASEURL + apiEndpoint.addEndpoint , 
        {
            data : {
                "firstName" : "Ravi" , 
                "lastName" : "Teja", 
                "age" : 24 , 
                "gender" : "male"

            } , 
            headers : {
                "Content-Type" : "application/json"
            }
        }
    );

    const body = await response.json()
    console.log(body)

    expect(response.status()).toBe(201)

    //Schema Validation
    expect(body.firstName).toBe("Ravi")
    expect(body.age).toBe(24)

    //Property Validation
    expect(body).toHaveProperty("gender")

    //DataType validation
    expect(typeof body.lastName).toBe("string")

})


























