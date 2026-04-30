
Full Stack Product Scraper (Amazon and Walmart)

This project is a full-stack web scraping application built using TypeScript, Node.js, Express, Playwright, and React.

It takes a list of product SKUs, scrapes product details from Amazon and Walmart, shows the results in a web interface, and also saves the data into a CSV file.

---

What this project does

- Reads SKUs from a JSON file
- Detects whether each SKU belongs to Amazon or Walmart
- Opens the product page using Playwright
- Extracts product information including:
  - Title
  - Price
  - Description
  - Number of reviews and rating
- Sends results to a React UI
- Saves all scraped data into a CSV file
- Logs errors into a separate file if anything fails

---

Project structure

client/              React frontend
server/              Backend using Node.js and Express
server/src/          Scraper and API logic
skus.json            Input file containing product SKUs
product_data.csv     Output CSV file with scraped data
errors.log           Log file for failed requests

---

How to run the project

Step 1: Clone the repository

git clone https://github.com/sanjayshahu/scrapper.git
cd scrapper

---

Step 2: Install backend dependencies

cd server
npm install

---

Step 3: Start backend server

npx ts-node src/index.ts

The backend runs at:
http://localhost:5000

---

Step 4: Install frontend dependencies

Open a new terminal:

cd client
npm install

---

Step 5: Start frontend

npm start

The frontend runs at:
http://localhost:3000

---

How to use the application

- Open the React app in the browser
- Click on Start Scraping
- The backend will start scraping product data
- Results will be shown in the UI
- A CSV file will be generated automatically in the project root folder

---

Output

After running the scraper, a file named product_data.csv will be created.

It contains:

- SKU
- Source (Amazon or Walmart)
- Title
- Description
- Price
- Number of reviews and rating

---

Error handling

If a product fails to load or scrape:

- The error is written to errors.log
- The scraper continues running without stopping

---

Limitations

- Some products may not load due to CAPTCHA or anti-bot protection
- Website structure changes may break selectors
- Scraping is done one by one, not in parallel
- Internet connection must be stable while scraping

---

Possible improvements

- Add retry system for failed requests
- Add parallel scraping for better performance
- Add proxy support to avoid blocking
- Improve UI with better product display cards
- Add download button for CSV file in frontend

---

Tech stack

- React
- Node.js
- Express
- Playwright
- TypeScript
- csv-writer