"use client";

import { Box, Button, Card, Grid, Typography } from "@mui/material";
import Link from "next/link";
import { useSelector } from "react-redux";
import WishlistCard from "@/component/WishlistCard";
import { getWatchBySlug } from "@/store/watches";

const Favorite = () => {
    const favoriteIds = useSelector((state) => state.favorite.ids);

    return (
        <Box p={{ xs: 2, sm: 3 }}>
            <Typography variant="h4" fontWeight={700} color="secondary.main">
                Wishlist
            </Typography>

            {favoriteIds.length === 0 ? (
                <Card variant="outlined" sx={{ p: 3, mt: 3, borderRadius: 3 }}>
                    <Typography color="grey.main" mb={2}>
                        No products were added to the wishlist.
                    </Typography>
                    <Button component={Link} href="/shop" variant="contained" disableElevation>
                        Browse watches
                    </Button>
                </Card>
            ) : (
                <>
                    <Typography color="grey.main" mb={2}>
                        {favoriteIds.length} {favoriteIds.length === 1 ? "item" : "items"}
                    </Typography>
                    <Grid container spacing={2}>
                        {favoriteIds.map((slug) => (
                            <Grid key={slug} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                                <WishlistCard watch={getWatchBySlug(slug)} />
                            </Grid>
                        ))}
                    </Grid>
                </>
            )}
        </Box>
    );
};

export default Favorite;
