import React, { useState, useEffect } from "react";
import axios from "axios";
import "./register.css";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ClipLoader } from "react-spinners";

function Registration() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      gender: "",
      phoneNumber: "",
      address: "",
      apartment: "",
      countryName: "",
      region: "",
      city: "",
      zipCode: "",
    });
    const [countries, setCountries] = useState([]);
    const [registrationStatus, setRegistrationStatus] = useState(null);
  
    useEffect(() => {
      axios
        .get("https://restcountries.com/v3.1/all")
        .then((response) => {
          const countryData = response.data?.map(
            (countryName) => countryName.name.common
          );
          countryData.sort();
          setCountries(countryData);
        })
        .catch((error) => {
          console.error("Error fetching countries:", error);
        });
    }, []);
  
    const handleChange = (e) => {
      const { name, value } = e.target;
  
      setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: value,
      }));
    };
  
    const handleSubmit = (e) => {
      e.preventDefault();
      setLoading(true);
      if (formData.password !== formData.confirmPassword) {
        alert("Password and Confirm Password do not match.");
        setLoading(false);
        return;
      }
  
      const registrationData = {
        email: formData.email,
        Password: formData.password,
        FirstName: formData.firstName,
        LastName: formData.lastName,
        gender: formData.gender,
        phone_number: formData.phoneNumber,
        address: formData.address,
        apartment: formData.apartment,
        countryName: formData.countryName,
        region: formData.region,
        city: formData.city,
        zip_code: formData.zipCode,
      };
  
      axios
        .post("http://localhost:8000/api/register", registrationData)
        .then((response) => {
          setLoading(false);
          setRegistrationStatus("success");
          toast.success("Registration successful", {
            position: toast.POSITION.TOP_RIGHT,
            onClose: () => navigate("/login"),
          });
          console.log(response.data);
          setFormData({
            email: "",
            password: "",
            confirmPassword: "",
            firstName: "",
            lastName: "",
            gender: "",
            phoneNumber: "",
            address: "",
            apartment: "",
            countryName: "",
            region: "",
            city: "",
            zipCode: "",
          });
        })
        .catch((error) => {
          setLoading(false);
          setRegistrationStatus("error");
          if (error.response && error.response.status === 409) {
            toast.error("Email already in use.");
          } else {
            toast.error("Registration failed.");
          }
          console.error(
            "Registration failed:",
            error.response ? error.response.data : "An unknown error occurred"
          );
        });
    };
    return (
      <div>
        <Navbar />
        <div className="registration-form">
          <h2 className="registertitle">Register</h2>
          <form className="form-wrapper" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                className="register-label"
                type="email"
                name="email"
                placeholder="Email*"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                className="register-label"
                type="password"
                name="password"
                placeholder="Password*"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                className="register-label"
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password*"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              <div className="register-name">
                <input
                  className="register-name1"
                  type="text"
                  name="firstName"
                  placeholder="First Name*"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                <input
                  className="register-name2"
                  type="text"
                  name="lastName"
                  placeholder="Last Name*"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="register-label">
              <select
                className="register-country"
                name="gender"
                value={formData.gender}
                required
                onChange={handleChange}
              >
                <option value="">Select Gender*</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div className="form-group">
              <input
                className="register-label"
                type="tel"
                name="phoneNumber"
                placeholder="Phone Number*"
                value={formData.phoneNumber}
                required
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <input
                className="register-label"
                type="text"
                name="address"
                placeholder="Address*"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                className="register-label"
                type="text"
                name="apartment"
                placeholder="Apartment*"
                value={formData.apartment}
                onChange={handleChange}
                required
              />
            </div>
            <div className="register-name">
              <div className="register-name1">
                <select
                  className="register-country"
                  value={formData.countryName}
                  onChange={handleChange}
                  required
                  name="countryName"
                >
                  <option value="" disabled hidden>
                    Select Country*
                  </option>
                  {countries?.map((country, index) => (
                    <option key={index} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <input
                  className="register-label"
                  type="text"
                  name="region"
                  placeholder="Region*"
                  value={formData.region}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="register-name">
              <input
                className="register-label"
                type="text"
                name="city"
                placeholder="City*"
                value={formData.city}
                required
                onChange={handleChange}
              />
              <input
                className="register-name1"
                type="text"
                name="zipCode"
                placeholder="Zip Code*"
                value={formData.zipCode}
                required
                onChange={handleChange}
              />
            </div>
  
            <button type="submit" className="register-button" disabled={loading}>
              {loading ? <ClipLoader size={20} /> : "Register"}
            </button>
  
            <p className="RegisterButton">
              Already have an account <br /> <Link to="/login">Login now!</Link>
            </p>
          </form>
        </div>
        <Footer />
      </div>
    );
  }

export default Registration