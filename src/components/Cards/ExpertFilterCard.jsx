import React, { useState } from "react";
import {
  Checkbox,
  FormControlLabel,
  Button,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import pink from "@mui/material/colors/pink";

const theme = createTheme({
  palette: {
    primary: pink,
  },
});

const categories = [
  {
    name: "Information Technology",
    subcategories: [
      "Artificial Intelligence",
      "Frontend Developer",
      "Backend Development",
      "Blockchain",
    ],
  },
  {
    name: "Science",
    subcategories: [],
  },
  {
    name: "Business",
    subcategories: ["Stocks", "Mutual Funds", "Finance"],
  },
  {
    name: "Politics",
    subcategories: [],
  },
  {
    name: "Astrology",
    subcategories: ["Vedic", "Numerlogy", "Face Reading", "Tarot"],
  },
];

const ExpertFilterCard = ({ handleClose, setSelectedCategories }) => {
  const [localSelectedCategories, setLocalSelectedCategories] = useState([]);

  const handleCategoryChange = (category) => {
    setLocalSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleDone = () => {
    setSelectedCategories(localSelectedCategories);
    handleClose();
  };

  return (
    <ThemeProvider theme={theme}>
      <div
        style={{
          padding: "16px",
          maxWidth: "15.75rem",
          minHeight: "47.75rem",
          backgroundColor: "#FFF8FC",
          borderRadius: "20px",
        }}
      >
        <Typography
          variant="h6"
          gutterBottom
          sx={{
            fontFamily: "Darker Grotesque",
            fontSize: "24px",
            fontWeight: "600",
            lineHeight: "32.54px",
            textAlign: "left",
          }}
        >
          Categories
        </Typography>
        {categories.map((category) => (
          <Accordion
            key={category.name}
            sx={{
              marginBottom: "10px",
              border: "none",
              boxShadow: "none",
              "&.Mui-expanded": {
                // Styles when accordion is expanded
                backgroundColor: "#FFF8FC",
              },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls={`${category.name}-content`}
              id={`${category.name}-header`}
              sx={{
                backgroundColor: "#FFF8FC",
                border: "none",
                "& .MuiIconButton-root": {
                  marginRight: "10px",
                },
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    checked={localSelectedCategories.includes(category.name)}
                    onChange={() => handleCategoryChange(category.name)}
                  />
                }
                label={
                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: "Darker Grotesque",
                      fontSize: "19px",
                      fontWeight: "600",
                      lineHeight: "18.98px",
                      textAlign: "left",
                    }}
                  >
                    {category.name}
                  </Typography>
                }
                sx={{
                  fontWeight: "bold",
                }}
              />
            </AccordionSummary>
            <AccordionDetails
              sx={{
                backgroundColor: "#FFF8FC",
                padding: "10px",
              }}
            >
              {category.subcategories.map((subcategory) => (
                <FormControlLabel
                  key={subcategory}
                  control={
                    <Checkbox
                      checked={localSelectedCategories.includes(subcategory)}
                      onChange={() => handleCategoryChange(subcategory)}
                    />
                  }
                  label={
                    <Typography
                      variant="body1"
                      sx={{
                        fontFamily: "Darker Grotesque",
                        fontSize: "17px",
                        fontWeight: "500",
                        lineHeight: "18.98px",
                        textAlign: "left",
                        color: "#626262",
                      }}
                    >
                      {subcategory}
                    </Typography>
                  }
                  style={{ marginLeft: "10px" }}
                  sx={{
                    marginLeft: "20px",
                  }}
                />
              ))}
            </AccordionDetails>
          </Accordion>
        ))}
        <Button
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: "#EB008B",
            marginTop: "30px",
            borderRadius: "10px",
          }}
          onClick={handleDone}
        >
          Done
        </Button>
      </div>
    </ThemeProvider>
  );
};

export default ExpertFilterCard;

