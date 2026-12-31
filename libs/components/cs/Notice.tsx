import { Box, Stack } from "@mui/material";

// Hozircha hard code: keyin backend'dan keladi
const notices = [
  { no: 1, event: true, title: "Register to use and get discounts", date: "01.03.2024" },
  { no: 2, event: false, title: "It's absolutely free to upload and trade properties", date: "31.03.2024" },
];

const Notice = () => {
  return (
    <Stack className={"notice-content"}>
      <h2 className={"title"}>Notice</h2>
      <Stack className={"notice-table"}>
        <Box component={"div"} className={"table-head"}>
          <span className={"number"}>Number</span>
          <span className={"subject"}>Title</span>
          <span className={"date"}>Date</span>
        </Box>
        {notices.map((notice) => (
          <Box
            component={"div"}
            key={notice.no}
            className={`table-row ${notice.event ? "event" : ""}`}
          >
            <span className={"number"}>
              {notice.event ? <em>event</em> : notice.no}
            </span>
            <span className={"subject"}>{notice.title}</span>
            <span className={"date"}>{notice.date}</span>
          </Box>
        ))}
      </Stack>
    </Stack>
  );
};

export default Notice;
