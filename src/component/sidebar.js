"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Divider, Drawer, IconButton, List, ListItemButton, Stack, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const links = [
    { label: "HOME", href: "/" },
    { label: "SHOP", href: "/shop" },
    { label: "ABOUT", href: "/about" },
    { label: "DELIVERY", href: "/delivery" },
    { label: "CONTACTS", href: "/contacts" },
];

const Sidebar = ({ open, close }) => {
    const pathname = usePathname();

    return (
        <Drawer
            open={open}
            onClose={close}
            anchor="left"
            slotProps={{ paper: { sx: { width: 280 } } }}
        >
            <Stack direction="row" justifyContent="space-between" alignItems="center" px={2} py={1.5}>
                <Typography color="primary.main" fontWeight={800} letterSpacing={1.5}>
                    WATCHES E-SHOP
                </Typography>
                <IconButton aria-label="Close menu" onClick={close}>
                    <CloseIcon />
                </IconButton>
            </Stack>
            <Divider />
            <List>
                {links.map((link) => (
                    <ListItemButton
                        key={link.label}
                        component={Link}
                        href={link.href}
                        onClick={close}
                        selected={pathname === link.href}
                    >
                        <Typography
                            fontWeight={600}
                            fontSize={14}
                            color={pathname === link.href ? "primary.main" : "secondary.main"}
                        >
                            {link.label}
                        </Typography>
                    </ListItemButton>
                ))}
            </List>
            <Divider />
            <Box p={2}>
                <Typography color="grey.main" fontSize={14}>
                    Login / Register
                </Typography>
            </Box>
        </Drawer>
    );
};

export default Sidebar;
