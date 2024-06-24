import React, { useState, useEffect } from "react";
import axios from "axios";


function Currency() {
  const [currencies, setCurrencies] = useState([]);
  const [toCurrency, setToCurrency] = useState(
    localStorage.getItem("selectedCurrency") || "USD"
  );

  useEffect(() => {
    fetchCurrencies();
  }, []);

  useEffect(() => {
    localStorage.setItem("selectedCurrency", toCurrency);
  }, [toCurrency]);

  const fetchCurrencies = async () => {
    try {
      const response = await axios.get(
        "https://cosmo.global/laravel/api/exchange-rates/USD"
      );
      setCurrencies(response.data);
      console.log("response.dataaaa", response.data);
    } catch (error) {
      console.error("Error fetching currencies:", error);
    }
  };

  const handleCurrencyChange = (e) => {
    const selectedCurrency = e.target.value;
    setToCurrency(selectedCurrency);
    window.location.reload();
  };

  return (
    <div className="currency">
      <div>
        <select
          className="currency-btn"
          value={toCurrency}
          onChange={handleCurrencyChange}
        >
          {currencies.map((currency) => (
            <option key={currency.currency} value={currency.currency}>
              {currency.currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

}

export default Currency