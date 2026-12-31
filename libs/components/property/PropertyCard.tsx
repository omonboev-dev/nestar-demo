import { Box, Stack, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

const PropertyCard = ({ property }: any) => {
  return (
    <Stack className={"card-config"}>
      <Box
        component={"div"}
        className={"top"}
        style={{ backgroundImage: `url(${property.propertyImage})` }}
      >
        <div className={"top-badge"}>
          <img src="/img/icons/electricity.svg" alt="" />
          <span>TOP</span>
        </div>
        <div className={"price-box"}>${property.propertyPrice}</div>
      </Box>

      <Box component={"div"} className={"bottom"}>
        <strong className={"name"}>{property.propertyTitle}</strong>
        <p className={"address"}>{property.propertyAddress}</p>
        <div className={"options"}>
          <div>
            <img src="/img/icons/bed.svg" alt="" />
            <span>{property.propertyBeds} bed</span>
          </div>
          <div>
            <img src="/img/icons/room.svg" alt="" />
            <span>{property.propertyRooms} room</span>
          </div>
          <div>
            <img src="/img/icons/expand.svg" alt="" />
            <span>{property.propertySquare} m2</span>
          </div>
        </div>
        <div className={"type-buttons"}>
          <div className={"type"}>
            <span>Rent</span>
            <span>Barter</span>
          </div>
          <div className={"view-like-box"}>
            <RemoveRedEyeIcon />
            <Typography className={"view-cnt"}>{property.propertyViews}</Typography>
            <FavoriteIcon className={"liked"} />
            <Typography className={"view-cnt"}>{property.propertyLikes}</Typography>
          </div>
        </div>
      </Box>
    </Stack>
  );
};

export default PropertyCard;
