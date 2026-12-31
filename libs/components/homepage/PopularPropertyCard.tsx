import { Box, Divider, Stack, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

const PopularPropertyCard = ({ property }: any) => {
  return (
    <Stack className={"popular-card-box"}>
      <Box
        component={"div"}
        className={"card-img"}
        style={{ backgroundImage: `url(${property.propertyImage})` }}
      >
        <div className={"status"}>
          <img src="/img/icons/electricity.svg" alt="" />
          <span>TOP</span>
        </div>
        <div className={"price"}>${property.propertyPrice}</div>
      </Box>

      <Box component={"div"} className={"info"}>
        <strong className={"title"}>{property.propertyTitle}</strong>
        <p className={"desc"}>{property.propertyDesc}</p>
        <div className={"options"}>
          <div>
            <img src="/img/icons/bed.svg" alt="" />
            <span>{property.propertyBeds} bed</span>
          </div>
          <div>
            <img src="/img/icons/room.svg" alt="" />
            <span>{property.propertyRooms} rooms</span>
          </div>
          <div>
            <img src="/img/icons/expand.svg" alt="" />
            <span>{property.propertySquare} m2</span>
          </div>
        </div>
        <Divider />
        <div className={"bott"}>
          <p>Rent</p>
          <div className={"view-like-box"}>
            <RemoveRedEyeIcon />
            <Typography className={"view-cnt"}>{property.propertyViews}</Typography>
            <FavoriteIcon className={property.liked ? "liked" : ""} />
            <Typography className={"view-cnt"}>{property.propertyLikes}</Typography>
          </div>
        </div>
      </Box>
    </Stack>
  );
};

export default PopularPropertyCard;
