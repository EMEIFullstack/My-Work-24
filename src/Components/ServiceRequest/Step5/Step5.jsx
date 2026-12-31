
import React from "react";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  Paper,
} from "@mui/material";
import { styled } from "@mui/material/styles";

const Step5Wrapper = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: "650px",
  margin: "0 auto",

  "& .step-card": {
    padding: "35px",
    borderRadius: "18px",
    border: "1px solid #e5eee8",
    background: "#ffffff",
    boxShadow: "0 8px 30px rgba(0,0,0,0.04)",
  },

  "& .step-title": {
    fontSize: "24px",
    fontWeight: 700,
    color: "#061418",
    marginBottom: "10px",
  },

  "& .step-description": {
    fontSize: "15px",
    color: "#788896",
    marginBottom: "28px",
  },

  "& .quantity-input": {
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
      background: "#f9fcfa",
      fontSize: "17px",

      "&.Mui-focused fieldset": {
        borderColor: "#00c967",
      },
    },
  },

  "& .helper-text": {
    marginTop: "12px",
    color: "#89969a",
    fontSize: "13px",
  },

  [theme.breakpoints.down("sm")]: {
    "& .step-card": {
      padding: "22px 18px",
    },

    "& .step-title": {
      fontSize: "20px",
    },
  },
}));

const Step5 = ({ value = "", onChange }) => {
  const handleQuantityChange = (event) => {
    const inputValue = event.target.value;

    // Allow only positive numbers and decimals
    if (inputValue === "" || /^\d*\.?\d*$/.test(inputValue)) {
      onChange(inputValue);
    }
  };

  return (
    <Step5Wrapper>
      <Paper elevation={0} className="step-card">
        <Typography className="step-title">
          How much area needs cleaning?
        </Typography>

        <Typography className="step-description">
          Please enter the total area you want us to clean.
        </Typography>

        <TextField
          fullWidth
          className="quantity-input"
          label="Enter quantity"
          placeholder="e.g. 120"
          type="text"
          value={value}
          onChange={handleQuantityChange}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                Area
              </InputAdornment>
            ),
          }}
        />

        <Typography className="helper-text">
          Enter the approximate total floor area. You can use decimals if needed.
        </Typography>
      </Paper>
    </Step5Wrapper>
  );
};

export default Step5;