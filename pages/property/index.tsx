import { useState } from "react";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Filter from "@/libs/components/property/Filter";
import PropertyCard from "@/libs/components/property/PropertyCard";
import {
  Box,
  Button,
  Menu,
  MenuItem,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { NextPage } from "next";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

// Hozircha hard code: keyin backend'dan keladi
const property = {
  propertyTitle: "Kingstone Apartments",
  propertyAddress: "Busan, City Center 200 - 5",
  propertyImage: "/img/banner/header1.svg",
  propertyPrice: 250000,
  propertyBeds: 2,
  propertyRooms: 7,
  propertySquare: 170,
  propertyViews: 100,
  propertyLikes: 20,
};
const sorts = ["New", "Lowest Price", "Highest Price"];

const PropertyList: NextPage = () => {
  const device = useDeviceDetect();

  const [properties, setProperties] = useState<any[]>([
    property,
    property,
    property,
    property,
    property,
    property,
  ]);
  const [sort, setSort] = useState<string>("New");
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const sortHandler = (value: string) => {
    setSort(value);
    setAnchorEl(null);
  };

  if (device === "mobile") {
    return <Stack>PROPERTIES LIST MOBILE</Stack>;
  } else {
    return (
      <div id="property-list-page">
        <Stack className="container">
          <Box component={"div"} className={"right"}>
            <span>Sort by</span>
            <Button
              onClick={(e) => setAnchorEl(e.currentTarget)}
              endIcon={<KeyboardArrowDownRoundedIcon />}
            >
              {sort}
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
            >
              {sorts.map((value) => (
                <MenuItem key={value} onClick={() => sortHandler(value)}>
                  {value}
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Stack className={"property-page"}>
            <Stack className={"filter-config"}>
              <Filter />
            </Stack>

            <Stack className={"main-config"}>
              <Stack className={"list-config"}>
                {properties.map((property, index) => (
                  <PropertyCard key={index} property={property} />
                ))}
              </Stack>
              <Stack className={"pagination-config"}>
                <Pagination count={5} color={"primary"} />
                <Typography>
                  Total {properties.length} properties available
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </div>
    );
  }
};

export default withLayoutBasic(PropertyList);
