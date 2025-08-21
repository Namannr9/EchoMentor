import { useEffect, useState } from "react";
import "./style.css";
import { useNavigate } from "react-router";
// import { login } from "../../../Api/ApiConfig";
import LoggedInMessage from "./ThankYou";
import Joi from "joi";
import Header from "../../../components/header/Header";
import Footer from "../../../components/footer/Footer";
import { useDispatch, useSelector } from "react-redux";
import {
  login,
  setIsAuthenticated,
  signupUser,
} from "../../../stores/slices/authSlice";
import toast, { Toaster } from "react-hot-toast";

const Loginx = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const authState = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [emailReg, setEmailReg] = useState("");
  const [passwordReg, setPasswordReg] = useState("");
  const [contactNumber, setContactNumber] = useState("");

  const [isLogged, setIsLogged] = useState(false);
  const [errors, setErrors] = useState({});

  const schema = Joi.object({
    name: Joi.string().min(6).required(),
    emailReg: Joi.string()
      .email({ tlds: { allow: false } })
      .required(),
    passwordReg: Joi.string().min(6).required(),
    contactNumber: Joi.string()
      .pattern(/^\d{10,}$/)
      .required(),
    location: Joi.string().required(),
  });

  const handlefullNameChange = (event) => {
    setName(event.target.value);
  };

  const handlelocationChange = (event) => {
    setLocation(event.target.value);
  };

  const handleEmailRegChange = (event) => {
    setEmailReg(event.target.value);
  };

  const handlePasswordRegChange = (event) => {
    setPasswordReg(event.target.value);
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const contactNumberHandler = (event) => {
    setContactNumber(event.target.value);
  };

  useEffect(() => {
    const container = document.getElementById("container");
    const registerBtn = document.getElementById("register");
    const loginBtn = document.getElementById("login");

    const handleRegisterClick = () => {
      container.classList.add("active");
    };

    const handleLoginClick = () => {
      container.classList.remove("active");
    };

    registerBtn.addEventListener("click", handleRegisterClick);
    loginBtn.addEventListener("click", handleLoginClick);

    return () => {
      registerBtn.removeEventListener("click", handleRegisterClick);
      loginBtn.removeEventListener("click", handleLoginClick);
    };
  }, []);

  const handleSignIn = async (e) => {
    e.preventDefault();
    const errors = validateSignInForm({ email, password });
    if (errors) {
      setErrors(errors);
      return;
    }
    const res = await dispatch(login({ email, password }));
    if (res.payload.status == 200) {
      dispatch(setIsAuthenticated(true));
      // setTimeout(() => navigate("/expert-profile"), 500);
      navigate("/");
      window.location.reload();
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    const errors = validateSignUpForm({
      name,
      emailReg,
      passwordReg,
      contactNumber,
      location,
    });
    if (errors) {
      setErrors(errors);
      console.log(errors);
      return;
    }

    const res = await dispatch(
      signupUser({
        email: emailReg,
        password: passwordReg,
        name: name,
        type: "user",
        contactNumber: contactNumber,
        location: location,
      })
    );

    if (res?.payload?.status == 200) {
      setTimeout(() => window.location.reload(), 2000);
    }
  };

  const expertLoginStyle = {
    color: "white",
  };

  const navigateToExpertRegistration = () => {
    navigate("/register/expert");
  };

  // JOI code begins

  const signInSchema = Joi.object({
    email: Joi.string()
      .email({ tlds: { allow: false } })
      .required(),
    password: Joi.string().min(6).required(),
  });

  const validateSignInForm = (data) => {
    const { error } = signInSchema.validate(data);
    if (!error) return null;

    const errors = {};
    for (let item of error.details) {
      errors[item.path[0]] = item.message;
    }
    return errors;
  };

  const validateSignUpForm = (data) => {
    const { error } = schema.validate(data);
    if (!error) return null;

    const errors = {};
    for (let item of error.details) {
      console.log(error);
      errors[item.path[0]] = item.message;
    }
    return errors;
  };

  useEffect(() => {
    if (authState?.res?.status == 200) {
      toast.success(authState.res.data.message);
      setIsLogged(true);
      // navigate("/loggedin");
    }
    if (authState?.error?.status == 400) {
      toast.error(authState?.error?.error);
    }
  }, [authState]);
  return (
    <>
      <Toaster position="top-right" />
      <div className="root-container">
        <div className="container" id="container">
          <div className="form-container sign-up">
            <form onSubmit={handleSignUp}>
              <h2>Create Account</h2>
              <br></br>
              {/* <span>or use your email for registration</span> */}
              <input
                onChange={handlefullNameChange}
                type="text"
                placeholder="Full Name"
                value={name}
                required
              />
              {errors && errors.name && (
                <div className="error">{errors.name}</div>
              )}
              <input
                onChange={handleEmailRegChange}
                type="text"
                placeholder="Email"
                value={emailReg}
                required
              />
              {errors && errors.emailReg && (
                <div className="error">{errors.emailReg}</div>
              )}
              <input
                onChange={contactNumberHandler}
                type="text"
                placeholder="Contact No."
                value={contactNumber}
                required
              />
              {errors.contactNumber && (
                <div className="error">{errors.contactNumber}</div>
              )}
              <input
                onChange={handlelocationChange}
                type="text"
                placeholder="Location"
                value={location}
                required
              />
              {errors && errors.location && (
                <div className="error">{errors.location}</div>
              )}
              <input
                onChange={handlePasswordRegChange}
                type="password"
                placeholder="Password"
                required
                value={passwordReg}
              />
              {errors && errors.passwordReg && (
                <div className="error">{errors.passwordReg}</div>
              )}
              <button type="submit">Sign Up</button>
              <br></br>
              <span id="register-link">
                Already a member?{" "}
                <a id="login" style={{ cursor: "pointer" }}>
                  <u>Log in</u>
                </a>
              </span>

              <p
                className="expert-register"
                onClick={navigateToExpertRegistration}
              >
                <u>Expert Registration</u>
              </p>
            </form>
          </div>
          <div className="form-container sign-in">
            <form>
              <h1>Sign In</h1>
              <br></br>
              <span>or use your email password</span>
              <input
                onChange={handleEmailChange}
                type="email"
                placeholder="Email"
                required
              />
              {/* Display email validation error */}
              {errors && errors.email && (
                <div className="error">{errors.email}</div>
              )}
              <input
                onChange={handlePasswordChange}
                type="password"
                placeholder="Password"
                required
              />
              {/* Display password validation error */}
              {errors && errors.password && (
                <div className="error">{errors.password}</div>
              )}
              <a href="#">Forget Your Password?</a>
              <button onClick={handleSignIn}>Sign In</button>
              <br></br>

              <span id="register-link">
                Don't have an account?{" "}
                <a id="register" style={{ cursor: "pointer" }}>
                  <u>Register</u>
                </a>
              </span>
            </form>
          </div>
          {/* {isLogged && (
            // <LoggedInMessage isOpen={isLogged} />
            
          )} */}
          <div className="toggle-container">
            <div className="toggle">
              <div className="toggle-panel toggle-left">
                <h1>Hello!</h1>
              </div>
              <div className="toggle-panel toggle-right">
                <h1>Welcome Back!</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loginx;
