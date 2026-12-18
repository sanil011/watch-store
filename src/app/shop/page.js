"use client";

import { Typography, Grid, Box, Button, Card, Divider, Stack } from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import { useSelector, useDispatch } from 'react-redux';
import Product from "@/component/product";
import BrandFilter from "@/component/shop/BrandFilter";
import PriceFilter from "@/component/shop/PriceFilter";
import StrapFilter from "@/component/shop/StrapFilter";
import ColorFilter from "@/component/shop/ColorFilter";
import { filterActions } from "@/store/filterSlice";
import { useEffect, useState } from "react"
const Shop = () => {
    const { watches } = useSelector((state) => state.filter);
    const dispatch = useDispatch();
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        BRAND: [],
        PRICE: [],
        COLOR: [],
        STRAP: [],
    });

    const onBrandsChange = (brandsFilter) => {
        setFilters(
            (prev) =>
            (prev = {
                ...prev,
                BRAND: brandsFilter,
            })
        );
    };
    const onPriceChange = (priceFilters) => {
        setFilters(
            (prev) =>
            (prev = {
                ...prev,
                PRICE: priceFilters,
            })
        );
    };
    const onColorChange = (colorsFilter) => {
        setFilters(
            (prev) =>
            (prev = {
                ...prev,
                COLOR: colorsFilter,
            })
        );
    };
    const onStrapChange = (strapFilter) => {
        setFilters(
            (prev) =>
            (prev = {
                ...prev,
                STRAP: strapFilter,
            })
        );
    };
    useEffect(() => {
        dispatch(filterActions.brand(filters.BRAND));
        dispatch(filterActions.color(filters.COLOR));
        dispatch(filterActions.price(filters.PRICE));
        dispatch(filterActions.strap(filters.STRAP));
        dispatch(filterActions.filter())
    }, [filters])

    return (
        <Box p={{ xs: 2, md: 3 }}>
            <Typography mb={3} fontWeight={700} variant="h4" textAlign="center">
                MEN&lsquo;S WATCHES
            </Typography>

            <Button
                variant="outlined"
                startIcon={<FilterListIcon />}
                onClick={() => setShowFilters((prev) => !prev)}
                sx={{ display: { md: "none" }, mb: 2 }}
            >
                {showFilters ? "Hide filters" : "Show filters"}
            </Button>

            <Stack direction={{ xs: "column", md: "row" }} gap={3} alignItems="flex-start">
                <Card
                    variant="outlined"
                    sx={{
                        display: { xs: showFilters ? "block" : "none", md: "block" },
                        width: { xs: "100%", md: 260 },
                        flexShrink: 0,
                        p: 2.5,
                        borderRadius: 3,
                        position: { md: "sticky" },
                        top: { md: 120 },
                        maxHeight: { md: "calc(100vh - 140px)" },
                        overflowY: "auto",
                    }}
                >
                    <Stack spacing={2.5} divider={<Divider flexItem />}>
                        <BrandFilter onChange={onBrandsChange} />
                        <PriceFilter onChange={onPriceChange} />
                        <StrapFilter onChange={onStrapChange} />
                        <ColorFilter onChange={onColorChange} />
                    </Stack>
                </Card>

                <Grid container flex={1} minWidth={0} width="100%">
                    {watches.map((db) => (
                        <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={db}>
                            <Product name={db} />
                        </Grid>
                    ))}
                </Grid>
            </Stack>
        </Box>
    )
}

export default Shop


