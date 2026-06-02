import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  TextField,
} from "@mui/material";

import NotificationMenu from "./NotificationMenu";
import ProfileMenu from "./ProfileMenu";
import ThemeToggle from "../../theme/ThemeToggle";

export default function Navbar() {
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={1}
    >
      <Toolbar>
        <Typography
          variant="h6"
          sx={{
            mr: 4,
          }}
        >
          CMS
        </Typography>

        <TextField
          size="small"
          placeholder="Search posts..."
          sx={{
            width: 400,
          }}
        />

        <Box flexGrow={1} />
        <ThemeToggle/>
        <NotificationMenu />

        <ProfileMenu />
      </Toolbar>
    </AppBar>
  );
}