

import { test } from "@playwright/test"

test.describe("Grouping 1 - Login Functionality", async () => {

    test("Test 1", async () => {
        console.log("Login with Valid")
    })

    test("Test 2", async () => {
        console.log("Login with Invalid")
    })

    test("Test 3", async () => {
        console.log("Login with Wrong User and Valid Pass")
    })

    test("Test 4", async () => {
        console.log("Logout with Valid User and Wrong Pass")
    })

})

test.describe.parallel("Grouping 2 - Search Functionality", async () => {

    test("Test 5", async () => {
        console.log("Search with Available Product")
    })

    test("Test 6", async () => {
        console.log("Search with Non Available Product")
    })

    test("Test 7", async () => {
        console.log("Search with Special Chars")
    })

})
























































