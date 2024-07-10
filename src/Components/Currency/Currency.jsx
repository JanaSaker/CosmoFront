import React from "react";
import axios from "axios";
import { useQuery, useQueryClient } from "react-query";

const fetchCurrencies = async () => {
  const response = await axios.get("https://www.cosmo.global/laravel/api/exchange-rates/USD");
  console.log("helloo")
  return response.data;
};

function Currency() {
  const queryClient = useQueryClient();

  const { data: currencies, error, isLoading } = useQuery("currencies", fetchCurrencies);

  const toCurrency = localStorage.getItem("selectedCurrency") || "USD";

  const handleCurrencyChange = (e) => {
    const selectedCurrency = e.target.value;
    localStorage.setItem("selectedCurrency", selectedCurrency);
    queryClient.invalidateQueries("currencies"); // Optional: if you want to refetch data on currency change
    window.location.reload();
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>{toCurrency}</div>;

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
