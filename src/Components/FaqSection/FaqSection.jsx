import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Box, Button, Container, Skeleton, Typography } from "@mui/material";

import { fetchFaqs } from "../../Apis/Api";
import QuestionsSec from '../FAQs/QuestionsSec';
import ellipseImg from "../../assets/Ellipse 11.png";
import { HomeWrapper } from "../../HomeWrapper/HomeWrapper";

const DEFAULT_FAQS = [
  {
    title: "Lorem Ipsum is simply dummy text of the printing?",
    para: "Standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries,",
  },
  {
    title: "Lorem Ipsum is simply dummy text of the printing?",
    para: "lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries,",
  },
  {
    title: "Lorem Ipsum is simply dummy text of the printing?",
    para: "lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,",
  },
];

function FaqSection({ items, showSkeleton = false }) {
  const [showAll, setShowAll] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["faqs"],
    queryFn: ({ signal }) => fetchFaqs({ signal }),
    staleTime: 60 * 1000,
    enabled: !Array.isArray(items),
  });

  const faqItems = useMemo(() => {
    if (Array.isArray(items)) return items;

    const rawFaqs = data?.data?.faqs;
    if (!Array.isArray(rawFaqs)) return [];

    return rawFaqs
      .filter((faq) => faq?.isPublished !== false)
      .sort((a, b) => (a?.order ?? 0) - (b?.order ?? 0))
      .map((faq) => ({
        id: faq._id,
        title: faq.question || faq.title || "",
        para: faq.answer || faq.para || "",
      }));
  }, [items, data]);

  const loading = showSkeleton || (!Array.isArray(items) && isLoading);
  const visibleFaqs =
    !Array.isArray(items) && isError
      ? DEFAULT_FAQS
      : showAll
        ? faqItems
        : faqItems.slice(0, 3);

  const hasMore = faqItems.length > 3;

  return (
    <HomeWrapper>
      <Box
        component="section"
        className="faq-section"
        sx={{
          position: "relative",
          py: { xs: 6, md: 9 },
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          src={ellipseImg}
          alt=""
          className="image"
          sx={{
            position: "absolute",
            top: 40,
            left: "50%",
            transform: "translateX(-50%)",
            width: { xs: 300, md: 520 },
            maxWidth: "90vw",
            opacity: 0.75,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <Container fixed sx={{ position: "relative", zIndex: 1 }}>
          <Typography variant="h3" align="center" sx={{ fontWeight: 700 }}>
            Frequently Asked <span className="span">Questions</span>
          </Typography>

          <Typography
            variant="body1"
            align="center"
            mt={2}
            mb={5}
            sx={{ maxWidth: 640, mx: "auto", color: "text.secondary" }}
          >
            It is a long established fact that a reader will be distracted by the
            readable content of a page
          </Typography>

          {loading ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {[1, 2, 3].map((item) => (
                <Skeleton
                  key={item}
                  variant="rounded"
                  height={64}
                  animation="wave"
                  sx={{ borderRadius: 3 }}
                />
              ))}
            </Box>
          ) : visibleFaqs.length === 0 ? (
            <Typography
              variant="body2"
              align="center"
              sx={{ color: "text.secondary", py: 3 }}
            >
              No FAQs available right now.
            </Typography>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {visibleFaqs.map((item, idx) => (
                <QuestionsSec
                  key={item.id || idx}
                  title={item.title}
                  para={item.para}
                />
              ))}
            </Box>
          )}

          <Box
            className="button"
            sx={{ display: "flex", justifyContent: "center", mt: 4 }}
          >
            {loading ? (
              <Skeleton
                variant="rounded"
                width={140}
                height={42}
                animation="wave"
              />
            ) : (
              hasMore && (
                <Button
                  variant="contained"
                  className="btn"
                  onClick={() => setShowAll((prev) => !prev)}
                  sx={{
                    px: 4,
                    py: 1.2,
                    borderRadius: 2,
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                >
                  {showAll ? "Show Less" : "View More"}
                </Button>
              )
            )}
          </Box>
        </Container>
      </Box>
    </HomeWrapper>
  );
}

export default FaqSection;