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
        "https://www.cosmo.global/laravel/api/exchange-rates/USD"
      );
      setCurrencies(response.data);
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
    <div className="">
      <div>
        <select
          className=" border-none bg-transparent "
          value={toCurrency}
          onChange={handleCurrencyChange}
        >
          {currencies.map((currency) => (
            <option
              key={currency.currency}
              className="bg-[#656E9A]"
              value={currency.currency}
            >
              {currency.currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Currency;
