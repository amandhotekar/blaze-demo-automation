# BlazeDemo Flight Purchase Automation

Cypress + Cucumber BDD automation using Page Object Model for https://blazedemo.com/

## Prerequisites
- Node.js 16+ (https://nodejs.org/)
- Visual Studio Code

## Setup Instructions

1. **Clone/Download** this project
2. **Open terminal** in project root
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Open Cypress**:
   ```bash
   npm run cy:open
   ```

## Test Execution

### Run All 5 Test Scenarios
```bash
npm run cy:run
```

### Individual Test Runs (as per requirements)
```bash
# Test 1: Boston → Berlin, flight 2
npm run test1

# Test 2: All random inputs  
npm run test2

# Test 3: Boston → Boston (should fail validation)
npm run test3

# Test 4: Paris → Berlin, flight 0
npm run test4

# Test 5: Custom inputs (London → Mexico, flight 1)
npm run test5
```


## Available Cities
Boston, Paris, Berlin, Buenos Aires

## Assumptions
- 3 flights typically available per route
- Purchase confirmation shows "PendingCapture" status
- Prices are always > $100 for valid flights
- Visa card type works reliably

## Troubleshooting
- Clear `node_modules` and reinstall if issues
- Check Cypress version compatibility
- Ensure internet connectivity for blazedemo.com
