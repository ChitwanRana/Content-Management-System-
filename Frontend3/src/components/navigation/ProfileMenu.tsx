import { Avatar, IconButton, Menu, MenuItem } from "@mui/material";
import { useState, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import ConfirmDialog from "../common/ConfirmDialog";
import { getAvatarUrl } from "../../utils/avatar";

export default function ProfileMenu() {
  const navigate = useNavigate();

  const { logout, user } = useAuth();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const open = Boolean(anchorEl);

  const handleOpen = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <IconButton onClick={handleOpen}>
        <Avatar src={getAvatarUrl(user?.profile)}>
          {user?.profile?.name?.charAt(0).toUpperCase() ?? "U"}
        </Avatar>
      </IconButton>

      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <MenuItem disabled>{user?.profile?.name ?? "User"}</MenuItem>

        <MenuItem
          onClick={() => {
            handleClose();
            navigate("/app/profile");
          }}
        >
          Profile
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleClose();
            navigate("/app/settings");
          }}
        >
          Settings
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleClose();
            setLogoutOpen(true);
          }}
        >
          Logout
        </MenuItem>
      </Menu>

      <ConfirmDialog
        open={logoutOpen}
        title="Logout"
        description="Are you sure you want to logout from your account?"
        confirmText="Logout"
        cancelText="Cancel"
        onClose={() => setLogoutOpen(false)}
        onConfirm={async () => {
          setLogoutOpen(false);

          await logout();

          navigate("/", {
            replace: true,
          });
        }}
      />
    </>
  );
}
