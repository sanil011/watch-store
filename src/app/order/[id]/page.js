"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Box, Button, Divider, Paper, Stack, Typography } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { getOrder, markTracked } from "@/lib/order";
import { track } from "@/lib/track";
import { toGa4Items, getEcommerce } from "@/lib/ga4-items";

const OrderPage = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(undefined);

    useEffect(() => {
        const found = getOrder(id);
        setOrder(found);
        if (found && !found.tracked) {
            track("purchase", {
                ...getEcommerce(toGa4Items(found.items)),
                transaction_id: found.id,
                shipping: found.shipping,
            });
            markTracked(found.id);
        }
    }, [id]);

    if (order === undefined) return null;

    if (order === null) {
        return (
            <Box p={3}>
                <Paper sx={{ p: 3 }}>
                    <Typography variant="h5" fontWeight={700} color="secondary.main">
                        Order not found
                    </Typography>
                    <Typography color="grey.main" mt={1} mb={3}>
                        We couldn&apos;t find an order with this id on this device.
                    </Typography>
                    <Button component={Link} href="/shop" variant="contained">
                        Continue shopping
                    </Button>
                </Paper>
            </Box>
        );
    }

    return (
        <Box p={3}>
            <Paper sx={{ p: 3 }}>
                <Stack direction="row" alignItems="center" spacing={1}>
                    <CheckCircleOutlineIcon color="primary" />
                    <Typography variant="h5" fontWeight={700} color="secondary.main">
                        Thank you, your order is confirmed
                    </Typography>
                </Stack>
                <Typography color="grey.main" mt={1} mb={3}>
                    Order id: {order.id}
                </Typography>

                <Stack spacing={2} divider={<Divider />}>
                    {order.items.map((item) => (
                        <Stack key={item.id} direction="row" justifyContent="space-between">
                            <Typography color="primary.main" fontWeight={700}>
                                {item.name}
                            </Typography>
                            <Typography color="grey.main">
                                {item.quantity} x ₹{item.price} = ₹{item.price * item.quantity}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>

                <Divider sx={{ my: 2 }} />
                <Stack spacing={1}>
                    <Stack direction="row" justifyContent="space-between">
                        <Typography fontWeight={600}>Subtotal</Typography>
                        <Typography>₹{order.value}</Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                        <Typography fontWeight={600}>Shipping</Typography>
                        <Typography>₹{order.shipping}</Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                        <Typography fontWeight={700}>Total</Typography>
                        <Typography fontWeight={700}>₹{order.value + order.shipping}</Typography>
                    </Stack>
                </Stack>

                <Button component={Link} href="/shop" variant="contained" sx={{ mt: 3 }}>
                    Continue shopping
                </Button>
            </Paper>
        </Box>
    );
};

export default OrderPage;
