# 💱 Currency Converter

A lightweight currency converter built with plain HTML, CSS, and JavaScript. Enter an amount, pick two currencies, and get the converted value using live exchange rates. No frameworks, no build step, and no API key.

## Features

- **157 currencies:** every currency in `codes.js` is available in both dropdowns, defaulting to **USD → INR**.
- **Country flags:** the flag updates whenever you change a currency.
- **Full currency names:** the selected currency's name (for example, *United States Dollar*) appears under each dropdown.
- **Swap button:** exchanges the From and To currencies, including their flags and names, with a 360° spin animation.
- **Live rates:** rates are fetched from the CurrencyFreaks API when the page loads and again on every conversion.
- **Rate summary:** shows the converted result, the per-unit rate (`1 USD = … INR`), and the date of the rate data.
- **Auto-fitting result:** the result text shrinks as the number gets longer so it stays inside the result box.
- **Input handling:** an empty amount or a value below 1 is reset to `1`.
- **Responsive layout:** a media query scales the card down for tablets and phones.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and form |
| CSS3 | Flexbox layout, gradients, transitions, responsive styles |
| JavaScript (ES6+) | DOM manipulation and conversion logic |
| Fetch API + async/await | Requesting exchange-rate data |
| [CurrencyFreaks API](https://open-rates.currencyfreaks.com/rates) | Exchange rates |
| [FlagsAPI](https://flagsapi.com) | Country flag images |
| [Font Awesome](https://fontawesome.com) | Swap and clock icons |
| [Google Fonts (Inter)](https://fonts.google.com/specimen/Inter) | Typography |

## Project Structure

```
currencyConverter/
├── index.html        # Page markup: amount input, dropdowns, result box
├── style.css         # Styling, animations, and responsive rules
├── script.js         # Fetching rates, conversion logic, swap, flags
├── codes.js          # countryList (currency → country code) and countryNames (currency → full name)
├── background.jpg    # Page background image
└── README.md         # Project documentation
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

4. Enter an amount, choose the currencies, and click **Get Exchange Rate**.

An internet connection is required for rates, flags, icons, and fonts.

## How It Works

1. On load, `script.js` fills both dropdowns from `countryList` in `codes.js` and fetches the latest rates from the API.
2. The API returns every rate relative to USD, so the conversion depends on the currency pair:

   | Case | Formula |
   | --- | --- |
   | Same currency | `amount` |
   | From USD | `rates[to] × amount` |
   | To USD | `(1 ÷ rates[from]) × amount` |
   | Any other pair | `(rates[to] ÷ rates[from]) × amount` |

3. Changing a dropdown looks up the matching country code and name to update the flag and label.
4. The result is rounded to 6 decimal places, and the font size is adjusted to fit the result box.

## API Reference

**CurrencyFreaks (exchange rates)**

```
GET https://open-rates.currencyfreaks.com/rates
```

The response contains a `date` field and a `rates` object keyed by currency code, with values relative to USD.

**FlagsAPI (flag images)**

```
https://flagsapi.com/{COUNTRY_CODE}/flat/64.png
```

## Future Improvements

- [ ] Handle API and network errors with a visible message
- [ ] Show a loading indicator while rates are fetching
- [ ] Allow amounts below 1, such as `0.5`
- [ ] Cache rates instead of fetching on every click
- [ ] Add a searchable currency picker
- [ ] Format results with thousands separators and currency symbols
- [ ] Show more detail for each currency

## Author

**Ankush Kedar**
GitHub: [@ankushkedar5](https://github.com/ankushkedar5)

---

If you find this project useful, consider giving it a ⭐ on GitHub.
