// import {test,expect} from '@playwright/test';

// test(`First test case`,async ({page})=>{
//     await page.goto(`https://example.com`);
//     const title=await page.title();
//     expect(title).toBe(`Example Domain`);
// }) 

import {test, expect} from '@playwright/test';
import { connect } from 'http2';

test.describe.parallel("First test suite",()=>{
test("This is first login test case using browser fixture", async function({browser}){
  const context = await browser.newContext();
  const page = await context.newPage();
// Navigate to Google
	await page.goto("https://www.google.com");
  await page.screenshot({ path: "Screenshots/IotPage.png" });
	const title = await page.title();
	console.log(title)
  expect(title).toBe("Google");
//Navigate to facebook
await page.goto("https://www.facebook.com");
await page.screenshot({ path: "Screenshots/IotPage.png" });
const pageTitle = await page.title();
console.log(pageTitle);
expect(pageTitle).toBe("Facebook – log in or sign up");
});
});
test("This is first test case using page fixture",async function({page}){
await page.goto("https://www.examples.com/");
const pageTitleNew = await page.title();
expect(pageTitleNew).toBe("Examples - Free Interactive Resources");
console.log(pageTitleNew);
})