import { useState } from "react";
import {
  Button,
  Checkbox,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";

// Hozircha hard code: keyin backend'dan keladi
const locations = ["SEOUL", "BUSAN", "DAEGU"];
const types = ["APARTMENT", "HOUSE", "VILLA"];
const options = ["Barter", "Rent"];
const counts = ["Any", "1", "2", "3", "4", "5+"];
const squares = [0, 50, 100, 150, 200, 300, 500];

const Filter = () => {
  const [searchText, setSearchText] = useState<string>("");
  const [rooms, setRooms] = useState<string[]>(["2", "4"]);
  const [bedrooms, setBedrooms] = useState<string[]>(["2"]);

  // Tanlangan bo'lsa array'dan olib tashlaydi, bo'lmasa qo'shadi
  const toggle = (list: string[], item: string) =>
    list.includes(item) ? list.filter((ele) => ele !== item) : [...list, item];

  return (
    <Stack className={"filter-main"}>
      <Stack className={"find-your-home"}>
        <Typography className={"title"}>Find Your Home</Typography>
        <Stack className={"input-box"}>
          <OutlinedInput
            className={"search-input"}
            placeholder={"What are you looking?"}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            startAdornment={<img src={"/img/icons/search_icon.png"} alt={""} />}
          />
          <Tooltip title={"Reset"}>
            <IconButton onClick={() => setSearchText("")}>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>

      <Stack className={"filter-section location"}>
        <Typography className={"title"}>Location</Typography>
        {locations.map((location) => (
          <label className={"check-row"} key={location}>
            <Checkbox size={"small"} />
            <span>{location}</span>
          </label>
        ))}
      </Stack>

      <Stack className={"filter-section type"}>
        <Typography className={"title"}>Property Type</Typography>
        {types.map((type) => (
          <label className={"check-row"} key={type}>
            <Checkbox size={"small"} />
            <span>{type}</span>
          </label>
        ))}
      </Stack>

      <Stack className={"filter-section rooms"}>
        <Typography className={"title"}>Rooms</Typography>
        <Stack className={"button-group"}>
          {counts.map((count) => (
            <Button
              key={count}
              className={rooms.includes(count) ? "on" : ""}
              onClick={() => setRooms(toggle(rooms, count))}
            >
              {count}
            </Button>
          ))}
        </Stack>
      </Stack>

      <Stack className={"filter-section bedrooms"}>
        <Typography className={"title"}>Bedrooms</Typography>
        <Stack className={"button-group"}>
          {counts.map((count) => (
            <Button
              key={count}
              className={bedrooms.includes(count) ? "on" : ""}
              onClick={() => setBedrooms(toggle(bedrooms, count))}
            >
              {count}
            </Button>
          ))}
        </Stack>
      </Stack>

      <Stack className={"filter-section options"}>
        <Typography className={"title"}>Options</Typography>
        {options.map((option) => (
          <label className={"check-row"} key={option}>
            <Checkbox size={"small"} />
            <span>{option}</span>
          </label>
        ))}
      </Stack>

      <Stack className={"filter-section square"}>
        <Typography className={"title"}>Square meter</Typography>
        <Stack className={"range-box"}>
          <FormControl>
            <InputLabel id={"square-min"}>Min</InputLabel>
            <Select labelId={"square-min"} label={"Min"} defaultValue={0}>
              {squares.map((square) => (
                <MenuItem key={square} value={square}>
                  {square}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <div className={"line"} />
          <FormControl>
            <InputLabel id={"square-max"}>Max</InputLabel>
            <Select labelId={"square-max"} label={"Max"} defaultValue={500}>
              {squares.map((square) => (
                <MenuItem key={square} value={square}>
                  {square}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Stack>

      <Stack className={"filter-section price"}>
        <Typography className={"title"}>Price Range</Typography>
        <Stack className={"range-box"}>
          <input type={"number"} min={0} defaultValue={0} aria-label={"Min price"} />
          <div className={"line"} />
          <input type={"number"} min={0} defaultValue={250000} aria-label={"Max price"} />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Filter;
