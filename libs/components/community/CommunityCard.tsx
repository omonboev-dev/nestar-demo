import { Box, Stack, Typography } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

const CommunityCard = ({ article }: any) => {
  return (
    <Stack className={"community-card"}>
      <Box component={"div"} className={"image-box"}>
        <img src={article.articleImage} alt={article.articleTitle} />
        <div className={"date-box"}>
          <span>{article.month}</span>
          <strong>{article.day}</strong>
        </div>
      </Box>

      <Stack className={"desc-box"}>
        <Box component={"div"} className={"article-info"}>
          <strong>{article.memberNick}</strong>
          <span>{article.articleTitle}</span>
        </Box>
        <Box component={"div"} className={"view-like-box"}>
          <RemoveRedEyeIcon />
          <Typography className={"view-cnt"}>{article.articleViews}</Typography>
          <FavoriteBorderIcon />
          <Typography className={"view-cnt"}>{article.articleLikes}</Typography>
        </Box>
      </Stack>
    </Stack>
  );
};

export default CommunityCard;
