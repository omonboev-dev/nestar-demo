import { Box, Stack, Typography } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

const AgentCard = ({ agent }: any) => {
  return (
    <Stack className={"agent-card"}>
      <Box
        component={"div"}
        className={"agent-img"}
        style={{ backgroundImage: `url(${agent.memberImage})` }}
      >
        <div className={"badge"}>{agent.memberProperties} properties</div>
      </Box>

      <Stack className={"agent-desc"}>
        <Box component={"div"} className={"agent-info"}>
          <strong>{agent.memberNick}</strong>
          <span>Agent</span>
        </Box>
        <Box component={"div"} className={"view-like-box"}>
          <RemoveRedEyeIcon />
          <Typography className={"view-cnt"}>{agent.memberViews}</Typography>
          <FavoriteBorderIcon />
          <Typography className={"view-cnt"}>{agent.memberLikes}</Typography>
        </Box>
      </Stack>
    </Stack>
  );
};

export default AgentCard;
