# Contributing to JetRushX

Thanks for helping improve the RXstarGaming project.

## Before opening a pull request

- Check existing issues and avoid duplicate work.
- Keep changes focused and explain the user-visible effect.
- Preserve mobile/touch support and keyboard accessibility.
- Do not add tracking, ads, payments, wagering, cash-out or redeemable-value features without explicit project-owner approval and a separate review.
- Do not add copyrighted game assets, fonts, music, images or code unless their license permits the intended use.
- Keep third-party notices and license files with the relevant assets.
- Never commit API keys, OAuth secrets, private URLs, personal data or credentials.

## Testing checklist

- Open the changed build in a current desktop browser.
- Test a narrow mobile viewport and touch controls.
- Check browser console for errors.
- Run `node --check src/game.js` for the root JavaScript file when Node.js is available.
- For V6, run `node --check v6/game.js`.
- Verify that the visible aircraft count matches the aircraft data.
- Confirm that virtual points remain fictional and non-redeemable.

## Pull requests

Describe the problem, the change, the files affected, and the tests performed. Include screenshots for visual changes where practical.
