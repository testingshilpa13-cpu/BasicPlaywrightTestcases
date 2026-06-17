import { test, expect } from '@playwright/test';

test.describe("Validate the website", () => {
    test("Validate the website screen", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/");
        await expect(page).toHaveTitle("Automation Testing Practice");
    });



//texContent with take the current value
    test("Validate dropdown functionality using allTextContents", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const dropdown = page.locator("#country");
        await dropdown.click();
        const countryValues: string[] = await dropdown.allTextContents();
        console.log(countryValues);
        expect(countryValues).not.toBeNull();
    });

    test("Validate dropdown functionality using textContents using loop", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const dropdown = page.locator("#country");
        const countryCount = await dropdown.count();
        console.log(countryCount);

        for (let i = 0; i < countryCount; i++) {
            const countryList = await dropdown.textContent();
            console.log(countryList);
        }
    });

    test("Validate dropdown functionality using nth value through loop", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const dropdown = page.locator("#country");
        const countryCount = await dropdown.count();
        console.log(countryCount);

        for (let i = 0; i < countryCount; i++) {
            const countryNames = await dropdown.nth(i).innerText();
            console.log(countryNames);
        }
    });

    test("Validate color list functionality", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const colorlist = page.locator("#colors");
        const countryCount = await colorlist.count();
        console.log(countryCount);

        for (let i = 0; i < countryCount; i++) {
            const countryNames = await colorlist.nth(i).innerText();
            console.log(countryNames);
        }
    });

    test("Handle Simple Alert functionality", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const simpleAlert = page.getByRole("button", { name: "Simple Alert" });
        await simpleAlert.click();
        page.on("dialog", async (dialog) => {
            await simpleAlert.click();
            console.log(dialog.type());
            const message = dialog.message();
            console.log(message);
            await dialog.accept();
        })
    });

    test("Handle Confirmation Alert functionality", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const confirmAlert = page.getByRole("button", { name: "Confirmation Alert" });
        await confirmAlert.click();
        page.on("dialog", async (dialog) => {
            console.log(dialog.type());
            const message = dialog.message();
            console.log(message);
            await dialog.dismiss(); // clicks Cancel
            // or: await dialog.accept(); // clicks OK
        })
    });

    test("Handle Prompt Alert functionality", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const promptAlert = page.getByRole("button", { name: "Prompt Alert" });
        await promptAlert.click();
        page.on("dialog", async (dialog) => {
            console.log(dialog.type());
            const message = dialog.message();
            console.log(message);
            await dialog.accept("Shilpa Sharma"); // clicks OK and enters "Playwright" in the prompt
        });
        //to capture the prompt message displying on screen 
        page.on("console", msg => {
            console.log("PAGE LOG:", msg.text());
        });

        // trigger prompt
        await page.getByRole("button", { name: "Prompt Alert" }).click();
    });

    test("Handle Popup Windows functionality", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const popupWindow = page.getByRole("button", { name: "Popup Window" });

        const [newPage] = await Promise.all([
            page.waitForEvent("popup"),
            popupWindow.click(), // Opens a new tab

        ]);


        await expect(newPage).toHaveURL("https://www.selenium.dev/");
        console.log(newPage.url());
        await expect(newPage).toHaveTitle(/Selenium/); // validate partial match of title
        //await expect(newPage).toHaveTitle("Selenium"); // validate exact match of title\
        //await expect(newPage).toHaveTitle(/Selenium/i); // ignore case senstivity
        console.log(await newPage.title());

    });

    test("Handle new Tab functionality", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const newTab = page.getByRole("button", { name: "New Tab" });

        const [newPage] = await Promise.all([
            page.waitForEvent("popup"),
            newTab.click(), // Opens a new tab
        ]);


        await expect(newPage).toHaveURL("https://www.pavantestingtools.com/");
        console.log(newPage.url()); // not using await because his is synchronous because it is just reading a value that Playwright already keeps in memory.
        await expect(newPage).toHaveTitle(/SDET/); // validate partial match of title
        //await expect(newPage).toHaveTitle("Selenium"); // validate exact match of title\
        //await expect(newPage).toHaveTitle(/Selenium/i); // ignore case senstivity
        console.log(await newPage.title()); // because it return a promise 

    });
    test("Test functionality of screen getting launch on same screen functionality", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const youtube = page.getByRole("link", { name: "Youtube" });
        await youtube.click();
        await expect(page).toHaveURL("https://www.youtube.com/@sdetpavan/videos");
        console.log(page.url());

    });
    test("Test shadow DOM elements", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const mobileText = page.locator('span.info', { hasText: "Mobiles" });
        await expect(mobileText).toBeVisible();
        console.log(mobileText);

    });

    test("Test shadow DOM blog elements", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        const blogText = await page.getByRole("link", { name: "blog" }).first();
        await blogText.click();
        await expect(page).toHaveURL("https://www.pavantestingtools.com/");

    });

    test("Test uploading file functionality", async ({ page }) => {

        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");

        //if the upload button opens the OS file picker
        //You do not interact with the OS dialog. 
        // //Instead:Playwright bypasses the native file picker entirely.
        //works only on: <input type="file">


        //Important code line
        const filename = await page.locator('#singleFileInput');
        await filename.setInputFiles('testData/FirstDoc.txt');

        // //For selectors: <input type="button" value="Choose File" pseudo="-webkit-file-upload-button" id="file-upload-button" aria-hidden="true">
        // await page.locator('input[type="file"]').setInputFiles(
        //     'test-data/Resume.pdf'
        // );

        //upload multiple files
        // await page.locator('input[type="file"]').setInputFiles([
        //     'test-data/FirstDoc.txt',
        //     'test-data/SecondDoc.pdf'
        // ]);

        //toHaveValue() only works on:<input>,<textarea>,<select>
        await expect(filename).toHaveValue(/FirstDoc\.txt/);

        //File input stores selected file internally,inputValue() reads that internal value,It is async, so you must use await
        console.log(await filename.inputValue());

        //clear uploaded files
        // page.locator('input[type="file"]').setInputFiles([]);
        // console.log(await filename.inputValue());
    });

    test("Test download file functionality", async ({ page }) => {
        //Go to website and validating the screen
        await page.goto("https://testautomationpractice.blogspot.com/");
        //  const downloadBtn = page.getByRole("button", { name: "Download PDF File" });

        const [download] = await Promise.all([
            page.waitForEvent('download'),
            page.click('#downloadButton')
        ]);

        console.log(download.suggestedFilename());

        await download.saveAs(`downloads/${download.suggestedFilename()}`);

    });






});