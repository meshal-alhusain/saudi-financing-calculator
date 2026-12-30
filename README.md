# Saudi Financing Calculator | حاسبة التمويل

A web page in Arabic and English that shows what a flat-rate financing offer really costs per year.

**[Open the live calculator](https://meshal-alhusain.github.io/saudi-financing-calculator/)**

![Calculator in Arabic](docs/screenshot.png)

## Why

A flat rate is charged on the full amount for the whole term, even though the balance falls every month. On SAR 100,000 over 60 months, a 3% flat rate costs about **5.79%** a year. With SAR 1,000 of fees deducted upfront, it costs about **6.23%**.

## What it shows

- Monthly payment, total profit and fees
- The real yearly cost, with fees included and monthly compounding, as in SAMA's APR formula
- How much of each year's payments goes to profit and to principal

## Run it

```bash
npm start   # then open http://localhost:8000
npm test
```

There are no dependencies. The maths is in `finance.js` and the page is in `index.html`.

## Limits

This is a learning tool. A lender's official APR can differ, because it counts actual days and may include other fees. Versions before December 2026 showed the monthly rate x 12, which gives 5.64% in the example above.
