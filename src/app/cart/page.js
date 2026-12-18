"use client";

import { Box, Button, Card, Divider, Grid, Typography } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import CartItem from "@/component/Cart/CartItem";
import CartSummary from "@/component/Cart/CartSummary";
import { cartActions, selectCartCount, selectCartItems, selectSubtotal } from "@/store/cartSlice";
import { SHIPPING, saveOrder } from "@/lib/order";
import { track } from "@/lib/track";
import { toGa4Items, getEcommerce } from "@/lib/ga4-items";

const Cart = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const cartItems = useSelector(selectCartItems);
    const cartCount = useSelector(selectCartCount);
    const subtotal = useSelector(selectSubtotal);

    const handleCheckout = () => {
        track("begin_checkout", getEcommerce(toGa4Items(cartItems)));
        const order = {
            id: `order_${Date.now()}`,
            items: cartItems,
            value: subtotal,
            shipping: SHIPPING,
            currency: "INR",
            createdAt: new Date().toISOString(),
            tracked: false,
        };
        saveOrder(order);
        dispatch(cartActions.clearCart());
        router.push(`/order/${order.id}`);
    };

    return (
        <Box p={{ xs: 2, sm: 3 }}>
            <Typography variant="h4" fontWeight={700} color="secondary.main">
                Your cart
            </Typography>

            {cartItems.length === 0 ? (
                <Card variant="outlined" sx={{ p: 3, mt: 3, borderRadius: 3 }}>
                    <Typography color="grey.main" mb={2}>
                        Your cart is currently empty.
                    </Typography>
                    <Button component={Link} href="/shop" variant="contained" disableElevation>
                        Continue shopping
                    </Button>
                </Card>
            ) : (
                <>
                    <Typography color="grey.main" mb={2}>
                        {cartCount} {cartCount === 1 ? "item" : "items"}
                    </Typography>
                    <Grid container spacing={3} alignItems="flex-start">
                        <Grid size={{ xs: 12, md: 8 }}>
                            <Card variant="outlined" sx={{ px: { xs: 1.5, sm: 2 }, borderRadius: 3 }}>
                                {cartItems.map((item, index) => (
                                    <Box key={item.id}>
                                        {index > 0 && <Divider />}
                                        <CartItem item={item} />
                                    </Box>
                                ))}
                            </Card>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <CartSummary subtotal={subtotal} onPurchase={handleCheckout} />
                        </Grid>
                    </Grid>
                </>
            )}
        </Box>
    );
};

export default Cart;
