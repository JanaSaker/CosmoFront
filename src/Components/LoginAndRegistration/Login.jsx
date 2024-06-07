import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";


function Login() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const rememberMePreference = localStorage.getItem("rememberMe");
    if (rememberMePreference === "true") {
      setRememberMe(true);
    }
  }, []);


  const generateRandomString = (length) => {
    const characters = 'ABC3253526790-DEFGHIJ@$%&^*8345789NOP()!&@QRSTXYZabcdijklmnopqrstuvwxyz0123456789 @$#%!';
    let result = '';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  };
  
  const obfuscateUserId = (userId) => {
    const prefix = generateRandomString(250);
    const suffix = generateRandomString(8);
    return `${prefix}${userId}${suffix}`;
  };


  const obfuscateCartId = (cartId) => {
    const prefix = generateRandomString(250);
    const suffix = generateRandomString(8);
    return `${prefix}${cartId}${suffix}`;
  };

  const handleLogin = () => {
    if (!email || !password) {
      setError("Please fill in both email and password fields.");
    } else {
      setError("");
      setLoading(true);
      axios
        .post("http://localhost:8000/api/login", {
          email: email,
          Password: password,
        })
        .then((response) => {
          if (response.status === 200 && response.data && response.data.user) {
            const obfuscatedUserId = obfuscateUserId(response.data.user.id);
            localStorage.setItem("clientInfo", obfuscatedUserId);
            localStorage.setItem("firstName", response.data.user.FirstName);
            localStorage.removeItem("cartId");
            localStorage.removeItem("cart");
            localStorage.removeItem("cartLength");
            axios
              .get(
                `http://localhost:8000/api/cart/${response.data.user.id}/latest-cart`
              )
              .then((cartResponse) => {
                if (
                  cartResponse.data &&
                  cartResponse.data.cart &&
                  Array.isArray(cartResponse.data.cart.product)
                ) {
                  const formattedCart = cartResponse.data.cart.product.map(
                    (product) => ({
                      productId: String(product.id),
                      selectedSize: String(product.sizeDetails.id),
                      quantity: product.pivot.quantity,
                    })
                  );
                  const totalQuantities = formattedCart.reduce((total, item) => total + item.quantity, 0);
                  localStorage.setItem("cartLength", totalQuantities.toString());
                  window.dispatchEvent(new Event('storage'));
                  localStorage.setItem("cart", JSON.stringify(formattedCart));

                  const obfuscatedCartId = obfuscateCartId( cartResponse.data.cart.id.toString());
                  localStorage.setItem("cartInfo", obfuscatedCartId);

            
                  navigate("/");
                } else {
                  console.error(
                    "Cart data is not in the expected format:",
                    cartResponse.data
                  );
                  localStorage.setItem("cart", JSON.stringify([]));
                  navigate("/");
                }
              })
              .catch((cartError) => {
                console.error("Failed to fetch cart:", cartError);
                navigate("/");
              });
          } else {
            setError("Error in login process.");
          }
        })
        .catch((error) => {
          let errorMessage = "An error occurred during login.";
          if (error.response && error.response.data.error) {
            errorMessage = error.response.data.error;
          } else if (
            error.response &&
            (error.response.status === 401 || error.response.status === 400)
          ) {
            errorMessage = "Invalid email or password.";
          } else if (error.response && error.response.status === 405) {
            console.error(
              "For security reasons, you should reset the password.",
            
            );
          } else {
            console.error("eror");
          }
          setError(errorMessage);
          setLoading(false);
        });
    }
  };

  return (
    <div>
      <div className="loginwrapper">
        <div className="login">
          <h1 className="logintitle">Login</h1>

          <input
            className="loginLabel"
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="loginLabel"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="error">{error}</p>}

          <div className="memoryLoss">
            <label className="rememberMe">
              <input
                className="logcheck"
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              />
              Remember me
            </label>
            <a className="passForgot" href="/verification">
              Forgot your password?
            </a>
          </div>
          <button
            className="border-[1px] border-[red] w-[100%] h-[50px] bg-[blue] "
            onClick={handleLogin}
            disabled={loading}
          >
          </button>
          <p className="RegisterButton">
            Don't Have an Account Yet <br />
            <Link to="/register">Register now!</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
export default Login