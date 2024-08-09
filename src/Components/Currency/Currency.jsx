import React from "react";
import axios from "axios";
import { useQuery, useQueryClient, useMutation } from "react-query";

// Fetch currencies from the API
const fetchCurrencies = async () => {
  const response = await axios.get("http://localhost:8000/api/exchange-rates/USD");
  return response.data;
};

// Fetch user location based on IP address
const getUserLocation = async () => {
  try {
    const ipResponse = await axios.get('https://api.ipify.org?format=json');
    const userIP = ipResponse.data.ip;

    const locationResponse = await axios.get(`http://ip-api.com/json/${userIP}?fields=status,message,country,countryCode,region,regionName,city,zip,lat,lon,timezone,currency,isp,org,as,query`);
    return locationResponse.data;
  } catch (error) {
    console.error('Error fetching location data:', error);
    return {};
  }
};

// Allowed currencies
const allowedCurrencies = ["USD", "AED", "EGP", "BHD", "IQD", "SAR", "QAR", "KWD", "JOD"];

const useInitialCurrency = () => {
  return useQuery("initialCurrency", async () => {
    const storedCurrency = localStorage.getItem("selectedCurrency");
    
    if (storedCurrency) {
      return storedCurrency;
    }
    
    const locationData = await getUserLocation();
    const userCurrency = locationData.currency || "USD";

    if (allowedCurrencies.includes(userCurrency)) {
      localStorage.setItem("selectedCurrency", userCurrency);
      return userCurrency;
    } else {
      localStorage.setItem("selectedCurrency", "USD");
      return "USD";
    }
  });
};

const Currency = () => {
  const queryClient = useQueryClient();
  const { data: initialCurrency } = useInitialCurrency();
  
  const { data: currencies, error, isLoading } = useQuery("currencies", fetchCurrencies);

  const mutation = useMutation(
    (selectedCurrency) => {
      localStorage.setItem("selectedCurrency", selectedCurrency);
      queryClient.invalidateQueries("currencies");
      window.location.reload();
    }
  );

  if (isLoading) return <div>{initialCurrency}</div>;
  if (error) return <div>{initialCurrency}</div>;

  return (
    <div>
      <div>
        <select
          className="border-none bg-transparent"
          value={initialCurrency}
          onChange={(e) => mutation.mutate(e.target.value)}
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
};

export default Currency;
