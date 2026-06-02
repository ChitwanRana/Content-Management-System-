import {
  Badge,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

import {
  useState,
  type MouseEvent,
} from "react";

export default function NotificationMenu() {
  const [anchorEl, setAnchorEl] =
    useState<null | HTMLElement>(
      null
    );

  const open =
    Boolean(anchorEl);

  const notifications = [
    "Post saved",
    "Draft updated",
    "Media uploaded",
  ];

  const handleOpen = (
    event: MouseEvent<HTMLElement>
  ) => {
    setAnchorEl(
      event.currentTarget
    );
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <IconButton
        onClick={handleOpen}
      >
        <Badge
          badgeContent={
            notifications.length
          }
          color="error"
        >
          <NotificationsIcon />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        {notifications.map(
          (item) => (
            <MenuItem
              key={item}
            >
              {item}
            </MenuItem>
          )
        )}
      </Menu>
    </>
  );
}