***INTRODUCTION***

This project aims to streamline and improve the process of the App Portal, focusing on enhancing the web-based functionalities within the portal. The objective is to ensure that users can seamlessly interact with the App Portal across multiple browsers, including Chromium, Firefox, and other major web browsers, providing a consistent and efficient experience for all users.

***GETTING STARTED***

## 1. Installation Process

To get started with this project, follow the steps below:

1. Clone the repository to your local machine:
   ```bash
   git clone https://locate2u-devops@dev.azure.com/locate2u-devops/Locate2u/_git/L2U.Automation.AppPortal
2. Go to the project directory:
    cd L2U.Automation.AppPortal
3. Install the dependencies:
    npm install

## 2. Software Dependencies

This project requires the following software dependencies:

Node.js (version 16.x or higher)
npm (Node Package Manager)
Playwright (for automating web interactions and cross-browser testing)
Allure 
    Note: Install allure-playwright using a package manager
``````````RUN COMMAND: npm install -D allure-playwright

## 3. Running the Test

Refer to the package.json in the "scripts" section to run the script based on the specific command you want to execute. 
Example:
To run all tests and automatically generate and open the Allure report, use ''npm run test:headed:allure