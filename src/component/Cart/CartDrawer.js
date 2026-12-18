"use client";

import Link from "next/link";
import { Box, Button, Divider, Drawer, IconButton, Stack, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useSelector } from "react-redux";
import CartItem from "@/component/Cart/CartItem";
import { selectCartCount, selectCartItems, selectSubtotal } from "@/store/cartSlice";

const CartDrawer = ({ open, close }) => {
    const cartItems = useSelector(selectCartItems);
    const cartCount = useSelector(selectCartCount);
    const subtotal = useSelector(selectSubtotal);

    return (
        <Drawer
            open={open}
            onClose={close}
            anchor="right"
            slotProps={{ paper: { sx: { width: { xs: "100%", sm: 440 } } } }}
        >
            <Stack height="100%">
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    px={2.5}
                    py={2}
                    borderBottom={1}
                    borderColor="divider"
                >
                    <Box>
                        <Typography variant="h6" fontWeight={700}>
                            Your cart
                        </Typography>
                        {cartCount > 0 && (
                            <Typography variant="body2" color="grey.main">
                                {cartCount} {cartCount === 1 ? "item" : "items"}
                            </Typography>
                        )}
                    </Box>
                    <IconButton aria-label="Close cart" onClick={close}>
                        <CloseIcon />
                    </IconButton>
                </Stack>

                {cartItems.length === 0 ? (
                    <Stack flex={1} alignItems="center" justifyContent="center" spacing={2} p={3}>
                        <Typography color="grey.main">Your cart is empty.</Typography>
                        <Button
                            component={Link}
                            href="/shop"
                            variant="contained"
                            disableElevation
                            onClick={close}
                        >
                            Browse watches
                        </Button>
                    </Stack>
                ) : (
                    <>
                        <Box flex={1} overflow="auto" px={2.5}>
                            {cartItems.map((item, index) => (
                                <Box key={item.id}>
                                    {index > 0 && <Divider />}
                                    <CartItem item={item} compact />
                                </Box>
                            ))}
                        </Box>
                        <Box p={2.5} borderTop={1} borderColor="divider">
                            <Stack direction="row" justifyContent="space-between" alignItems="baseline" mb={0.5}>
                                <Typography fontWeight={700}>Subtotal</Typography>
                                <Typography fontWeight={700} fontSize="1.25rem">
                                    ₹{subtotal}
                                </Typography>
                            </Stack>
                            <Typography variant="body2" color="grey.main" mb={2}>
                                Shipping is added at checkout.
                            </Typography>
                            <Button
                                component={Link}
                                href="/cart"
                                variant="contained"
                                fullWidth
                                disableElevation
                                onClick={close}
                                sx={{ py: 1.25, borderRadius: 2, fontWeight: 700 }}
                            >
                                View cart &amp; checkout
                            </Button>
                            <Button fullWidth onClick={close} sx={{ mt: 1, fontWeight: 600 }}>
                                Continue shopping
                            </Button>
                        </Box>
                    </>
                )}
            </Stack>
        </Drawer>
    );
};

export default CartDrawer;
