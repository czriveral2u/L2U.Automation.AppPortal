# App Portal Smoke Test Plan - Prioritized

## Overview

This document outlines the prioritized test plan for the App Portal smoke testing automation. It includes the current status of test automation, identified gaps, and recommendations for test execution order.

## Current Status Summary

| Status | Count | Percentage |
|--------|-------|------------|
| Done | 131 | 58% |
| Not Started | 84 | 38% |
| Blocked | 6 | 3% |
| In Progress | 3 | 1% |
| **Total** | **224** | **100%** |

## Priority Levels

- **P1 (Critical)**: Core functionality that must work for basic app operation
- **P2 (High)**: Important features used frequently by users
- **P3 (Medium)**: Secondary features that enhance user experience
- **P4 (Low)**: Edge cases and less frequently used features

## Test Execution Order (Recommended)

### Phase 1: Core Authentication & Navigation (P1)

| Module | Scenario | Status | Priority |
|--------|----------|--------|----------|
| LOGIN | Manual login for Team Owner | Done | P1 |
| LOGIN | Manual login for Team Manager | Done | P1 |
| LOGIN | Manual login for Team Member | Done | P1 |
| LOGIN | Manual login for Office Staff | Done | P1 |
| LOGIN | Manual login for Warehouse Manager | Done | P1 |
| LOGIN | Manual login for Support Staff | Done | P1 |
| LOGIN | Manual login for Standalone | Done | P1 |
| LOGIN | Manual login for Customer | Done | P1 |
| LOGIN | Manual login for Customer Admin | Done | P1 |
| DASHBOARD | Current date selection | Done | P1 |
| DASHBOARD | Future date selection | Done | P1 |
| DASHBOARD | Past date selection | Done | P1 |

### Phase 2: Stops & Shipments (P1)

| Module | Scenario | Status | Priority |
|--------|----------|--------|----------|
| STOPS | Create Assigned Current dated Stop | Done | P1 |
| STOPS | Create Unassigned Current dated Stops | Done | P1 |
| STOPS | Create Assigned Future dated Stops | Done | P1 |
| STOPS | Single deletion of Stops | Done | P1 |
| STOPS | Bulk deletion of stops | Done | P1 |
| STOPS | Single reassigning of Stops | Done | P1 |
| STOPS | Bulk reassigning of stops | Done | P1 |
| STOPS | Single Changing of Stop statuses | Done | P1 |
| STOPS | Bulk Changing of stops statuses | Done | P1 |
| STOPS | Exporting of Stops | Done | P1 |
| SHIPMENT | Create Assigned Current dated Shipment | Done | P1 |
| SHIPMENT | Create Unassigned Current dated Shipment | Done | P1 |
| SHIPMENT | Single deletion of Shipment | Done | P1 |
| SHIPMENT | Bulk deletion of Shipments | Done | P1 |
| SHIPMENT | Exporting of Shipments | Done | P1 |

### Phase 3: Trips Management (P1)

| Module | Scenario | Status | Priority |
|--------|----------|--------|----------|
| TRIPS | ETA checking for current date | Done | P1 |
| TRIPS | ETA checking for future date | Done | P1 |
| TRIPS | Trip level reassigning | Done | P1 |
| TRIPS | Trip level rescheduling | Done | P1 |
| TRIPS | Changing of trip statuses | Done | P1 |
| TRIPS | Unassigning of trip | Done | P1 |
| TRIPS | Locking of trips | Done | P1 |
| TRIPS | Unlocking of trips | Done | P1 |
| TRIPS | Single and Bulk exporting of trips | Done | P1 |

### Phase 4: Customer Management (P2)

| Module | Scenario | Status | Priority |
|--------|----------|--------|----------|
| CUSTOMERS | Creation and Deletion of Customer profile | Done | P2 |
| CUSTOMERS | Creation of Customer profile with login account | Done | P2 |
| CUSTOMERS | Updating of Customer profile details | Done | P2 |
| CUSTOMERS | Importing of Customer | Done | P2 |
| CUSTOMERS | Exporting of Customer | Done | P2 |
| CUSTOMERS | Search for a Customer | Done | P2 |

### Phase 5: Settings - Members (P2)

| Module | Scenario | Status | Priority |
|--------|----------|--------|----------|
| SETTINGS | Adding of Members | Done | P2 |
| SETTINGS | Editing of Members | Done | P2 |
| SETTINGS | Disabling of Members | Done | P2 |
| SETTINGS | Search a team member | Done | P2 |
| SETTINGS | Filter by team region | Done | P2 |
| SETTINGS | Inviting of Members | Blocked | P2 |

### Phase 6: Run Schedules (P2)

| Module | Scenario | Status | Priority |
|--------|----------|--------|----------|
| SETTINGS | Create run schedule | Done | P2 |
| SETTINGS | Import run schedule | Done | P2 |
| SETTINGS | Add, Edit and delete a run schedule stop | Done | P2 |
| SETTINGS | Add, Edit and delete a run schedule shipment | Done | P2 |
| SETTINGS | Create trip on run schedule - future date | In Progress | P2 |
| SETTINGS | Create trip on run schedule - current date | In Progress | P2 |

### Phase 7: Accounting (P2) - NEW TESTS ADDED

| Module | Scenario | Status | Priority |
|--------|----------|--------|----------|
| ACCOUNTING | Generation of Invoice for Completed Stops (Team Member) | Not Started | P2 |
| ACCOUNTING | Generation of Invoice for Failed Stops (Team Member) | Not Started | P2 |
| ACCOUNTING | Single and Bulk deletion of Invoice | Not Started | P2 |
| ACCOUNTING | Single and Bulk updating of payment status | Not Started | P2 |
| ACCOUNTING | Single and Bulk sending of email | Not Started | P2 |
| ACCOUNTING | Download Invoice PDF | Not Started | P2 |
| ACCOUNTING | Download Invoice Excel | Not Started | P2 |
| ACCOUNTING | Exporting of Invoice | Not Started | P2 |
| ACCOUNTING | Generate Team Member Invoice with Tax | Not Started | P2 |
| ACCOUNTING | Generate invoice for team member adjustment | Not Started | P2 |
| ACCOUNTING | Generation of Invoice for Completed Stops (Customer) | Not Started | P2 |
| ACCOUNTING | Generation of Invoice for Failed Stops (Customer) | Not Started | P2 |
| ACCOUNTING | Generate invoice for customer adjustment | Not Started | P2 |
| ACCOUNTING | Filter by customer (Review Charges) | Not Started | P3 |
| ACCOUNTING | Filter by status (Review Charges) | Not Started | P3 |
| ACCOUNTING | Filter by start and end date (Review Charges) | Not Started | P3 |
| ACCOUNTING | Single/Bulk row recalculation | Not Started | P3 |
| ACCOUNTING | Single/Bulk approval of jobs | Not Started | P3 |
| ACCOUNTING | Single/Bulk disapproval of jobs | Not Started | P3 |
| ACCOUNTING | Create/Approve/Unapprove/Delete Team Member Adjustment | Not Started | P3 |
| ACCOUNTING | Create/Approve/Unapprove/Delete Customer Adjustment | Not Started | P3 |

### Phase 8: Items Management (P3) - NEW TESTS ADDED

| Module | Scenario | Status | Priority |
|--------|----------|--------|----------|
| ITEMS | Import of stops associated to items | Not Started | P3 |
| ITEMS | Import of shipment associated to items | Not Started | P3 |
| ITEMS | Updating of Barcode / Description | Not Started | P3 |
| ITEMS | Deletion of items | Not Started | P3 |
| ITEMS | Unlinking of items | Not Started | P3 |
| ITEMS | Changing of Item status | Not Started | P3 |
| ITEMS | Viewing of Item details page | Not Started | P3 |
| ITEMS | Filter by Location | Not Started | P3 |
| ITEMS | Filter by Status | Not Started | P3 |
| ITEMS | Filter by Scanned Date | Not Started | P3 |
| ITEMS | Filter by Warehouse | Not Started | P3 |
| ITEMS | Search item | Not Started | P3 |
| ITEMS | Exporting of items | Not Started | P3 |

### Phase 9: Optimise Stops (P3) - NEW TESTS ADDED

| Module | Scenario | Status | Priority |
|--------|----------|--------|----------|
| OPTIMISE STOPS | Optimise Stops with capacity enabled | Not Started | P3 |
| OPTIMISE STOPS | Optimise Stops without capacity enabled | Not Started | P3 |
| OPTIMISE STOPS | Exporting of Optimised trips | Not Started | P3 |
| OPTIMISE STOPS | Optimise stops save model for later | Not Started | P3 |
| OPTIMISE STOPS | Optimise stops load saved model | Not Started | P3 |
| OPTIMISE STOPS | Optimise Stops using Old Optimise | Not Started | P3 |
| OPTIMISE STOPS | Optimise Stops using New Optimise | Not Started | P3 |

### Phase 10: Settings - Advanced (P3) - NEW TESTS ADDED

| Module | Scenario | Status | Priority |
|--------|----------|--------|----------|
| SETTINGS | Create a Team (for single user) | Not Started | P3 |
| SETTINGS | Update team details | Not Started | P3 |
| SETTINGS | Update team logo | Not Started | P3 |
| SETTINGS | Create/Edit/Delete Custom Action Email config | Not Started | P3 |
| SETTINGS | Create/Edit/Delete SMS Custom Action config | Not Started | P3 |
| SETTINGS | Checking of Email/SMS Arrival for event triggers | Not Started | P3 |
| SETTINGS | Create/Edit/Delete questions | Not Started | P3 |
| SETTINGS | Configure Questions with conditions | Not Started | P3 |
| SETTINGS | Create/Import/Update/Delete warehouse | Not Started | P3 |
| SETTINGS | Filter/Search warehouses | Not Started | P3 |

### Phase 11: Maps (P4)

| Module | Scenario | Status | Priority |
|--------|----------|--------|----------|
| MAPS | Checking display of planned routes | Not Started | P4 |
| MAPS | Stop, Start/End location, Driver marker display | Not Started | P4 |
| MAPS | Geofence IN/OUT movement | Not Started | P4 |
| MAPS | Verification of Stops in Map | Not Started | P4 |

## Blocked Scenarios (Require Investigation)

| Module | Scenario | Blocker |
|--------|----------|---------|
| TRIPS | Viewing of Notes submitted from mobile app | Mobile dependency - Questions and Signatures only display when submitted via mobile |
| STOPS | Importing of Assigned/Unassigned Stops with different trip dates | Excel date handling investigation needed |
| STOPS | Verification of image and content of PDF | PDF download issue investigation needed |
| SHIPMENT | Updating of Shipment from past to current | Unable to create past dated Shipment |
| SHIPMENT | Importing of Assigned/Unassigned Shipment with different trip dates | Excel date handling investigation needed |
| SETTINGS | Inviting of Members | Email verification investigation needed |

## New Scenarios to Add (From "to Add" Sheet)

| Feature | JIRA Ticket | Priority |
|---------|-------------|----------|
| Frequent Addresses page | CORE-675 | P3 |
| New Customer field separation | CORE-3133 | P2 |
| New item fields in Stop/Shipment forms | CORE-2793 | P2 |
| Shopify smoke test | No ticket | P3 |
| Address auto-complete verification | CORE-3194 | P2 |
| Add notes (photo, files etc) | No ticket | P3 |
| Duplicate stops | No ticket | P3 |
| Editing of items in trip details page | No ticket | P3 |
| Creation of customer from create stop form | No ticket | P3 |

## Test Files Added in This Update

### Page Objects (app.model/pages/)
- `accounting.page.js` - Accounting module page object
- `items.page.js` - Items module page object
- `optimise.page.js` - Optimise Stops module page object
- `settings.page.js` - Settings module page object (Team Profile, Custom Actions, Questions, Warehouses)

### Test Data (app.model/data/)
- `accounting-data.json` - Test data for accounting tests
- `items-data.json` - Test data for items tests
- `optimise-data.json` - Test data for optimise tests
- `settings-data.json` - Test data for settings tests

### Test Specs (app.model/tests/)
- `accounting.spec.js` - 39 test scenarios for Accounting module
- `items.spec.js` - 13 test scenarios for Items module
- `optimise.spec.js` - 7 test scenarios for Optimise Stops module
- `settings.spec.js` - 28 test scenarios for Settings module (Team Profile, Custom Actions, Questions, Warehouses)

## Running Tests

```bash
# Run all tests
npm run test

# Run specific test file
npx playwright test accounting.spec.js

# Run tests with headed browser
npm run test:headed

# Run tests with Allure report
npm run test:allure
```

## Recommendations

1. **Immediate Priority**: Focus on completing the In Progress tests (Run Schedule trip creation) and unblocking the Blocked scenarios.

2. **Short-term**: Execute the newly added test scripts for Accounting, Items, Optimise, and Settings modules to validate the page objects and test data.

3. **Medium-term**: Add test coverage for the "to Add" scenarios, particularly the new Customer field separation (CORE-3133) and Address auto-complete verification (CORE-3194).

4. **Long-term**: Investigate and implement Maps module tests which require visual verification capabilities.

## Notes

- All new test scripts follow the existing Page Object Model pattern used in the repository
- Test data is externalized in JSON files for easy maintenance
- Tests include proper setup (beforeEach) and cleanup (delete created data) to ensure test isolation
- Success messages are verified after each action to confirm operation completion
