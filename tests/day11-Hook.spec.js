

import { test } from "@playwright/test"

test("Test 1", async () => {
    console.log("Login Functionality")
})

test("Test 2", async () => {
    console.log("Search Functionality")
})

test("Test 3", async () => {
    console.log("Add to Cart Functionality")
})

test("Test 4", async () => {
    console.log("Logout Functionality")
})


test.beforeEach(async () => {
    console.log("Before Each")
})

test.afterEach(async () => {
    console.log("After Each")
})

test.beforeAll(async () => {
    console.log("Before All")
})

test.afterAll(async () => {
    console.log("After All")
})



/**
 * 
Hook	                    When it runs	                             Common use cases
test.beforeEach()	Before every individual test	                Navigating to a base URL, logging in, resetting page state
test.afterEach()	After every individual test  	                Clearing cookies/storage, logging test results, capturing failure info
test.beforeAll()	Once before the first test in a file or group	Seeding a database, creating shared API test data, starting a mock server
test.afterAll()	    Once after the last test in a file or group	    Cleaning up database records, closing shared connections

 */

















































