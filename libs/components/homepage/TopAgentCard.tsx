import { Stack } from "@mui/material";

const TopAgentCard = ({ agent }: any) => {
  return (
    <Stack className={"top-agent-card"}>
      <img src={agent.memberImage} alt={agent.memberNick} />
      <strong>{agent.memberNick}</strong>
      <span>{agent.memberType}</span>
    </Stack>
  );
};

export default TopAgentCard;
