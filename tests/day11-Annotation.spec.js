

import { test, expect } from "@playwright/test"

test.only("Test 1", async () => {
    console.log("ONLY")
})

test.skip("Test 2", async () => {
    console.log("SKIP")
})

test.fail("Test 3", async () => {
    expect(2).toBe(1)
    console.log("FAIL")
})

test.fixme("Test 4", async () => {
    console.log("FIXME")
})

test.slow("Test 5", async () => {
    console.log("SLOW")
})




































