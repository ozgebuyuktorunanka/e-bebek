## Use this script for running :)
* npx playwright test                      # tüm testler (headless)
* npx playwright test --headed             # tarayıcıyı görerek
* npx playwright test --ui                 # interaktif UI modu (en kullanışlısı)
* npx playwright test example.spec.ts      # tek dosya
* npx playwright show-report               # son raporu aç


* npx playwright test --> Runs the end-to-end tests.
* npx playwright test --ui -->Starts the interactive UI mode.
* npx playwright test --project=chromium -->Runs the tests only on Desktop Chrome.
* npx playwright test example --> Runs the tests in a specific file.
* npx playwright test --debug --> Runs the tests in debug mode.
* npx playwright codegen --> Auto generate tests with Codegen.