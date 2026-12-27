import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  Avatar,
  TextField,
  IconButton,
  InputAdornment,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import styled from "@emotion/styled";
import { useNavigate } from "react-router-dom";

// Material UI Icons
import PersonIcon from "@mui/icons-material/Person";
import FolderIcon from "@mui/icons-material/Folder";
import NotificationsIcon from "@mui/icons-material/Notifications";
import LogoutIcon from "@mui/icons-material/Logout";
import SearchIcon from "@mui/icons-material/Search";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ImageIcon from "@mui/icons-material/Image";
import SendIcon from "@mui/icons-material/Send";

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

  /* Chat System Split Box */
  .chatBoxContainer {
    display: grid;
    grid-template-columns: 270px 1fr;
    gap: 0;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    overflow: hidden;
    min-height: 440px;
    background-color: #ffffff;

    @media (max-width: 820px) {
      grid-template-columns: 1fr;
    }
  }

  /* Left Chat Users List */
  .chatUsersCol {
    border-right: 1px solid #e2e8f0;
    display: flex;
    flex-direction: column;

    .searchWrapper {
      padding: 12px 14px;
      border-bottom: 1px solid #f1f5f9;

      .MuiOutlinedInput-root {
        border-radius: 10px;
        font-size: 13px;
        background-color: #f8fafc;

        & fieldset {
          border-color: #e2e8f0;
        }
      }
    }

    .usersList {
      flex: 1;
      max-height: 380px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
    }

    .userCard {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      cursor: pointer;
      border-bottom: 1px solid #f8fafc;
      transition: all 0.2s ease;

      &:hover {
        background-color: #f8fafc;
      }

      &.selected {
        background-color: #f1fdf5;
      }

      .avatarBox {
        position: relative;

        .onlineDot {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 8px;
          height: 8px;
          background-color: #00cd64;
          border: 2px solid #ffffff;
          border-radius: 50%;
        }
      }

      .userInfo {
        flex: 1;
        overflow: hidden;

        .nameRow {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .userName {
            font-family: "Inter", sans-serif;
            font-weight: 700;
            font-size: 13px;
            color: #0f172a;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }

          .timeStamp {
            font-family: "Inter", sans-serif;
            font-size: 11px;
            color: #94a3b8;
          }
        }

        .snippet {
          font-family: "Inter", sans-serif;
          font-size: 12px;
          color: #64748b;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }
  }

  /* Right Active Chat Window */
  .chatWindowCol {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 16px 20px;
    background-color: #ffffff;

    .chatHeader {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 12px;
      border-bottom: 1px solid #f1f5f9;

      .headerUser {
        display: flex;
        align-items: center;
        gap: 12px;

        .name {
          font-family: "Inter", sans-serif;
          font-weight: 700;
          font-size: 14px;
          color: #0f172a;
        }

        .status {
          font-family: "Inter", sans-serif;
          font-size: 12px;
          color: #94a3b8;
        }
      }
    }

    .chatBody {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 16px 0;
      overflow-y: auto;
    }

    .proposalRow {
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }

    /* Submitted Price Proposal Card */
    .submittedPriceCard {
      flex: 1;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 14px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      background-color: #ffffff;

      .metaGroup {
        display: flex;
        gap: 24px;
        flex-wrap: wrap;

        .label {
          font-family: "Inter", sans-serif;
          font-size: 11px;
          color: #94a3b8;
          margin-bottom: 2px;
        }

        .value {
          font-family: "Inter", sans-serif;
          font-weight: 700;
          font-size: 13px;
          color: #0f172a;
        }
      }

      .actionGroup {
        display: flex;
        align-items: center;
        gap: 8px;

        .acceptBtn {
          background-color: #00cd64;
          color: #ffffff;
          border-radius: 16px;
          text-transform: none;
          font-family: "Inter", sans-serif;
          font-weight: 600;
          font-size: 12px;
          padding: 4px 14px;
          min-width: unset;
          box-shadow: none;

          &:hover {
            background-color: #00b957;
            box-shadow: none;
          }
        }

        .rejectBtn {
          border: 1px solid #ef4444;
          color: #ef4444;
          border-radius: 16px;
          text-transform: none;
          font-family: "Inter", sans-serif;
          font-weight: 600;
          font-size: 12px;
          padding: 4px 14px;
          min-width: unset;

          &:hover {
            background-color: #fef2f2;
          }
        }

        .statusPill {
          font-family: "Inter", sans-serif;
          font-size: 11px;
          font-weight: 600;
          height: 24px;

          &.accepted {
            background-color: #ecfdf5;
            color: #00cd64;
          }

          &.rejected {
            background-color: #fef2f2;
            color: #ef4444;
          }
        }
      }
    }

    .timeSeparator {
      font-family: "Inter", sans-serif;
      font-size: 11px;
      color: #94a3b8;
      text-align: left;
      margin-top: -2px;
    }

    /* Messages Thread */
    .messagesList {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 6px;

      .chatBubble {
        background-color: #00cd64;
        color: #ffffff;
        padding: 8px 14px;
        border-radius: 14px 14px 0 14px;
        font-family: "Inter", sans-serif;
        font-size: 13px;
        align-self: flex-end;
        max-width: 75%;
      }
    }

    .bottomControls {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .counterBidRow {
      display: flex;
      justify-content: center;

      .counterBidBtn {
        border: 1px solid #cbd5e1;
        color: #334155;
        background-color: #ffffff;
        border-radius: 20px;
        text-transform: none;
        font-family: "Inter", sans-serif;
        font-weight: 600;
        font-size: 12.5px;
        padding: 5px 22px;

        &:hover {
          background-color: #f8fafc;
          border-color: #00cd64;
          color: #00cd64;
        }
      }
    }

    /* Bottom Input Bar */
    .chatInputBar {
      display: flex;
      align-items: center;
      gap: 10px;
      background-color: #f8fafc;
      border-radius: 24px;
      padding: 4px 6px 4px 16px;
      border: 1px solid #e2e8f0;

      .inputField {
        flex: 1;
        font-family: "Inter", sans-serif;
        font-size: 13px;

        & .MuiInputBase-input {
          padding: 6px 0;
          font-size: 13px;
        }

        & fieldset {
          border: none;
        }
      }

      .sendIconButton {
        background-color: #00cd64;
        color: #ffffff;
        width: 36px;
        height: 36px;

        &:hover {
          background-color: #00b957;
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

const initialChatUsers = [
  { id: 1, name: "Craig Bergson", avatar: "https://i.pravatar.cc/100?img=11", snippet: "Lorem Ipsum is simply dummy text", time: "12:00 pm", isOnline: true, submittedPrice: "$ 2,230 USD", date: "May 21, 2024", proposalStatus: "pending" },
  { id: 2, name: "Aspen Carder", avatar: "https://i.pravatar.cc/100?img=5", snippet: "Lorem Ipsum is simply dummy text", time: "12:00 pm", isOnline: false, submittedPrice: "$ 2,230 USD", date: "May 21, 2024", proposalStatus: "pending" },
  { id: 3, name: "James George", avatar: "https://i.pravatar.cc/100?img=13", snippet: "Lorem Ipsum is simply dummy text", time: "12:00 pm", isOnline: false, submittedPrice: "$ 2,400 USD", date: "May 21, 2024", proposalStatus: "pending" },
  { id: 4, name: "James Lubin", avatar: "https://i.pravatar.cc/100?img=8", snippet: "Lorem Ipsum is simply dummy text", time: "12:00 pm", isOnline: false, submittedPrice: "$ 2,150 USD", date: "May 20, 2024", proposalStatus: "pending" },
  { id: 5, name: "Aspen Herwitz", avatar: "https://i.pravatar.cc/100?img=9", snippet: "Lorem Ipsum is simply dummy text", time: "12:00 pm", isOnline: false, submittedPrice: "$ 2,500 USD", date: "May 20, 2024", proposalStatus: "pending" },
  { id: 6, name: "Corey Stanton", avatar: "https://i.pravatar.cc/100?img=14", snippet: "Lorem Ipsum is simply dummy text", time: "12:00 pm", isOnline: false, submittedPrice: "$ 2,300 USD", date: "May 19, 2024", proposalStatus: "pending" },
  { id: 7, name: "Marilyn Rhiel", avatar: "https://i.pravatar.cc/100?img=24", snippet: "Lorem Ipsum is simply dummy text", time: "12:00 pm", isOnline: false, submittedPrice: "$ 2,600 USD", date: "May 19, 2024", proposalStatus: "pending" },
  { id: 8, name: "Kadin Schleifer", avatar: "https://i.pravatar.cc/100?img=33", snippet: "Lorem Ipsum is simply dummy text", time: "12:00 pm", isOnline: false, submittedPrice: "$ 2,100 USD", date: "May 18, 2024", proposalStatus: "pending" },
  { id: 9, name: "Nolan Baptista", avatar: "https://i.pravatar.cc/100?img=60", snippet: "Lorem Ipsum is simply dummy text", time: "12:00 pm", isOnline: false, submittedPrice: "$ 2,450 USD", date: "May 18, 2024", proposalStatus: "pending" },
];

const MyJobProjectMessage = () => {
  const navigate = useNavigate();

  const [activeSubTab, setActiveSubTab] = useState(1); // 1 = Message
  const [users, setUsers] = useState(initialChatUsers);
  const [selectedUserId, setSelectedUserId] = useState(2); // Aspen Carder
  const [searchQuery, setSearchQuery] = useState("");
  const [messageText, setMessageText] = useState("");
  const [messagesByUser, setMessagesByUser] = useState({});
  const [counterModalOpen, setCounterModalOpen] = useState(false);
  const [counterBidValue, setCounterBidValue] = useState("");

  const activeUser = users.find((u) => u.id === selectedUserId) || users[1];
  const currentMessages = messagesByUser[activeUser.id] || [];

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleProposalAction = (status) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === activeUser.id ? { ...u, proposalStatus: status } : u
      )
    );
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    setMessagesByUser((prev) => ({
      ...prev,
      [activeUser.id]: [...(prev[activeUser.id] || []), messageText.trim()],
    }));
    setMessageText("");
  };

  const handleSendCounterBid = () => {
    if (!counterBidValue.trim()) return;
    const bidMsg = `Counter Bid: $ ${counterBidValue.trim()} USD`;
    setMessagesByUser((prev) => ({
      ...prev,
      [activeUser.id]: [...(prev[activeUser.id] || []), bidMsg],
    }));
    setCounterBidValue("");
    setCounterModalOpen(false);
  };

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
            <Box className="topHeaderRow">
              <Typography className="pageTitle">My Job/Project</Typography>
              <Button className="addProjectBtn" variant="contained">
                Add Project
              </Button>
            </Box>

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

            {activeSubTab === 1 && (
              <Box className="chatBoxContainer">
                {/* Left Column: Users List */}
                <Box className="chatUsersCol">
                  <Box className="searchWrapper">
                    <TextField
                      placeholder="Search Chat"
                      fullWidth
                      size="small"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <SearchIcon
                                fontSize="small"
                                sx={{ color: "#94a3b8" }}
                              />
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  </Box>

                  <Box className="usersList">
                    {filteredUsers.map((user) => (
                      <Box
                        key={user.id}
                        className={`userCard ${
                          selectedUserId === user.id ? "selected" : ""
                        }`}
                        onClick={() => setSelectedUserId(user.id)}
                      >
                        <Box className="avatarBox">
                          <Avatar
                            src={user.avatar}
                            sx={{ width: 36, height: 36 }}
                          />
                          {user.isOnline && <Box className="onlineDot" />}
                        </Box>
                        <Box className="userInfo">
                          <Box className="nameRow">
                            <Typography className="userName">
                              {user.name}
                            </Typography>
                            <Typography className="timeStamp">
                              {user.time}
                            </Typography>
                          </Box>
                          <Typography className="snippet">
                            {user.snippet}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Box>

                {/* Right Column: Active Chat Window */}
                <Box className="chatWindowCol">
                  <Box>
                    <Box className="chatHeader">
                      <Box className="headerUser">
                        <Avatar
                          src={activeUser.avatar}
                          sx={{ width: 36, height: 36 }}
                        />
                        <Box>
                          <Typography className="name">
                            {activeUser.name}
                          </Typography>
                          <Typography className="status">
                            {activeUser.isOnline ? "Online" : "Offline"}
                          </Typography>
                        </Box>
                      </Box>
                      <IconButton size="small">
                        <MoreVertIcon
                          fontSize="small"
                          sx={{ color: "#94a3b8" }}
                        />
                      </IconButton>
                    </Box>

                    <Box className="chatBody">
                      <Box className="proposalRow">
                        <Avatar
                          src={activeUser.avatar}
                          sx={{ width: 24, height: 24, mt: 0.5 }}
                        />
                        <Box className="submittedPriceCard">
                          <Box className="metaGroup">
                            <Box>
                              <Typography className="label">
                                Submitted Price
                              </Typography>
                              <Typography className="value">
                                {activeUser.submittedPrice}
                              </Typography>
                            </Box>
                            <Box>
                              <Typography className="label">Date</Typography>
                              <Typography className="value">
                                {activeUser.date}
                              </Typography>
                            </Box>
                          </Box>

                          <Box className="actionGroup">
                            {activeUser.proposalStatus === "pending" ? (
                              <>
                                <Button
                                  className="acceptBtn"
                                  variant="contained"
                                  size="small"
                                  onClick={() => handleProposalAction("accepted")}
                                >
                                  Accept
                                </Button>
                                <Button
                                  className="rejectBtn"
                                  variant="outlined"
                                  size="small"
                                  onClick={() => handleProposalAction("rejected")}
                                >
                                  Reject
                                </Button>
                              </>
                            ) : (
                              <Chip
                                label={
                                  activeUser.proposalStatus === "accepted"
                                    ? "Accepted"
                                    : "Rejected"
                                }
                                size="small"
                                className={`statusPill ${activeUser.proposalStatus}`}
                              />
                            )}
                          </Box>
                        </Box>
                      </Box>

                      <Typography className="timeSeparator">
                        03:15 pm
                      </Typography>

                      {currentMessages.length > 0 && (
                        <Box className="messagesList">
                          {currentMessages.map((msg, idx) => (
                            <Box key={idx} className="chatBubble">
                              {msg}
                            </Box>
                          ))}
                        </Box>
                      )}
                    </Box>
                  </Box>

                  <Box className="bottomControls">
                    <Box className="counterBidRow">
                      <Button
                        className="counterBidBtn"
                        variant="outlined"
                        onClick={() => setCounterModalOpen(true)}
                      >
                        Counter Bid
                      </Button>
                    </Box>

                    <Box className="chatInputBar">
                      <TextField
                        className="inputField"
                        placeholder="Type your message"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleSendMessage()
                        }
                        variant="standard"
                        InputProps={{ disableUnderline: true }}
                      />
                      <IconButton size="small">
                        <ImageIcon
                          fontSize="small"
                          sx={{ color: "#94a3b8" }}
                        />
                      </IconButton>
                      <IconButton
                        className="sendIconButton"
                        onClick={handleSendMessage}
                      >
                        <SendIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>
                </Box>
              </Box>
            )}

            {activeSubTab === 0 && (
              <Typography className="emptyTabText">
                Switch to your Overview component here.
              </Typography>
            )}
            {activeSubTab === 2 && (
              <Typography className="emptyTabText">
                Switch to your Proposal component here.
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

      {/* Counter Bid Modal */}
      <Dialog
        open={counterModalOpen}
        onClose={() => setCounterModalOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle sx={{ fontSize: 15, fontWeight: 700 }}>
          Send Counter Bid to {activeUser.name}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            type="number"
            label="Amount (USD)"
            value={counterBidValue}
            onChange={(e) => setCounterBidValue(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setCounterModalOpen(false)}
            sx={{ textTransform: "none", color: "#64748b" }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSendCounterBid}
            sx={{
              textTransform: "none",
              bgcolor: "#00cd64",
              "&:hover": { bgcolor: "#00b957" },
            }}
          >
            Send Bid
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardWrapper>
  );
};

export default MyJobProjectMessage;