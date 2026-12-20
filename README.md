# 💱 Currency Converter

A simple, interactive currency converter built with HTML, CSS, and JavaScript. Enter an amount, pick two currencies, and get the converted value using exchange-rate data from the CurrencyFreaks API.

## Features

- **Currency conversion:** convert an amount between supported currencies.
- **Multiple currencies:** choose from a wide range of currency codes.
- **Country flags:** shows the flag for each selected currency.
- **Currency names:** shows the full name of the selected currency.
- **Swap currencies:** switch the source and target currencies in one click.
- **Exchange rate:** displays the calculated conversion rate.
- **Last updated:** shows the date of the fetched exchange-rate data.
- **Responsive design:** layout adjusts for smaller screens.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Application structure |
| CSS3 | Styling, Flexbox, and responsive layout |
| JavaScript (ES6+) | Application logic and DOM manipulation |
| Fetch API | Fetching exchange-rate data |
| Async/Await | Handling asynchronous operations |
| CurrencyFreaks API | Exchange-rate data |
| FlagsAPI | Country flags |
| Font Awesome | Icons |
| Google Fonts (Inter) | Typography |

## Project Structure

```
currencyConverter/
├── index.html    # Main HTML structure
├── style.css     # Application styling
├── script.js     # Currency conversion functionality
├── codes.js      # Currency and country code mappings
└── README.md     # Project documentation
```

## How to Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/ankushkedar5/currencyConverter.git
   ```

2. Open the project folder:

   ```bash
   cd currencyConverter
   ```

3. Open `index.html` in your browser, or use the **Live Server** extension in VS Code.

4. Enter an amount, select the currencies, and click **Get Exchange Rate**.

## APIs Used

### CurrencyFreaks API

Provides the exchange-rate data used for conversion.

```
https://open-rates.currencyfreaks.com/rates
```

### FlagsAPI

Provides country flags based on the country code linked to each currency.

```
https://flagsapi.com/{COUNTRY_CODE}/flat/64.png
```

## Future Improvements

- [ ] Better error handling for API and network failures
- [ ] Loading indicators while fetching exchange rates
- [ ] Improved currency search and selection
- [ ] Result formatting that follows each currency's conventions
- [ ] More detailed currency information

## Author

**Ankush Kedar**
GitHub: [@ankushkedar5](https://github.com/ankushkedar5)

---

If you find this project useful, consider giving it a ⭐ on GitHub.
