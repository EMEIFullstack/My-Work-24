import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  IconButton,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";

// Material UI Icons
import PersonIcon from "@mui/icons-material/Person";
import FolderIcon from "@mui/icons-material/Folder";
import NotificationsIcon from "@mui/icons-material/Notifications";
import LogoutIcon from "@mui/icons-material/Logout";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const DashboardWrapper = styled(Box)`
  width: 100%;
  min-height: calc(100vh - 80px);
  background-color: #f8fafc;
  background-image: radial-gradient(
    circle at 100% 50%,
    rgba(220, 252, 231, 0.4) 0%,
    rgba(248, 250, 252, 0.8) 50%,
    #f8fafc 100%
  );
  display: flex;
  flex-direction: column;
  padding-top: 100px;
  box-sizing: border-box;

  .mainContent {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: 30px 20px;
  }

  .dashboardCard {
    width: 100%;
    max-width: 1080px;
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 20px;
    box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.04);
    display: flex;
    min-height: 680px;
    overflow: hidden;
  }

  /* Sidebar styling */
  .sidebar {
    width: 230px;
    border-right: 1px solid #e2e8f0;
    padding: 28px 16px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .sidebarMenu {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .sidebarBtn {
      justify-content: flex-start;
      border-radius: 30px;
      padding: 10px 20px;
      text-transform: none;
      font-family: "Inter", sans-serif;
      font-weight: 600;
      font-size: 14px;
      gap: 12px;
      color: #64748b;

      &:hover {
        background-color: #f4fbf7;
        color: #00cd64;
      }

      &.active {
        background-color: #00cd64;
        color: #ffffff;

        &:hover {
          background-color: #00b957;
        }
      }

      &.signout {
        background-color: #e8f5e9;
        color: #00cd64;

        &:hover {
          background-color: #c8e6c9;
        }
      }
    }
  }

  /* Main Right Content Section */
  .contentArea {
    flex: 1;
    padding: 32px 36px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .topHeaderRow {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .pageTitle {
      font-family: "Montserrat", sans-serif;
      font-size: 22px;
      font-weight: 800;
      color: #061418;
    }

    .addProjectBtn {
      background-color: #00cd64;
      color: #ffffff;
      border-radius: 30px;
      text-transform: none;
      font-family: "Inter", sans-serif;
      font-weight: 600;
      padding: 8px 24px;
      font-size: 14px;
      box-shadow: none;

      &:hover {
        background-color: #00b957;
        box-shadow: none;
      }
    }
  }

  /* Project Description Card Banner */
  .projectSummaryCard {
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    padding: 20px 24px;
    background-color: #ffffff;

    .projectHeader {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 8px;

      .titleBox {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .projectTitle {
        font-family: "Inter", sans-serif;
        font-weight: 700;
        font-size: 16px;
        color: #0f172a;
        line-height: 1.3;
      }

      .pendingChip {
        background-color: #fff7ed;
        color: #f97316;
        font-family: "Inter", sans-serif;
        font-size: 12px;
        font-weight: 600;
        border-radius: 12px;
        height: 24px;
      }
    }

    .projectDescription {
      font-family: "Inter", sans-serif;
      font-size: 13px;
      line-height: 20px;
      color: #64748b;
    }
  }

  /* Secondary Navigation Tabs */
  .subNavigationTabs {
    border-bottom: 1px solid #e2e8f0;

    .MuiTab-root {
      text-transform: none;
      font-family: "Inter", sans-serif;
      font-weight: 500;
      font-size: 14px;
      color: #64748b;
      min-width: 90px;
      padding: 8px 16px;

      &.Mui-selected {
        color: #00cd64;
        font-weight: 700;
      }
    }

    .MuiTabs-indicator {
      background-color: #00cd64;
      height: 3px;
      border-radius: 3px 3px 0 0;
    }
  }

  /* Overview Accordions Section */
  .overviewSection {
    display: flex;
    flex-direction: column;
    gap: 14px;

    .overviewAccordion {
      border: 1px solid #e2e8f0;
      border-radius: 12px !important;
      box-shadow: none;
      overflow: hidden;

      &::before {
        display: none;
      }

      .accordionHeader {
        padding: 4px 20px;
        font-family: "Inter", sans-serif;
        font-weight: 700;
        font-size: 14px;
        color: #0f172a;
      }

      .accordionBody {
        padding: 8px 20px 20px;
        border-top: 1px solid #f1f5f9;
      }

      .qaList {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding-top: 10px;
      }

      .qaItem {
        .questionText {
          font-family: "Inter", sans-serif;
          font-weight: 600;
          font-size: 13px;
          color: #0f172a;
          margin-bottom: 3px;
        }

        .answerText {
          font-family: "Inter", sans-serif;
          font-size: 13px;
          color: #64748b;
        }
      }
    }
  }

  .emptyTabText {
    font-family: "Inter", sans-serif;
    font-size: 13px;
    color: #64748b;
    padding: 20px 4px;
  }
`;

const questionnaireData = [
  { q: "What work do you need to do here?", a: "Renovate" },
  { q: "How many rooms are in the apartment or house you're moving to?", a: "3" },
  { q: "How big is the home?", a: "3" },
  { q: "How high is the work level?", a: "20 feet" },
  { q: "How many days is the work expected to take?", a: "2" },
  { q: "How many workers do you need?", a: "3" },
  { q: "Is site inspection required?", a: "Yes" },
  { q: "What is the property type?", a: "Apartment" },
  { q: "What type of contract do you prefer?", a: "Fixed Price" },
  { q: "Is a permit required?", a: "No" },
  { q: "Are there any other details you would like to share?", a: "Send portfolio samples" },
];

const MyJobProjectOverview = () => {
  const navigate = useNavigate();
  const [activeSubTab, setActiveSubTab] = useState(0); // 0 = Overview

  const handleSignOut = () => {
    localStorage.removeItem("isLoggedIn");
    window.dispatchEvent(new Event("storage"));
    navigate("/signup");
  };

  return (
    <DashboardWrapper>
      <Box className="mainContent">
        <Box className="dashboardCard">
          {/* Left Sidebar Navigation */}
          <Box className="sidebar">
            <Box className="sidebarMenu">
              <Button
                className="sidebarBtn"
                onClick={() => navigate("/profile")}
                startIcon={<PersonIcon />}
              >
                My Profile
              </Button>
              <Button className="sidebarBtn active" startIcon={<FolderIcon />}>
                My Job/Project
              </Button>
              <Button className="sidebarBtn" startIcon={<NotificationsIcon />}>
                Notifications
              </Button>
            </Box>

            <Button
              className="sidebarBtn signout"
              startIcon={<LogoutIcon />}
              onClick={handleSignOut}
            >
              Sign out
            </Button>
          </Box>

          {/* Right Main Content Area */}
          <Box className="contentArea">
            {/* Top Page Title & Action */}
            <Box className="topHeaderRow">
              <Typography className="pageTitle">My Job/Project</Typography>
              <Button className="addProjectBtn" variant="contained">
                Add Project
              </Button>
            </Box>

            {/* Project Banner Card */}
            <Box className="projectSummaryCard">
              <Box className="projectHeader">
                <Box className="titleBox">
                  <Typography className="projectTitle">
                    Lorem Ipsum is
                    <br />
                    Simply Dummy
                  </Typography>
                  <Chip label="Pending" className="pendingChip" size="small" />
                </Box>
                <IconButton size="small">
                  <MoreVertIcon fontSize="small" sx={{ color: "#94a3b8" }} />
                </IconButton>
              </Box>
              <Typography className="projectDescription">
                Standard dummy text ever since the 1500s when an unknown printer
                took a galley of type and scrambled it to make a type specimen
                book.
              </Typography>
            </Box>

            {/* Navigation Sub-Tabs */}
            <Box className="subNavigationTabs">
              <Tabs
                value={activeSubTab}
                onChange={(e, val) => setActiveSubTab(val)}
              >
                <Tab label="Overview" />
                <Tab label="Message" />
                <Tab label="Proposal" />
                <Tab label="Invite" />
              </Tabs>
            </Box>

            {/* Overview Tab Content */}
            {activeSubTab === 0 && (
              <Box className="overviewSection">
                <Accordion className="overviewAccordion" defaultExpanded>
                  <AccordionSummary
                    className="accordionHeader"
                    expandIcon={<ExpandMoreIcon fontSize="small" />}
                  >
                    Project Description
                  </AccordionSummary>
                  <AccordionDetails className="accordionBody">
                    <Box className="qaList">
                      {questionnaireData.map((item, idx) => (
                        <Box key={idx} className="qaItem">
                          <Typography className="questionText">
                            {item.q}
                          </Typography>
                          <Typography className="answerText">
                            {item.a}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </AccordionDetails>
                </Accordion>

                <Accordion className="overviewAccordion">
                  <AccordionSummary
                    className="accordionHeader"
                    expandIcon={<ExpandMoreIcon fontSize="small" />}
                  >
                    Execution
                  </AccordionSummary>
                  <AccordionDetails className="accordionBody">
                    <Typography className="emptyTabText" sx={{ p: 0 }}>
                      No execution uploaded yet.
                    </Typography>
                  </AccordionDetails>
                </Accordion>

                <Accordion className="overviewAccordion">
                  <AccordionSummary
                    className="accordionHeader"
                    expandIcon={<ExpandMoreIcon fontSize="small" />}
                  >
                    Contract Details
                  </AccordionSummary>
                  <AccordionDetails className="accordionBody">
                    <Typography className="emptyTabText" sx={{ p: 0 }}>
                      Contract details will appear once a proposal is accepted.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Box>
            )}

            {activeSubTab === 1 && (
              <Typography className="emptyTabText">
                Switch to your Message component here.
              </Typography>
            )}
            {activeSubTab === 2 && (
              <Typography className="emptyTabText">
                No proposals received yet.
              </Typography>
            )}
            {activeSubTab === 3 && (
              <Typography className="emptyTabText">
                No invites sent yet.
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </DashboardWrapper>
  );
};

export default MyJobProjectOverview;