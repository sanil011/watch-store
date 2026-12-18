"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Badge, Box, IconButton, Stack, Typography } from "@mui/material";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import { selectCartCount } from "@/store/cartSlice";
import Sidebar from "./sidebar";
import SearchOverlay from "./SearchOverlay";
import CartDrawer from "./Cart/CartDrawer";

const topLinks = [
    { label: "ABOUT", href: "/about" },
    { label: "DELIVERY", href: "/delivery" },
    { label: "CONTACTS", href: "/contacts" },
];

const mainLinks = [
    { label: "HOME", href: "/" },
    { label: "MEN", href: "/shop" },
    { label: "WOMEN", href: "/shop" },
    { label: "KIDS", href: "/shop" },
    { label: "BRANDS", href: "/shop" },
    { label: "OFFERS", href: "/shop" },
];

const Header = () => {
    const pathname = usePathname();
    const cartCount = useSelector(selectCartCount);
    const favoriteCount = useSelector((state) => state.favorite.ids.length);
    const [menuOpen, setMenuOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    return (
        <Box component="header" sx={{ position: "sticky", top: 0, zIndex: "appBar", bgcolor: "#fff" }}>
            <Box sx={{ bgcolor: "secondary.main", color: "#fff", display: { xs: "none", md: "block" } }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" px={3} py={0.75}>
                    <Stack direction="row" alignItems="center" gap={0.75}>
                        <PhoneIphoneIcon sx={{ fontSize: 16 }} />
                        <Typography variant="caption">+95 8510881234</Typography>
                    </Stack>
                    <Stack direction="row" alignItems="center" gap={3}>
                        {topLinks.map((link) => (
                            <Typography
                                key={link.label}
                                component={Link}
                                href={link.href}
                                variant="caption"
                                fontWeight={600}
                                sx={{
                                    color: pathname === link.href ? "primary.light" : "inherit",
                                    textDecoration: "none",
                                    "&:hover": { color: "primary.light" },
                                }}
                            >
                                {link.label}
                            </Typography>
                        ))}
                        <Typography variant="caption">Login / Register</Typography>
                        <Stack direction="row" gap={1}>
                            <LinkedInIcon sx={{ fontSize: 18 }} />
                            <InstagramIcon sx={{ fontSize: 18 }} />
                            <TwitterIcon sx={{ fontSize: 18 }} />
                        </Stack>
                    </Stack>
                </Stack>
            </Box>

            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                px={{ xs: 1, md: 3 }}
                height={{ xs: 56, md: 68 }}
                borderBottom={1}
                borderColor="divider"
            >
                <Stack direction="row" alignItems="center" gap={0.5}>
                    <IconButton
                        aria-label="Open menu"
                        onClick={() => setMenuOpen(true)}
                        sx={{ display: { md: "none" } }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography
                        component={Link}
                        href="/"
                        variant="h6"
                        color="primary.main"
                        fontWeight={800}
                        sx={{ textDecoration: "none", letterSpacing: 1.5, whiteSpace: "nowrap" }}
                    >
                        WATCHES E-SHOP
                    </Typography>
                </Stack>

                <Stack direction="row" gap={4} sx={{ display: { xs: "none", md: "flex" } }}>
                    {mainLinks.map((link) => (
                        <Typography
                            key={link.label}
                            component={Link}
                            href={link.href}
                            fontSize={14}
                            fontWeight={600}
                            color={link.href === "/" && pathname === "/" ? "primary.main" : "secondary.main"}
                            sx={{
                                textDecoration: "none",
                                py: 0.5,
                                borderBottom: 2,
                                borderColor: link.href === "/" && pathname === "/" ? "primary.main" : "transparent",
                                "&:hover": { color: "primary.main", borderColor: "primary.main" },
                            }}
                        >
                            {link.label}
                        </Typography>
                    ))}
                </Stack>

                <Stack direction="row" alignItems="center" gap={0.5}>
                    <IconButton aria-label="Search" onClick={() => setSearchOpen(true)}>
                        <SearchIcon />
                    </IconButton>
                    <IconButton component={Link} href="/favorite" aria-label={`Wishlist, ${favoriteCount} items`}>
                        <Badge badgeContent={favoriteCount} color="primary" max={99}>
                            <FavoriteBorderIcon />
                        </Badge>
                    </IconButton>
                    <IconButton aria-label={`Cart, ${cartCount} items`} onClick={() => setCartOpen(true)}>
                        <Badge badgeContent={cartCount} color="primary" max={99}>
                            <LocalMallOutlinedIcon />
                        </Badge>
                    </IconButton>
                </Stack>
            </Stack>

            <SearchOverlay open={searchOpen} close={() => setSearchOpen(false)} />
            <Sidebar open={menuOpen} close={() => setMenuOpen(false)} />
            <CartDrawer open={cartOpen} close={() => setCartOpen(false)} />
        </Box>
    );
};

export default Header;
