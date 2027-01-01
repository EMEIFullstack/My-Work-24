
import React, { useState } from "react";

import {
  Box,
  Container,
  Typography,
  Pagination,
  IconButton,
  styled,
} from "@mui/material";

import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

import SearchBar from "../SearchBar/SearchBar";

import img1 from "../../assets/work1.png";
import img2 from "../../assets/work2.png";
import img3 from "../../assets/work3.png";
import img4 from "../../assets/work4.png";
import img5 from "../../assets/work5.png";
import img6 from "../../assets/work6.png";

const primaryGreen = "#00c853";
const textDark = "#121212";
const textGray = "#6c757d";
const borderColor = "#eef2f5";

const sectionData = {
  header: {
    title: "Search Result",
    subtitle: "30 Results Found",
  },

  items: Array.from({ length: 30 }, (_, index) => {
    const images = [img1, img2, img3, img4, img5, img6];

    return {
      id: index + 1,
      image: images[index % images.length],
      companyName: `MY WORK ${index + 1}`,
      address: "6391 Elgin St. Celina, Delaware 10299",
    };
  }),
};

const SearchWrapper = styled(Box)`
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
  font-family: "Montserrat", sans-serif;
  overflow-x: clip;

  /* MAP SECTION */
  .map-wrapper {
    position: relative;
    width: 100%;
    height: 573px;
    /* margin-top: 80px; */
    overflow: hidden;
    z-index: 1;
    padding-top: 107px;
  }

  .map-wrapper iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }

  /* SEARCH BAR */
  .search-bar-wrapper {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    z-index: 5;
    margin-top: -45px;
    margin-bottom: 45px;
    padding: 0 20px;
    box-sizing: border-box;
  }

  /* SEARCH HEADER */
  .search-header {
    margin-bottom: 24px;
  }

  .search-title {
    font-weight: 700;
    color: ${textDark};
    margin-bottom: 8px;
  }

  .search-count {
    color: ${textGray};
  }

  /* RESULT CARDS */
  .search-cards-wrapper {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
  }

  .result-card {
    display: flex;
    align-items: center;
    width: 100%;
    box-sizing: border-box;
    padding: 16px;
    border: 1px solid ${borderColor};
    border-radius: 16px;
    background: #ffffff;
    transition: box-shadow 0.3s ease;
  }

  .result-card:hover {
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
  }

  .result-img {
    width: 140px;
    height: 100px;
    border-radius: 12px;
    object-fit: cover;
    flex-shrink: 0;
  }

  .result-text-box {
    margin-left: 20px;
    flex-grow: 1;
    min-width: 0;
  }

  .company-name {
    font-weight: 700;
    font-size: 16px;
    color: ${textDark};
    margin-bottom: 8px;
  }

  .loc-wrap {
    display: flex;
    align-items: center;
    gap: 6px;
    color: ${textGray};
    margin-bottom: 4px;
  }

  .loc-icon {
    font-size: 18px;
  }

  .loc-address {
    color: ${textGray};
    font-size: 13px;
  }

  .arrow-btn {
    background-color: ${primaryGreen};
    color: #ffffff;
    margin-left: 16px;
    flex-shrink: 0;
  }

  .arrow-btn:hover {
    background-color: #00b248;
  }

  /* PAGINATION */
  .pagination-wrap {
    display: flex;
    justify-content: center;
    margin-top: 40px;
    padding-bottom: 20px;
  }

  /* TABLET */
  @media (max-width: 900px) {
    .map-wrapper {
      height: 350px;
      margin-top: 75px;
    }
  }

  /* MOBILE */
  @media (max-width: 600px) {
    .map-wrapper {
      height: 280px;
      margin-top: 70px;
    }

    .search-bar-wrapper {
      margin-top: -30px;
      margin-bottom: 35px;
      padding: 0 12px;
    }

    .result-card {
      padding: 12px;
    }

    .result-img {
      width: 85px;
      height: 85px;
    }

    .result-text-box {
      margin-left: 12px;
    }

    .company-name {
      font-size: 14px;
    }

    .loc-wrap {
      gap: 3px;
    }

    .loc-icon {
      font-size: 16px;
    }

    .loc-address {
      font-size: 11px;
    }

    .arrow-btn {
      margin-left: 5px;
    }
  }
`;

const SearchResults = () => {
  const { header, items } = sectionData;

  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  const startIndex = (page - 1) * itemsPerPage;

  const currentItems = items.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (event, value) => {
    setPage(value);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <SearchWrapper>

      {/* GOOGLE MAP */}
      <Box className="map-wrapper">
        <iframe
          title="Kolkata Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117925.33439927764!2d88.2649507963353!3d22.535406374567295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f882db4908f667%3A0x43e330e68f6c2cbc!2sKolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </Box>

      {/* SEARCH BAR */}
      <Box className="search-bar-wrapper">
        <SearchBar />
      </Box>

      {/* SEARCH RESULT CONTENT */}
      <Container maxWidth="lg">

        {/* HEADER */}
        <Box className="search-header">

          <Typography
            variant="h5"
            className="search-title"
          >
            {header.title}
          </Typography>

          <Typography
            variant="body2"
            className="search-count"
          >
            {header.subtitle}
          </Typography>

        </Box>

        {/* RESULT LIST */}
        <Box className="search-cards-wrapper">

          {currentItems.map((item) => (
            <Box
              key={item.id}
              className="result-card"
            >

              <img
                src={item.image}
                alt={item.companyName}
                className="result-img"
              />

              <Box className="result-text-box">

                <Typography
                  variant="subtitle1"
                  className="company-name"
                >
                  {item.companyName}
                </Typography>

                <Box className="loc-wrap">

                  <LocationOnOutlinedIcon className="loc-icon" />

                  <Typography variant="caption">
                    Project Location
                  </Typography>

                </Box>

                <Typography
                  variant="body2"
                  className="loc-address"
                >
                  {item.address}
                </Typography>

              </Box>

              <IconButton className="arrow-btn">
                <ArrowOutwardIcon />
              </IconButton>

            </Box>
          ))}

        </Box>

        {/* PAGINATION */}
        <Box className="pagination-wrap">

          <Pagination
            count={Math.ceil(items.length / itemsPerPage)}
            page={page}
            onChange={handlePageChange}
            variant="outlined"
            shape="circular"
            color="success"
          />

        </Box>

      </Container>

    </SearchWrapper>
  );
};

export default SearchResults;
