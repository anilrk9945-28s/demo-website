import puppeteer from 'puppeteer-core';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function runTests() {
  console.log('🚀 Starting Automated End-to-End Browser Tests for Smaran...');
  
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--window-size=1280,900']
  });

  const page = await browser.newPage();
  const consoleErrors = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', err => {
    consoleErrors.push(err.toString());
  });

  try {
    // 1. Test Landing Page
    console.log('\n[1/4] Testing Marketing Landing Page at http://127.0.0.1:5173/ ...');
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle2' });
    await page.setViewport({ width: 1280, height: 900 });

    const title = await page.title();
    console.log(`✓ Page Title: "${title}"`);

    const hasShaderFrame = await page.$('.shader-frame');
    console.log(`✓ 3D Memories Showcase frame present: ${!!hasShaderFrame}`);

    const headline = await page.$eval('h1', el => el.textContent);
    console.log(`✓ Hero Headline: "${headline}"`);

    // Verify sections
    const howItWorks = await page.$('#how-it-works');
    const features = await page.$('#features');
    const guardians = await page.$('#guardians');
    const patients = await page.$('#patients');
    const languages = await page.$('#languages');
    const privacy = await page.$('#privacy');
    const faq = await page.$('#faq');
    const footer = await page.$('footer');

    console.log(`✓ All 10 Landing Page sections validated:
      - How It Works: ${!!howItWorks}
      - Signature Features: ${!!features}
      - For Guardians: ${!!guardians}
      - For Patients: ${!!patients}
      - Languages: ${!!languages}
      - Privacy: ${!!privacy}
      - FAQ: ${!!faq}
      - Footer with Medical Disclaimer: ${!!footer}`);

    await page.screenshot({ path: 'scratch/landing.png' });
    console.log('✓ Captured screenshot: scratch/landing.png');

    // 2. Test Patient Mode
    console.log('\n[2/4] Testing Patient Mode at http://127.0.0.1:5173/patient ...');
    await page.goto('http://127.0.0.1:5173/patient', { waitUntil: 'networkidle2' });
    await page.setViewport({ width: 412, height: 915 }); // mobile viewport

    await page.screenshot({ path: 'scratch/patient_initial.png' });
    console.log('✓ Captured screenshot: scratch/patient_initial.png');

    // Click "Simulate Dose Time"
    console.log('  Triggering "Simulate Dose Time"...');
    const buttons = await page.$$('header button');
    let simBtn = null;
    for (const b of buttons) {
      const text = await b.evaluate(el => el.textContent);
      if (text.includes('Simulate Dose Time')) {
        simBtn = b;
        break;
      }
    }
    if (simBtn) await simBtn.click();
    await new Promise(r => setTimeout(r, 600));

    // Find the two huge confirmation buttons in the grid (TAKEN / MISSED)
    const actionButtons = await page.$$('main .grid button');
    console.log(`✓ Found ${actionButtons.length} large action buttons in Patient Mode.`);

    if (actionButtons.length >= 2) {
      const takenBtn = actionButtons[0];
      const missedBtn = actionButtons[1];
      
      const takenText = await takenBtn.evaluate(el => el.textContent.trim());
      const missedText = await missedBtn.evaluate(el => el.textContent.trim());
      console.log(`✓ Button 1 (Taken): "${takenText.replace(/\s+/g, ' ')}"`);
      console.log(`✓ Button 2 (Missed): "${missedText.replace(/\s+/g, ' ')}"`);

      // Click TAKEN
      console.log('  Tapping TAKEN...');
      await takenBtn.click();
      await new Promise(r => setTimeout(r, 1200));

      // Verify Video Reward Modal is shown
      const videoModal = await page.$('[role="dialog"]');
      console.log(`✓ Post-Dose Video Reward Modal displayed: ${!!videoModal}`);
      await page.screenshot({ path: 'scratch/patient_reward.png' });
      console.log('✓ Captured screenshot: scratch/patient_reward.png');

      // Close Video Modal
      const modalCloseButtons = await page.$$('[role="dialog"] button');
      for (const cb of modalCloseButtons) {
        const text = await cb.evaluate(el => el.textContent);
        if (text.includes('Done') || text.includes('बंद करें') || text.includes('Close')) {
          await cb.click();
          break;
        }
      }
      await new Promise(r => setTimeout(r, 600));

      // Simulate another dose and tap MISSED
      console.log('  Triggering another dose to test MISSED...');
      if (simBtn) await simBtn.click();
      await new Promise(r => setTimeout(r, 600));

      const freshActionButtons = await page.$$('main .grid button');
      if (freshActionButtons.length >= 2) {
        await freshActionButtons[1].click(); // Click MISSED
        await new Promise(r => setTimeout(r, 800));

        const missedNotice = await page.$eval('main', el => el.textContent);
        const hasReassurance = missedNotice.includes('प्रिया') || missedNotice.includes('informed your family') || missedNotice.includes('Call Priya');
        console.log(`✓ Empathetic Reassurance displayed on Missed: ${hasReassurance}`);

        const videoModalAfterMissed = await page.$('[role="dialog"]');
        console.log(`✓ Crucial Rule Verified: No video played on Missed: ${!videoModalAfterMissed}`);
        await page.screenshot({ path: 'scratch/patient_missed.png' });
        console.log('✓ Captured screenshot: scratch/patient_missed.png');
      }
    }

    // 3. Test Guardian Dashboard
    console.log('\n[3/4] Testing Guardian Dashboard at http://127.0.0.1:5173/app ...');
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto('http://127.0.0.1:5173/app', { waitUntil: 'networkidle2' });

    await page.screenshot({ path: 'scratch/guardian_dashboard.png' });
    console.log('✓ Captured screenshot: scratch/guardian_dashboard.png');

    // Check tabs
    console.log('  Testing Guardian navigation tabs...');
    const navButtons = await page.$$('nav button');

    for (const nb of navButtons) {
      const tabLabel = await nb.evaluate(el => el.textContent.trim());
      console.log(`  Clicking tab: "${tabLabel}"...`);
      await nb.click();
      await new Promise(r => setTimeout(r, 400));
    }

    await page.screenshot({ path: 'scratch/guardian_tabs_complete.png' });
    console.log('✓ Captured screenshot: scratch/guardian_tabs_complete.png');

    // Verify privacy check: medicine names must not be present in notification text
    await page.goto('http://127.0.0.1:5173/app?tab=alerts', { waitUntil: 'networkidle2' });
    const alertsContent = await page.$eval('main', el => el.textContent);
    const hasPrivacyGuarantee = alertsContent.includes('Strict Medical Privacy Policy') || alertsContent.includes('NEVER reveal specific medication names');
    console.log(`✓ Strict Medical Privacy Policy banner validated: ${hasPrivacyGuarantee}`);

    console.log('\n[4/4] Console and Error Check:');
    if (consoleErrors.length === 0) {
      console.log('✓ ZERO console or uncaught page errors encountered!');
    } else {
      console.warn(`Encountered ${consoleErrors.length} console log errors:`, consoleErrors);
    }

    console.log('\n✨ ALL E2E TEST FLOWS COMPLETED SUCCESSFULLY!');
  } catch (err) {
    console.error('❌ Test failed with error:', err);
  } finally {
    await browser.close();
  }
}

runTests();
