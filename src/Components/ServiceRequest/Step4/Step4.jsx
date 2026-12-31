import React from "react";
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  styled,
} from "@mui/material";

const Step4Wrapper = styled(Box)`
  width: 100%;
  max-width: 650px;
  margin: 0 auto;
  padding: 25px;
  background: #fff;
  border-radius: 18px;
  border: 1px solid #e1e9ec;

  .step-title {
    font-size: 24px;
    font-weight: 700;
    color: #061418;
    margin-bottom: 10px;
  }

  .step-description {
    color: #788896;
    margin-bottom: 25px;
  }

  .field {
    margin-bottom: 20px;
  }
`;

const Step4 = ({
  measurement = "",
  accuracy = "",
  onChange,
}) => {
  const handleChange = (field, value) => {
    onChange({
      [field]: value,
    });
  };

  return (
    <Step4Wrapper>
      <Typography className="step-title">
        Measurement Details
      </Typography>

      <Typography className="step-description">
        Select your preferred measurement unit and accuracy.
      </Typography>

      <FormControl fullWidth className="field">
        <InputLabel>Measurement Unit</InputLabel>

        <Select
          value={measurement}
          label="Measurement Unit"
          onChange={(e) =>
            handleChange("measurement", e.target.value)
          }
        >
          <MenuItem value="Square Feet">
            Square Feet
          </MenuItem>

          <MenuItem value="Square Meter">
            Square Meter
          </MenuItem>

          <MenuItem value="Meters">
            Meters
          </MenuItem>

          <MenuItem value="Centimeters">
            Centimeters
          </MenuItem>
        </Select>
      </FormControl>

      <FormControl fullWidth>
        <InputLabel>Measurement Accuracy</InputLabel>

        <Select
          value={accuracy}
          label="Measurement Accuracy"
          onChange={(e) =>
            handleChange("accuracy", e.target.value)
          }
        >
          <MenuItem value="Exact">
            Exact Measurement
          </MenuItem>

          <MenuItem value="Approximate">
            Approximate Measurement
          </MenuItem>

          <MenuItem value="Not Sure">
            Not Sure
          </MenuItem>
        </Select>
      </FormControl>
    </Step4Wrapper>
  );
};

export default Step4;