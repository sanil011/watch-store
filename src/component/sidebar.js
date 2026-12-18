"use client";

import {
    Drawer,
    ListItem,
    ListItemButton,
    Box,
    IconButton,
    List,
    Typography,
    ListItemText,
    ListItemIcon,
    Stack,
} from "@mui/material";
import { usePathname } from "next/navigation";
import { Watches } from "@/store/watches";
import CloseIcon from "@mui/icons-material/Close";
import { useSelector, useDispatch } from "react-redux";
import Link from "next/link";
import { Fragment } from "react";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { grey } from "@mui/material/colors";
import { cartActions, selectCartItems, selectSubtotal } from "@/store/cartSlice";

const Sidebar = ({ open, close, anchor }) => {
    const cartItems = useSelector(selectCartItems);
    const subtotal = useSelector(selectSubtotal);
    const dispatch = useDispatch();
    const pathname = usePathname();
    return (
        <Drawer open={open} onClose={close} anchor={anchor}>
            <Box>


                {anchor === "left" && (
                    <List>
                        {["HOME", "ABOUT", "DELIVERY", "CONTACTS"].map((text) => (
                            <ListItem key={text} disablePadding>
                                <ListItemButton>
                                    <Link
                                        style={{
                                            width: "100%",
                                        }}
                                        href={text === "HOME" ? "/" : `/${text.toLowerCase()}`}
                                    >
                                        <Typography
                                            variant="subtitle2"
                                            color={pathname == "/" ? "primary.main" : "grey.main"}
                                            fontSize={12}
                                        >
                                            {text}
                                        </Typography>
                                    </Link>
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                )}

                {anchor === "right" && (
                    <List>
                        <ListItem>
                            <ListItemText
                                disableTypography
                                sx={{
                                    fontSize: "1.5rem",
                                }}
                            >
                                Cart
                            </ListItemText>
                            <ListItemIcon
                                sx={{
                                    minWidth: "fit-content",
                                    cursor: "pointer",
                                }}
                                onClick={close}
                            >
                                <CloseIcon />
                            </ListItemIcon>
                        </ListItem>

                        {cartItems.length > 0 && (
                            <Box>
                                <ListItem>
                                    <List
                                        sx={{
                                            borderBottom: 1,
                                            borderColor: `${grey[300]} !important`,
                                        }}>
                                        {cartItems.map((item) => (
                                            <ListItem key={item.id}>
                                                <Stack direction="row" width={"100%"}>
                                                    <Box width={"80px"}>
                                                        <img
                                                            src={Watches[item.name]["src"][0]}
                                                            alt={item.name}
                                                            style={{
                                                                maxWidth: "100%",
                                                            }}
                                                        />
                                                    </Box>
                                                    <Stack>
                                                        <Typography
                                                            color="primary.main"
                                                            variant="subtitle1"
                                                        >
                                                            {item.name}
                                                        </Typography>
                                                        <Typography color="grey.main" variant="subtitle1">
                                                            {item.quantity} x ₹{item.price}
                                                        </Typography>
                                                    </Stack>
                                                    <ListItemIcon
                                                        onClick={() => dispatch(cartActions.removeItem(item.id))}
                                                    >
                                                        <CloseIcon />
                                                    </ListItemIcon>
                                                </Stack>
                                            </ListItem>
                                        ))}
                                    </List>
                                </ListItem>
                                <ListItem>
                                    <ListItemText disableTypography>
                                        <Typography
                                            variant="subtitle1"
                                            color={grey[600]}
                                            fontWeight={800}
                                        >
                                            Subtotal:
                                            <Typography
                                                color={"grey.main"}
                                            >
                                                ₹{subtotal}
                                            </Typography>
                                        </Typography>
                                    </ListItemText>
                                </ListItem>

                                <ListItem onClick={close}>
                                    <Link href="/cart">
                                        <ListItemButton
                                            sx={{
                                                borderRadius: 1,
                                                columnGap: "0.5rem",
                                                justifyContent: "center",
                                                color: "#fff",
                                                bgcolor: "#27d18b",
                                                width: "200px",
                                                mx: "auto",
                                                "&:hover": {
                                                    bgcolor: "#78e6b9",
                                                },
                                            }}
                                        >


                                            <ListItemIcon
                                            >
                                                <ShoppingCartOutlinedIcon />
                                            </ListItemIcon>
                                            Checkout
                                        </ListItemButton>
                                    </Link>

                                </ListItem>
                            </Box>
                        )}

                        {cartItems.length === 0 && (
                            <ListItem>
                                <ListItemText
                                    disableTypography
                                    sx={{ color: "grey.main", fontSize: "1.2rem" }}
                                >
                                    No products in the cart.
                                </ListItemText>
                            </ListItem>
                        )}
                    </List>)}
            </Box>
        </Drawer>
    )
}

export default Sidebar