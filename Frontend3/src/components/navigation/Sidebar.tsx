import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
} from "@mui/material";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

interface SidebarItem {
  label: string;
  path: string;
}

interface SidebarProps {
  items: SidebarItem[];
}

const drawerWidth = 240;

export default function Sidebar({
  items,
}: SidebarProps) {
  const navigate = useNavigate();

  const location =
    useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper":
          {
            width: drawerWidth,
            boxSizing:
              "border-box",
          },
      }}
    >
      <Toolbar />

      <List>
        {items.map((item) => (
          <ListItemButton
            key={item.path}
            selected={
              location.pathname ===
              item.path
            }
            onClick={() =>
              navigate(item.path)
            }
          >
            <ListItemText
              primary={
                item.label
              }
            />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}