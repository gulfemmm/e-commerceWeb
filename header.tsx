import { ShoppingCart } from "@mui/icons-material";
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { AppBar, Badge, Box, Button, IconButton, Stack, Toolbar, Typography } from "@mui/material";
import { Link, NavLink } from "react-router-dom"; // <-- Düzeltildi: "react-router" değil

const NavStyles = {
  color: "inherit",
  textDecoration: "none",
  "&:hover": {
    color: "text.primary"
  },
  "&.active": {
    color: "warning.main"
  }
};

const Links = [
  { Title: "Home", to: "/" },
  { Title: "Catalog", to: "/catalog" },
  { Title: "About", to: "/about" },
  { Title: "Contact", to: "/contact" },
];

export default function Header() {
  return (
    <AppBar position="static" sx={{ mb: 4 }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Typography variant="h6">E-Commerce</Typography>

          <Stack direction={"row"}>
            {Links.map(link => (
              <Button key={link.to} component={NavLink} to={link.to} sx={NavStyles}>
                {link.Title}
              </Button>
            ))}
          </Stack>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center" }}>
          <IconButton component={Link} to="/cart" color="inherit">
            <Badge badgeContent={2} color="secondary">
              <AddShoppingCartIcon fontSize="large" />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
