
import React from "react";
import { Box, Container, Typography, Button, styled } from "@mui/material";

// If watermark.png is inside src/assets/

import React from "react";
import { Box, Container, Typography, Button, styled } from "@mui/material";

import watermarkImg from "../../assets/watermark.png";

const bannerGreen = "#4cd88b";
const textDark = "#121212";

const bannerData = {
  titlePart1: "Post Your",
  titleHighlight: "Job",
  description:
    "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  buttonText: "Post Now",
};

const BannerWrapper = styled(Box)`
  padding: 60px 0;
  width: 100%;
  /* margin-top: 40px; */

  .banner-container {
    position: relative;
  margin-top: 40px;
  margin-right: 20px;

  .banner-container {
    position: relative; /* <-- Keeps the image trapped inside! */
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 40px 60px;
    border-radius: 24px;
    background-color: ${bannerGreen};
    min-height: 220px;

    padding: 40px 60px;
    border-radius: 24px;
    background-color: ${bannerGreen};
    

  }

  .watermark-img {
    position: absolute;
    right: 0;
    top: 0;
    height: 100%;
    width: auto;
    max-width: 45%;
    object-fit: contain;
    object-position: right center;
    top: 10;
   
    pointer-events: none;
    z-index: 1;
  }

  .banner-content {
    max-width: 500px;
    position: relative;
    z-index: 2;
  }

  
  .banner-title {
    font-weight: 800;
    font-size: 36px;
    color: ${textDark};
    margin-bottom: 12px;
  }

  .span-white {
    color: #ffffff;
    text-decoration: underline wavy #ffffff;
    text-underline-offset: 8px;
    text-decoration-thickness: 3px;
    text-underline-offset: 8px; 
    text-decoration-thickness: 3px; 
  }

  .banner-desc {
    color: #1e3c2d;
    font-size: 15px;
    line-height: 1.7;
    margin-top: 15px;
  }

  .banner-btn-box {
    position: relative;
    z-index: 2;
    flex-shrink: 0;
  }

  .banner-btn {
    background-color: #ffffff;
    color: ${textDark};
    font-weight: 600;
    font-size: 16px;
    text-transform: none;
    padding: 12px 32px;
    border-radius: 50px;
    white-space: nowrap;
    box-shadow: none;

    &:hover {
      background-color: #f1f1f1;
      box-shadow: none;
    
    &:hover {
      background-color: #f1f1f1;
    }
  }

  @media (max-width: 768px) {
    padding: 35px 0;

    .banner-container {
      flex-direction: column;
      text-align: center;
      padding: 40px 20px;
      gap: 24px;
    }

    .watermark-img {
      max-width: 70%;
      opacity: 0.25;
    }

    .banner-content {
      max-width: 100%;
    }

    .banner-title {
      font-size: 30px;
    }

    .banner-btn-box {
      width: 100%;
    }
  }

  @media (max-width: 480px) {
    .banner-container {
      padding: 35px 18px;
    }

    .banner-title {
      font-size: 26px;
    }

    .banner-desc {
      font-size: 14px;
    }
  }
`;

const PostJobBanner = () => {
  const {
    titlePart1,
    titleHighlight,
    description,
    buttonText,
  } = bannerData;

  return (
    <BannerWrapper>
      <Container fixed>
        <Box className="banner-container">

          <img
            src={watermarkImg}
            alt=""
            aria-hidden="true"
            className="watermark-img"
          />

          <Box className="banner-content">
            <Typography variant="h3" className="banner-title">
              {titlePart1}{" "}
              <span className="span-white">
                {titleHighlight}
              </span>
            </Typography>

  const { titlePart1, titleHighlight, description, buttonText } = bannerData;

  return (
    <BannerWrapper>
      <Container>
        <Box className="banner-container">
          
          {/* Brought your original image tag back! */}
          <img src={watermarkImg} alt="background pattern" className="watermark-img" />
          
          <Box className="banner-content">
            <Typography variant="h3" className="banner-title">
              {titlePart1} <span className="span-white">{titleHighlight}</span>
            </Typography>
            <Typography variant="body1" className="banner-desc">
              {description}
            </Typography>
          </Box>

          <Box className="banner-btn-box">
            <Button className="banner-btn">
              {buttonText}
            </Button>
          </Box>

            <Button className="banner-btn">{buttonText}</Button>
          </Box>
          
        </Box>
      </Container>
    </BannerWrapper>
  );
};

export default PostJobBanner;