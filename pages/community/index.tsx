import { useState } from "react";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import CommunityCard from "@/libs/components/community/CommunityCard";
import { Box, Button, Pagination, Stack, Typography } from "@mui/material";
import { NextPage } from "next";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const categories = [
  { value: "FREE", label: "Free Board", title: "FREE BOARD" },
  {
    value: "RECOMMEND",
    label: "Recommendation",
    title: "RECOMMENDATION BOARD",
  },
  { value: "NEWS", label: "News", title: "NEWS BOARD" },
  { value: "HUMOR", label: "Humor", title: "HUMOR BOARD" },
];

// Hozircha hard code: keyin backend'dan keladi
const initialArticles = [
  {
    articleCategory: "FREE",
    memberNick: "Martin",
    articleTitle: "Coming soon",
    articleImage: "/img/banner/types/apartment.webp",
    month: "January",
    day: "13",
    articleViews: 77,
    articleLikes: 31,
  },
  {
    articleCategory: "FREE",
    memberNick: "Neo",
    articleTitle: "hi hi",
    articleImage: "/img/community/communityImg.png",
    month: "January",
    day: "15",
    articleViews: 26,
    articleLikes: 10,
  },
  {
    articleCategory: "FREE",
    memberNick: "PNU",
    articleTitle: "help me",
    articleImage: "/img/community/communityImg.png",
    month: "February",
    day: "03",
    articleViews: 9,
    articleLikes: 6,
  },
  {
    articleCategory: "FREE",
    memberNick: "Menbu",
    articleTitle: "test",
    articleImage: "/img/community/communityImg.png",
    month: "February",
    day: "18",
    articleViews: 12,
    articleLikes: 7,
  },
  {
    articleCategory: "RECOMMEND",
    memberNick: "Annie",
    articleTitle: "Best villas",
    articleImage: "/img/banner/types/villa.webp",
    month: "March",
    day: "02",
    articleViews: 18,
    articleLikes: 5,
  },
  {
    articleCategory: "NEWS",
    memberNick: "Shawn",
    articleTitle: "Nestar news",
    articleImage: "/img/banner/types/house.webp",
    month: "March",
    day: "10",
    articleViews: 40,
    articleLikes: 12,
  },
];

const Community: NextPage = () => {
  const device = useDeviceDetect();

  const [articles, setArticles] = useState<any[]>(initialArticles);
  const [category, setCategory] = useState<string>("FREE");
  const current = categories.find((ele) => ele.value === category);
  const list = articles.filter((ele) => ele.articleCategory === category);

  if (device === "mobile") {
    return <Stack>COMMUNITY MOBILE</Stack>;
  } else {
    return (
      <div id="community-list-page">
        <Stack className="container">
          <Stack className={"left-config"}>
            <Stack className={"image-info"}>
              <img src={"/img/logo/logoText.svg"} alt={"Nestar"} />
              <Typography className={"name"}>Nestar Community</Typography>
            </Stack>
            <Stack className={"tab-list"}>
              {categories.map((ele) => (
                <Button
                  key={ele.value}
                  className={`tab-button ${ele.value === category ? "active" : ""}`}
                  onClick={() => setCategory(ele.value)}
                >
                  {ele.label}
                </Button>
              ))}
            </Stack>
          </Stack>

          <Stack className={"right-config"}>
            <Stack className={"title-box"}>
              <Box component={"div"} className={"left"}>
                <strong>{current?.title}</strong>
                <span>
                  Express your opinions freely here without content restrictions
                </span>
              </Box>
              <Button className={"write-btn"}>Write</Button>
            </Stack>

            <Stack className={"list-box"}>
              {list.length === 0 ? (
                <Box component={"div"} className={"no-data"}>
                  No articles found
                </Box>
              ) : (
                list.map((article, index) => (
                  <CommunityCard key={index} article={article} />
                ))
              )}
            </Stack>

            {list.length !== 0 && (
              <Stack className={"pagination-config"}>
                <Pagination count={4} color={"primary"} />
                <Typography>Total {list.length} articles available</Typography>
              </Stack>
            )}
          </Stack>
        </Stack>
      </div>
    );
  }
};

export default withLayoutBasic(Community);
