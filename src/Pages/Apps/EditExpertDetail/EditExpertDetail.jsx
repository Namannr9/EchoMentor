import {
  Box,
  Button,
  Checkbox,
  FormControl,
  Grid,
  ListItemText,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import Joi from "joi";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { UpdateExpertDetail } from "../../../stores/slices/expertsSlice";
import { CustomInput, CustomTypography } from "./EditExpertDetail.styles";
import toast, { Toaster } from "react-hot-toast";

const categories = [
  "Artificial Intelligence",
  "Frontend Developer",
  "Backend Development",
  "Blockchain",
];
const language = ["English", "Hindi"];
const schema = Joi.object({
  name: Joi.string().required(),
  experience: Joi.number().optional(),
  gender: Joi.string().valid("M", "F").optional(),
  bankName: Joi.string().optional(),
  ifscCode: Joi.string().optional(),
  bankAccountNumber: Joi.string().optional(),
  location: Joi.string().required(),
  password: Joi.string().min(6),
  confirmPassword: Joi.string().valid(Joi.ref("password")),
  category: Joi.array().items(Joi.string()).required(),
  language: Joi.array().items(Joi.string()).required(),
  about: Joi.string().optional(),
  profilePhoto: Joi.any().optional(),
});

const EditExpertDetail = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const expert = location.state?.expert;
  const navigate = useNavigate();
  const [formValues, setFormValues] = useState({
    name: expert.name,
    about: expert.about,
    experience: expert.experience,
    location: expert.location,
    password: "",
    confirmPassword: "",
    gender: expert.gender,
    bankName: expert.bankName,
    bankAccountNumber: expert.bankAccountNumber,
    ifscCode: expert.ifscCode,
    category: expert.category,
    language: expert.language,
    profilePhoto: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormValues({ ...formValues, profilePhoto: e.target.files[0] });
  };

  const handleCategoryChange = (event) => {
    const { value } = event.target;
    setFormValues((prevFormValues) => ({
      ...prevFormValues,
      category: value,
    }));
  };

  const handleLanguageChange = (event) => {
    const { value } = event.target;
    setFormValues((prevFormValues) => ({
      ...prevFormValues,
      language: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = schema.validate(formValues, { abortEarly: false });
    if (error) {
      error.details.forEach((err) => {
        if (err.path.includes("password") && err.type === "string.empty") {
          return;
        }
        toast.error(err.message);
      });
    }

    const formData = new FormData();
    Object.keys(formValues).forEach((key) => {
      if (key !== "confirmPassword") {
        if (formValues[key] != null && key === "profilePhoto") {
          formData.append("image", formValues[key]);
        } else if (key === "language" || key === "category") {
          formData.append(key, JSON.stringify(formValues[key]));
        } else if (formValues[key] != null && formValues[key] !== "") {
          formData.append(key, formValues[key]);
        }
      }
    });

    try {
      const result = await dispatch(UpdateExpertDetail({ formData }));
      if (result.meta.requestStatus === "fulfilled") {
        toast.success(result.payload.data.result);
        navigate("/dashboard");
        window.location.reload();
      } else {
        toast.error("Failed to update expert details");
      }
    } catch (error) {
      toast.error("An error occurred while updating expert details");
    }
  };

  return (
    <Box
      sx={{ maxWidth: 800, margin: "auto", padding: 3, borderRadius: "50px" }}
    >
      <Toaster position="top-right" />
      <Typography
        variant="h4"
        component="h1"
        sx={{ mb: 2 }}
        align="center"
        fontWeight={"700"}
      >
        Edit Details
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <CustomTypography variant="h6" component="h2">
              Name
            </CustomTypography>
            <CustomInput
              fullWidth
              name="name"
              value={formValues.name}
              onChange={handleChange}
              required
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomTypography variant="h6" component="h2">
              Experience
            </CustomTypography>
            <CustomInput
              fullWidth
              name="experience"
              type="number"
              value={formValues.experience}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomTypography variant="h6" component="h2">
              Password
            </CustomTypography>
            <CustomInput
              fullWidth
              name="password"
              type="password"
              value={formValues.password}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomTypography variant="h6" component="h2">
              Confirm Password
            </CustomTypography>
            <CustomInput
              fullWidth
              name="confirmPassword"
              type="password"
              value={formValues.confirmPassword}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomTypography variant="h6" component="h2">
              Gender
            </CustomTypography>
            <FormControl fullWidth variant="outlined">
              <Select
                name="gender"
                value={formValues.gender}
                onChange={handleChange}
                displayEmpty
                style={{ color: "black", fontWeight: "500", fontSize: "18px" }}
              >
                <MenuItem style={{ color: "black" }} value="">
                  Select
                </MenuItem>
                <MenuItem style={{ color: "black" }} value="M">
                  Male
                </MenuItem>
                <MenuItem style={{ color: "black" }} value="F">
                  Female
                </MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomTypography variant="h6" component="h2">
              Category
            </CustomTypography>
            <FormControl fullWidth variant="outlined">
              <Select
                multiple
                name="category"
                value={formValues.category}
                onChange={handleCategoryChange}
                displayEmpty
                renderValue={(selected) => selected.join(", ")}
                style={{ color: "black", fontWeight: "500", fontSize: "18px" }}
              >
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    <Checkbox
                      checked={formValues.category.indexOf(category) > -1}
                    />
                    <ListItemText
                      primary={category}
                      style={{
                        color: "black",
                        fontWeight: "500",
                        fontSize: "18px",
                      }}
                    />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomTypography variant="h6" component="h2">
              Bank Name
            </CustomTypography>
            <CustomInput
              fullWidth
              name="bankName"
              value={formValues.bankName}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomTypography variant="h6" component="h2">
              Bank Account Number
            </CustomTypography>
            <CustomInput
              fullWidth
              name="bankAccountNumber"
              value={formValues.bankAccountNumber}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomTypography variant="h6" component="h2">
              IFSC Code
            </CustomTypography>
            <CustomInput
              fullWidth
              name="ifscCode"
              value={formValues.ifscCode}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <CustomTypography variant="h6" component="h2">
              Language
            </CustomTypography>
            <FormControl fullWidth variant="outlined">
              <Select
                multiple
                name="language"
                value={formValues.language}
                onChange={handleLanguageChange}
                displayEmpty
                renderValue={(selected) => selected.join(", ")}
                style={{ color: "black", fontWeight: "500", fontSize: "18px" }}
              >
                {language.map((lang) => (
                  <MenuItem key={lang} value={lang}>
                    <Checkbox
                      checked={formValues.language.indexOf(lang) > -1}
                    />
                    <ListItemText primary={lang} style={{ color: "black" }} />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <CustomTypography variant="h6" component="h2">
              About
            </CustomTypography>
            <CustomInput
              fullWidth
              multiline
              rows={4}
              name="about"
              value={formValues.about}
              onChange={handleChange}
              variant="outlined"
              InputProps={{ style: { whiteSpace: "pre-wrap" } }} // Preserve line breaks
            />
          </Grid>
          <Grid item xs={12}>
            <CustomTypography variant="h6" component="h2">
              Profile Photo
            </CustomTypography>
            {/* <Button
              variant="contained"
              component="label"
              // fullWidth
              sx={{ mt: 2, backgroundColor: "#EB008B" }}
            >
              Upload Profile Photo */}
              {/* <input type="file" hidden onChange={handleFileChange} /> */}
              <CustomInput
              fullWidth
              name="profilePhoto"
              type="file"
              onChange={handleFileChange}
              variant="outlined"
              inputProps={{ accept: "image/*" }}
            />
            {/* </Button> */}
          </Grid>
          <Grid item xs={12} sx={{ textAlign: "center" }}>
            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#EB008B",
              }}
            >
              Save
            </Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default EditExpertDetail;
