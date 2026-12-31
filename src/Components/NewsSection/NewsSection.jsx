import { useEffect, useState } from "react";
import { Box, Container, Grid, Skeleton, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getNews } from "../../Apis/Api";
import NewsSlider from "../News/NewsSlider";

function NewsSection({ previewSkeleton = false, minSkeletonMs = 0 }) {
  const [holdSkeleton, setHoldSkeleton] = useState(minSkeletonMs > 0);

  const {
    data: newsList = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["news", "all"],
    queryFn: getNews,
    select: (res) => (Array.isArray(res?.data) ? res.data : []),
    retry: 1,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (!minSkeletonMs) return;
    const timer = setTimeout(() => setHoldSkeleton(false), minSkeletonMs);
    return () => clearTimeout(timer);
  }, [minSkeletonMs]);

  const showSkeleton = previewSkeleton || isLoading || holdSkeleton;

  return (
    <Box
      component="section"
      className="news-section"
      sx={{ py: { xs: 6, md: 9 }, backgroundColor: "#fafafa" }}
    >
      <Container fixed>
        <Typography variant="h3" align="center" className="news" sx={{ fontWeight: 700 }}>
          News
        </Typography>

        <Typography
          variant="body1"
          align="center"
          mt={1.5}
          mb={4}
          sx={{ maxWidth: 640, mx: "auto", color: "text.secondary" }}
        >
          It is a long established fact that a reader will be distracted by the readable content of a page
        </Typography>

        {showSkeleton ? (
          <Grid container spacing={3} mt={1}>
            {[1, 2, 3].map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item}>
                <Box
                  sx={{
                    borderRadius: 4,
                    overflow: "hidden",
                    bgcolor: "#fff",
                    p: 1.5,
                  }}
                >
                  <Skeleton variant="rounded" height={210} animation="wave" />
                  <Box sx={{ pt: 2, px: 1 }}>
                    <Skeleton variant="text" width="45%" height={20} sx={{ mx: "auto" }} animation="wave" />
                    <Skeleton variant="text" width="85%" height={30} sx={{ mt: 1 }} animation="wave" />
                    <Skeleton variant="text" width="95%" height={20} animation="wave" />
                    <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
                      <Skeleton variant="text" width={70} height={24} animation="wave" />
                      <Skeleton variant="text" width={55} height={24} animation="wave" />
                    </Box>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        ) : isError ? (
          <Typography align="center" color="error" mt={2}>
            Could not load news right now.
          </Typography>
        ) : (
          <NewsSlider news={newsList} />
        )}
      </Container>
    </Box>
  );
}

export default NewsSection;