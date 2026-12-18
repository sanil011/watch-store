"use client";

import Link from "next/link";
import { Box, Button, Card, IconButton, Stack, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useDispatch } from "react-redux";
import { cartActions } from "@/store/cartSlice";
import { favoriteActions } from "@/store/favoriteSlice";
import { track } from "@/lib/track";
import { toGa4Item, getEcommerce } from "@/lib/ga4-items";
import { getWatchBySlug } from "@/store/watches";

const WishlistCard = ({ watch }) => {
    const dispatch = useDispatch();
    const href = `/product/${watch.slug}`;

    const ecommerce = () => getEcommerce([toGa4Item(getWatchBySlug(watch.slug))]);

    const handleRemove = () => {
        dispatch(favoriteActions.removeItem(watch.slug));
        // Custom event: GA4 has no standard remove_from_wishlist
        track("remove_from_wishlist", ecommerce());
    };

    const handleMoveToCart = () => {
        handleRemove();
        dispatch(cartActions.addItem(watch.slug));
        track("add_to_cart", ecommerce());
    };

    return (
        <Card variant="outlined" sx={{ borderRadius: 3, p: 1.5, height: "100%", display: "flex", flexDirection: "column" }}>
            <Link href={href}>
                <Box
                    sx={{
                        height: 200,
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
                        alt={watch.name}
                        sx={{ maxWidth: "80%", maxHeight: "85%", objectFit: "contain", mixBlendMode: "multiply" }}
                    />
                </Box>
            </Link>
            <Box flex={1} px={0.5} pt={1.5} pb={2}>
                <Typography
                    component={Link}
                    href={href}
                    variant="subtitle2"
                    color="primary.main"
                    fontWeight={700}
                    sx={{ textDecoration: "none", display: "block" }}
                >
                    {watch.name}
                </Typography>
                <Typography variant="caption" color={grey[600]}>
                    {watch.brand.toUpperCase()}
                </Typography>
                <Typography fontWeight={700} mt={0.5}>
                    ₹{watch.price}
                </Typography>
            </Box>
            <Stack direction="row" gap={1}>
                <Button
                    variant="contained"
                    fullWidth
                    disableElevation
                    startIcon={<ShoppingCartOutlinedIcon />}
                    onClick={handleMoveToCart}
                    sx={{ borderRadius: 2, fontWeight: 700 }}
                >
                    Move to cart
                </Button>
                <IconButton
                    aria-label={`Remove ${watch.name} from wishlist`}
                    onClick={handleRemove}
                    sx={{ border: 1, borderColor: grey[300], borderRadius: 2 }}
                >
                    <DeleteOutlineIcon />
                </IconButton>
            </Stack>
        </Card>
    );
};

export default WishlistCard;
