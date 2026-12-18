"use client";

import { Box, IconButton, Stack, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useDispatch } from "react-redux";
import { Watches } from "@/store/watches";
import { cartActions } from "@/store/cartSlice";
import { track } from "@/lib/track";
import { toGa4Item, getEcommerce } from "@/lib/ga4-items";

const CartItem = ({ item, compact = false }) => {
    const dispatch = useDispatch();
    const watch = Watches[item.name];

    const ecommerce = (quantity) => getEcommerce([toGa4Item({ ...watch, name: item.name }, quantity)]);

    const handleDecrement = () => {
        dispatch(cartActions.decrementItem(item.id));
        track("remove_from_cart", ecommerce(1));
    };

    const handleIncrement = () => {
        dispatch(cartActions.addItem(item.id));
        track("add_to_cart", ecommerce(1));
    };

    const handleDelete = () => {
        dispatch(cartActions.removeItem(item.id));
        track("remove_from_cart", ecommerce(item.quantity));
    };

    return (
        <Stack direction="row" alignItems="center" gap={{ xs: 1, sm: 2 }} py={1.5}>
            <Box
                sx={{
                    width: { xs: 56, sm: 64 },
                    height: { xs: 56, sm: 64 },
                    flexShrink: 0,
                    bgcolor: grey[100],
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Box
                    component="img"
                    src={watch.src[0]}
                    alt={item.name}
                    sx={{ maxWidth: "85%", maxHeight: "85%", objectFit: "contain", mixBlendMode: "multiply" }}
                />
            </Box>
            <Box flex={1} minWidth={0}>
                <Typography
                    variant="subtitle2"
                    color="primary.main"
                    fontWeight={700}
                    fontSize={{ xs: "0.8rem", sm: "0.9rem" }}
                >
                    {item.name}
                </Typography>
                <Typography variant="caption" color={grey[600]}>
                    {watch.brand.toUpperCase()}
                </Typography>
            </Box>
            <Stack
                direction={{ xs: "column", sm: compact ? "column" : "row" }}
                alignItems={{ xs: "flex-end", sm: compact ? "flex-end" : "center" }}
                gap={{ xs: 0.5, sm: compact ? 0.5 : 2 }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    sx={{ border: 1, borderColor: grey[300], borderRadius: 5 }}
                >
                    <IconButton
                        size="small"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={handleDecrement}
                    >
                        <RemoveIcon fontSize="small" />
                    </IconButton>
                    <Typography color="grey.main" fontSize="0.9rem" minWidth="1.5em" textAlign="center">
                        {item.quantity}
                    </Typography>
                    <IconButton
                        size="small"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={handleIncrement}
                    >
                        <AddIcon fontSize="small" />
                    </IconButton>
                </Stack>
                <Typography fontWeight={700} minWidth="4.5em" textAlign="right">
                    ₹{item.price * item.quantity}
                </Typography>
            </Stack>
            <IconButton
                size="small"
                aria-label={`Remove ${item.name} from cart`}
                onClick={handleDelete}
            >
                <DeleteIcon fontSize="small" sx={{ color: "grey.main", opacity: 0.6 }} />
            </IconButton>
        </Stack>
    );
};

export default CartItem;
