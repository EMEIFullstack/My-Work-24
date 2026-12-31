
import styled from "@emotion/styled";
import { Box } from "@mui/material";

export const HomeWrapper = styled(Box)`

  position: relative;
  width: 100%;
  min-height: 100%;
  box-sizing: border-box;

  /* ================= COMMON STYLES ================= */

  p {
    font-size: 16px;
    color: #64757A;
    max-width: 40%;
    padding: 14px 0;
    text-align: center;
    margin: 0 auto;
    line-height: 1.6;
  }

  h3 {
    font-style: normal;
    font-weight: 800;
    font-size: 42px;
    line-height: 1.2;
  }

  .span {
    text-decoration: underline;
    text-decoration-style: wavy;
    text-decoration-color: #00CD64;
    color: #00CD64;
  }

  .details-description {
    text-align: left !important;
    max-width: 68%;
  }

  /* ================= ACCORDION ================= */

  section.related-section {
    padding: 89px 0;
  }

  .accordion {
    margin-bottom: 15px !important;
    padding: 24px 32px;
    background: rgba(255, 255, 255, 0.7);
    box-shadow: 0px 60px 78.7px rgba(17, 129, 71, 0.06);
    backdrop-filter: blur(8px);
    border-radius: 30px !important;
    border: 1px solid #1A1C1E;
  }

  .accordion-summary,
  .accordion-details {
    padding: 0;
  }

  h4 {
    font-style: normal !important;
    font-weight: 700 !important;
    font-size: 18px !important;
  }

  p.para {
    margin: 0;
    text-align: left !important;
    max-width: 100%;
  }

  /* ================= IMAGES ================= */

  img {
    max-width: 100%;
  }

  .image {
    position: absolute;
    left: 0;
    top: 0;
    transform: translate(-6%, -14%);
  }

  img.gr {
    position: absolute;
    right: 0;
    top: 0;
    transform: translate(0, 69%);
  }

  img.yellow {
    position: absolute;
    right: 0;
    top: 0;
    transform: translate(0, 100%);
  }

  img.graphic {
    position: absolute;
    right: 0;
    bottom: 0;
    transform: translate(0, 200%);
  }

  img.green {
    position: absolute;
    left: 0;
    top: 0;
    transform: translate(0, 35%);
  }

  img.shape {
    position: absolute;
    left: 0;
    bottom: 0;
    transform: translate(0, 200%);
  }

  img.elipse {
    position: absolute;
    top: 0;
    left: 0;
    transform: translate(16%, -12%);
  }

  /* ================= CARDS ================= */

  .card {
    background: rgba(255, 255, 255, 0.7);
    border: 1px solid #D6E8E8;
    box-shadow: none;
    backdrop-filter: blur(8px);
    border-radius: 30px;
    margin-right: 30px;
    max-width: 100%;
  }

  .card-content {
    padding: 27px 34px;
  }

  .flex {
    display: flex;
  }

  .description {
    max-width: 93%;
    margin: 0;
    text-align: left !important;
    padding: 0;
  }

  /* ================= NEWS COMMON ================= */

  .news, .news-details {
    padding-top: 127px;
  }

  .news {
    text-decoration: underline;
    text-decoration-color: #00CD64;
    text-decoration-style: wavy;
  }

  .news-flex {
    display: flex;
    flex-wrap: wrap;
    gap: 33px;
  }

  .news-card {
    background: rgba(255, 255, 255, 0.7);
    border: 1px solid #D6E8E8;
    box-shadow: none;
    backdrop-filter: blur(8px);
    border-radius: 30px;
    width: calc((100% - 66px) / 3);
    margin: 0;
    box-sizing: border-box;
  }

  /* ================= NEWS PAGE ================= */

  .news-page {
    width: 100%;
    position: relative;
    padding-top: 100px;
    box-sizing: border-box;
  }

  .news-section {
    width: 100%;
    padding: 72px 0;
    box-sizing: border-box;
  }

  .news-page .news-heading {
    text-align: center;
    margin-bottom: 40px;
  }

  .news-page .news-heading h3 {
    margin: 0;
  }

  .news-page .news-heading p {
    max-width: 60%;
  }

  /* ================= NEWS DETAILS PAGE ================= */

  .news-details-page {
    width: 100%;
    position: relative;
    padding-top: 100px;
    box-sizing: border-box;
  }

  .news-details-page .details-description {
    max-width: 100%;
  }

  .news-details-page .details-content {
    width: 100%;
    position: relative;
  }

  .news-details-page .details-image {
    width: 100%;
    height: auto;
    object-fit: cover;
    border-radius: 20px;
  }

  /* ================= DASHBOARD ================= */

  .dashboard-page {
    width: 100%;
    min-height: 100vh;
    position: relative;
    padding: 30px;
    box-sizing: border-box;
  }

  .dashboard-page p {
    max-width: 100%;
    text-align: left;
    margin: 0;
  }

  .dashboard-page .dashboard-heading {
    margin-bottom: 30px;
  }

  .dashboard-page .dashboard-content {
    width: 100%;
  }

  .dashboard-page .dashboard-card {
    background: #FFFFFF;
    border: 1px solid #D6E8E8;
    border-radius: 20px;
    padding: 24px;
    box-shadow: 0px 20px 50px rgba(17, 129, 71, 0.04);
  }

  /* ================= SEARCH ================= */

  .search {
    position: relative;
    text-align: center;
    padding-bottom: 44px;
    width: 100%;
  }

  .input {
    background: #FFFFFF;
    border: 1px solid #D6E8E8;
    box-shadow: 0px 60px 78.7px rgba(17, 129, 71, 0.06);
    backdrop-filter: blur(8px);
    border-radius: 47px;
    width: 100%;
    max-width: 678px;
    height: 83px;
    font-size: 16px;
    padding: 0 155px 0 29px;
    box-sizing: border-box;
    outline: none;
  }

  .input::placeholder {
    color: #C7C7C7;
    white-space: nowrap;
    letter-spacing: .05em;
  }

  .search_btn {
    border: 1px solid black;
    padding: 17px 25px;
    border-radius: 63px;
    color: black;
    position: absolute;
    right: max(calc((100% - 678px) / 2 + 12px), 12px);
    top: 10%;
    text-transform: capitalize;
    font-size: 16px;
    width: 109px;
    height: 54px;
    cursor: pointer;
  }

  /* ================= DATE ================= */

  .parent-box {
    display: inline-flex;
    align-items: baseline;
    gap: 40px;
    padding: 23px 0;
  }

  h5 {
    font-style: normal;
    font-weight: 700;
    font-size: 24px;
    margin: 19px 0;
  }

  .date {
    font-family: 'Inter', sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    color: #00CD64;
  }

  /* ================= BUTTON ================= */

  .button {
    display: flex;
    justify-content: center;
  }

  .btn {
    width: 199px;
    height: 59px;
    background: #00CD64;
    border-radius: 63px;
    border: none;
    cursor: pointer;
    color: #FFF;
    text-transform: capitalize;
    transition: all 0.5s;
  }

  .btn:hover {
    background-color: #1A1C1E;
    color: #FFF;
  }

  /* ================= TABLET ================= */

  @media (max-width: 992px) {

    .news-card {
      width: calc((100% - 33px) / 2);
    }

    p {
      max-width: 70%;
    }

    h3 {
      font-size: 36px;
    }

    .dashboard-page {
      padding: 24px;
    }

  }

  /* ================= MOBILE ================= */

  @media (max-width: 600px) {

    .news-page,
    .news-details-page {
      padding-top: 80px;
    }

    .news-section {
      padding: 50px 0;
    }

    .news-card {
      width: 100%;
    }

    .news-flex {
      gap: 20px;
    }

    h3 {
      font-size: 30px;
    }

    p {
      max-width: 95%;
      font-size: 14px;
    }

    .details-description {
      max-width: 100%;
    }

    .card {
      margin-right: 0;
    }

    .card-content {
      padding: 20px;
    }

    .accordion {
      padding: 20px;
      border-radius: 20px !important;
    }

    .input {
      height: 65px;
      padding-left: 18px;
      padding-right: 115px;
      font-size: 13px;
    }

    .search_btn {
      width: 95px;
      height: 45px;
      padding: 10px;
      font-size: 14px;
      top: 10%;
    }

    .parent-box {
      gap: 15px;
      flex-wrap: wrap;
    }

    h5 {
      font-size: 20px;
    }

    section.related-section {
      padding: 50px 0;
    }

    .dashboard-page {
      padding: 16px;
    }

    .dashboard-page .dashboard-card {
      padding: 16px;
    }

    .news-page .news-heading p {
      max-width: 95%;
    }

  }

`;
