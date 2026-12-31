import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  Typography,
} from "@mui/material";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { HomeWrapper } from "../../HomeWrapper/HomeWrapper";

import firstCard from "../../assets/1st card.png";
import secondCard from "../../assets/2nd card.png";
import thirdCard from "../../assets/3rd card.png";

const FALLBACK_IMAGES = [firstCard, secondCard, thirdCard];

const FALLBACK_DATA = [
  {
    id: 1,
    image: firstCard,
    date: "26 Sep, 2024",
    title: "Lorem Ipsum is simply dummy text of the",
    description:
      "It is a long established fact that a reader will be distracted by the",
  },
  {
    id: 2,
    image: secondCard,
    date: "26 Sep, 2024",
    title: "Lorem Ipsum is simply dummy text of the",
    description:
      "It is a long established fact that a reader will be distracted by the",
  },
  {
    id: 3,
    image: thirdCard,
    date: "26 Sep, 2024",
    title: "Lorem Ipsum is simply dummy text of the",
    description:
      "It is a long established fact that a reader will be distracted by the",
  },
];

function formatNewsDate(item) {
  const rawDate = item?.publishedAt || item?.date;
  if (!rawDate) return "";

  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return String(rawDate);

  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function NewsSlider({ news }) {
  const navigate = useNavigate();
  const [expandedIds, setExpandedIds] = useState({});

  const items =
    Array.isArray(news) && news.length > 0 ? news : FALLBACK_DATA;
  const enableLoop = items.length > 3;

  const toggleExpand = (key) => {
    setExpandedIds((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <HomeWrapper>
      <Container fixed>
        <Swiper
          modules={[Autoplay, Navigation]}
          slidesPerView={3}
          spaceBetween={24}
          loop={enableLoop}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            600: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
          }}
        >
          {items.map((item, idx) => {
            const itemKey = item?._id || item?.id || idx;
            const isExpanded = Boolean(expandedIds[itemKey]);
            const fallbackSrc = FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];
            const imageSrc = item?.image || fallbackSrc;
            const descriptionText = item?.description || "";

            return (
              <SwiperSlide key={itemKey} style={{ height: "auto" }}>
                <Card
                  className="card"
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: 4,
                  }}
                >
                  <CardMedia
                    component="img"
                    image={imageSrc}
                    alt={item?.title || "News"}
                    sx={{
                      height: 210,
                      objectFit: "cover",
                    }}
                    onError={(e) => {
                      if (e.currentTarget.src !== fallbackSrc) {
                        e.currentTarget.src = fallbackSrc;
                      }
                    }}
                  />

                  <CardContent
                    className="card-content"
                    sx={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Typography
                      variant="body2"
                      align="center"
                      color="success.main"
                      fontWeight={600}
                      gutterBottom
                      className="date"
                    >
                      {formatNewsDate(item)}
                    </Typography>

                    <Typography
                      variant="h6"
                      fontWeight={700}
                      gutterBottom
                      sx={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        minHeight: "3.2em",
                      }}
                    >
                      {item?.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      className="description"
                      sx={
                        isExpanded
                          ? undefined
                          : {
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }
                      }
                    >
                      {descriptionText}
                    </Typography>

                    <Box
                      sx={{
                        mt: "auto",
                        pt: 1.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1,
                      }}
                    >
                      <Button
                        size="small"
                        onClick={() => toggleExpand(itemKey)}
                        sx={{
                          p: 0,
                          minWidth: "auto",
                          textTransform: "none",
                          fontWeight: 600,
                          color: "#111111",
                          "&:hover": {
                            backgroundColor: "transparent",
                            textDecoration: "underline",
                          },
                        }}
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </Button>

                      <Button
                        size="small"
                        onClick={() =>
                          navigate("/details", { state: { news: item } })
                        }
                        sx={{
                          p: 0,
                          minWidth: "auto",
                          textTransform: "none",
                          fontWeight: 600,
                          color: "#111111",
                          "&:hover": {
                            backgroundColor: "transparent",
                            textDecoration: "underline",
                          },
                        }}
                      >
                        Details
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </Container>
    </HomeWrapper>
  );
}