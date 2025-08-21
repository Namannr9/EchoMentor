import Joi from "joi";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import expertImage from "../../../assets/expert.jpg";
import {
  sendOtpMail,
  signupExpert,
  verifyOtpMail,
} from "../../../stores/slices/authSlice";
import "./ExpertSignup.css";

const ExpertSignup = () => {
  const dispatch = useDispatch();
  const authState = useSelector((state) => state.auth);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [contactNumber, setcontactNumber] = useState("");
  const [verifyOtp, setverifyOtp] = useState("");
  const [location, setLocation] = useState("");
  const [linkedinUrl, setlinkedinUrl] = useState("");
  const [twitterUrl, settwitterUrl] = useState("");
  const [step, setStep] = useState(1);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [resendButtonDisabled, setResendButtonDisabled] = useState(false);

  // const navigate = useNavigate();

  const [errors, setErrors] = useState({});
  // all hooks

  const schemas = [
    Joi.object({
      name: Joi.string().required(),
      email: Joi.string()
        .email({ tlds: { allow: false } })
        .required(),
      password: Joi.string().min(6).required(),
      confirmPass: Joi.ref("password"),
      contactNumber: Joi.string().required(),
      location: Joi.string().required(),
    }),
    Joi.object({
      linkedinUrl: Joi.string().uri().required(),
      twitterUrl: Joi.string().uri().required(),
    }),
  ];

  const emailHandler = (e) => {
    setEmail(e.target.value);
  };
  const nameHandler = (e) => {
    setName(e.target.value);
  };
  const passwordHandler = (e) => {
    setPassword(e.target.value);
  };
  const confirmPassHandler = (e) => {
    setConfirmPass(e.target.value);
  };
  const contactNumberHandler = (e) => {
    setcontactNumber(e.target.value);
  };

  const linkedinHandler = (e) => {
    setlinkedinUrl(e.target.value);
  };

  const twitterHandler = (e) => {
    settwitterUrl(e.target.value);
  };

  const locationHandler = (e) => {
    setLocation(e.target.value);
  };

  const otpHandler = (e) => {
    setverifyOtp(e.target.value);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    dispatch(
      verifyOtpMail({
        email: email,
        otp: verifyOtp,
      })
    );
    setTimeout(() => {
      dispatch(
        signupExpert({
          type: "expert",
          email: email,
          password: password,
          name: name,
          contactNumber: contactNumber,
          location: location,
          linkedinUrl: linkedinUrl,
          twitterUrl: twitterUrl,
        })
      );
    }, 500);
  };

  // const verifyOtpfunction = (e) => {
  //   e.preventDefault();
  //   dispatch(
  //     verifyOtpMail({
  //       email: email,
  //       otp: verifyOtp,
  //     })
  //   );
  // };
  useEffect(() => {
    let timer;
    if (resendButtonDisabled) {
      timer = setTimeout(() => {
        setResendButtonDisabled(false);
      }, 20000); // 20 seconds in milliseconds
    }
    return () => clearTimeout(timer);
  }, [resendButtonDisabled]);

  const handleResendOtp = (e) => {
    e.preventDefault();
    dispatch(
      sendOtpMail({
        email: email,
      })
    );
    setResendButtonDisabled(true);
  };

  const handleBack = (e) => {
    e.preventDefault();
    if (step === 1) {
      return;
    }
    setIsOtpVerified(false);
    setStep(step - 1);
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (step === 1) {
      const { error } = schemas[0].validate({
        name,
        email,
        password,
        confirmPass,
        contactNumber,
        location,
      });

      if (error) {
        setErrors({
          ...errors,
          name:
            error.details.find((detail) => detail.context.key === "name")
              ?.message || "",
          email:
            error.details.find((detail) => detail.context.key === "email")
              ?.message || "",
          password:
            error.details.find((detail) => detail.context.key === "password")
              ?.message || "",
          confirmPass:
            error.details.find((detail) => detail.context.key === "confirmPass")
              ?.message || "",
          contactNumber:
            error.details.find(
              (detail) => detail.context.key === "contactNumber"
            )?.message || "",
          location:
            error.details.find((detail) => detail.context.key === "location")
              ?.message || "",
        });
        return;
      }
      if (!error) {
        setStep(step + 1);
        dispatch(
          sendOtpMail({
            email: email,
          })
        );
      }
    } else {
      const { error } = schemas[1].validate({ linkedinUrl, twitterUrl });
      if (error) {
        setErrors({
          ...errors,
          linkedinUrl:
            error.details.find((detail) => detail.context.key === "linkedinUrl")
              ?.message || "",
          twitterUrl:
            error.details.find((detail) => detail.context.key === "twitterUrl")
              ?.message || "",
        });
        return;
      }
    }
  };

  useEffect(() => {
    if (authState?.res?.status == 200) {
      toast.success(authState.res.data.message);
    }
    if (
      authState?.res?.status == 200 &&
      Object.keys(authState?.res?.data).includes("result")
    ) {
      toast.success(authState.res.data.result);
    }

    if (authState?.error?.status == 400) {
      toast.error(authState?.error?.error);
    }
  }, [authState]);
  return (
    <>
      <div className="root-container" style={{width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <div className="container-expert" id="container-expert">
          <Toaster position="top-right" />
          <div className="form-container-expert sign-in-expert">
            <form>
              <h1 style={{ marginTop: "20px" }}>Expert Register</h1>
              <br />

              {step === 1 ? (
                <table>
                  <tbody>
                    <tr>
                      <td>
                        <input
                          type="text"
                          onChange={nameHandler}
                          value={name}
                          id="Name"
                          placeholder="Full Name"
                        />
                        {errors.name && (
                          <div className="error">{errors.name}</div>
                        )}
                      </td>
                      <td>
                        <input
                          onChange={emailHandler}
                          type="text"
                          value={email}
                          id="email"
                          placeholder="Email"
                        />
                        {errors.email && (
                          <div className="error">{errors.email}</div>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input
                          type="password"
                          onChange={passwordHandler}
                          value={password}
                          id="password"
                          placeholder="Password"
                        />
                        {errors.password && (
                          <div className="error">{errors.password}</div>
                        )}
                      </td>
                      <td>
                        <input
                          onChange={confirmPassHandler}
                          type="password"
                          value={confirmPass}
                          id="confirmPass"
                          placeholder="Confirm Password"
                        />
                        {errors.confirmPass && (
                          <div className="error">{errors.confirmPass}</div>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input
                          type="text"
                          onChange={locationHandler}
                          value={location}
                          id="location"
                          placeholder="Location"
                        />
                        {errors.location && (
                          <div className="error">{errors.location}</div>
                        )}
                      </td>
                      <td>
                        <input
                          onChange={contactNumberHandler}
                          type="text"
                          id="contactNumber"
                          value={contactNumber}
                          placeholder="Contact No."
                        />
                        {errors.contactNumber && (
                          <div className="error">{errors.contactNumber}</div>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              ) : (
                <table>
                  <tbody>
                    {!isOtpVerified && (
                      <>
                        <tr>
                          <td>
                            <input
                              type="text"
                              onChange={otpHandler}
                              value={verifyOtp}
                              id="verifyOtp"
                              placeholder="Enter Email OTP"
                            />
                            <td>
                              {/* <button
                                className="otpBtn"
                                onClick={verifyOtpfunction}
                              >
                                Verify OTP
                              </button> */}
                              <button
                                className="otpBtn"
                                onClick={handleResendOtp}
                                disabled={resendButtonDisabled}
                              >
                                Resend OTP
                              </button>
                            </td>
                            {errors.verifyOtp && (
                              <div className="error">{errors.verifyOtp}</div>
                            )}
                          </td>
                        </tr>
                      </>
                    )}
                    {isOtpVerified && (
                      <tr>
                        <td>
                          <div className="success">
                            Your Email is Verified Successfully
                          </div>
                        </td>
                      </tr>
                    )}
                    <tr>
                      <td>
                        <input
                          type="text"
                          onChange={linkedinHandler}
                          value={linkedinUrl}
                          id="linkedinUrl"
                          placeholder="LinkedIn URL"
                        />
                        {errors.linkedinUrl && (
                          <div className="error">{errors.linkedinUrl}</div>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input
                          type="text"
                          onChange={twitterHandler}
                          id="twitterUrl"
                          value={twitterUrl}
                          placeholder="Twitter URL"
                        />
                        {errors.twitterUrl && (
                          <div className="error">{errors.twitterUrl}</div>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              )}

              {step === 2 ? (
                <button className="buttons" onClick={handleSignup}>
                  Submit
                </button>
              ) : (
                <button className="buttons" onClick={handleNext}>
                  Next
                </button>
              )}
              <u>
                <span style={{ cursor: "pointer" }} onClick={handleBack}>
                  Back
                </span>
              </u>
              <br />
            </form>
          </div>
          <div className="toggle-container-expert">
            <h1 className="expert-h1">
              Be THE<br></br>EXPERT
            </h1>
            <img
              src={expertImage}
              style={{
                width: "100%",
                objectFit: "cover",
                objectPosition: "center",
                opacity: 0.4,
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ExpertSignup;
