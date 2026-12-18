"use client";

import { Box, Typography, Stack, Button, Tabs, Tab, Grid, Divider } from "@mui/material";
import { Watches } from "@/store/watches";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import DescriptionTab from "./Tab/tab1"
import InfoTab from "./Tab/tab2"
import Product from "./product";
import { useDispatch, useSelector } from 'react-redux';
import { cartActions } from "@/store/cartSlice";
import { favoriteActions } from "@/store/favoriteSlice";
import { useState, useEffect, useRef, Fragment } from "react"
import toast from 'react-hot-toast';
import { showAddedToCart } from "@/lib/toast";
import { track } from "@/lib/track";
import { toGa4Item, getEcommerce } from "@/lib/ga4-items";
import { getWatchBySlug } from "@/store/watches";
import { FaHeart } from "react-icons/fa6";
import { CiHeart } from "react-icons/ci";

const ProductDetail = ({ name }) => {
    const item = Watches[name]["src"];
    const item1 = Watches[name];
    const [nav1, setNav1] = useState(999);
    const [activeTab, setActiveTab] = useState("description");

    const handleChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    const slug = item1.slug;
    const favoriteIds = useSelector((state) => state.favorite.ids);
    const isInFavorites = favoriteIds.includes(slug);
    const dispatch = useDispatch();

    const lastViewedSlug = useRef(null);
    useEffect(() => {
        // React Strict Mode runs effects twice in development; the ref stops a duplicate view_item.
        // It remembers the slug, so moving to another product still counts as a new view.
        if (lastViewedSlug.current === slug) return;
        lastViewedSlug.current = slug;
        track("view_item", getEcommerce([toGa4Item(getWatchBySlug(slug))]));
    }, [slug]);

    const handleAddToCart = () => {
        dispatch(cartActions.addItem(slug))
        showAddedToCart()
        track("add_to_cart", getEcommerce([toGa4Item(getWatchBySlug(slug))]))
    }

    const handleClickFavorite = () => {
        dispatch(favoriteActions.addItem(slug))
        track("add_to_wishlist", getEcommerce([toGa4Item(getWatchBySlug(slug))]))
    }

    const handleRemoveFavorite = () => {
        dispatch(favoriteActions.removeItem(slug))
        // Custom event: GA4 has no standard remove_from_wishlist
        track("remove_from_wishlist", getEcommerce([toGa4Item(getWatchBySlug(slug))]))
    }
    return (
        <div >
            <Grid container >
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                    <div style={{ width: "60%", height: "calc(100vh - 150px)", position: "relative", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                        {item && item?.map((db, idx) => (
                            <div key={idx} style={{ width: "35%", height: "100px", marginBottom: "20px", display: "flex", justifyContent: "center", alignItems: "center" }}>
                                <img src={db} alt={`${name} thumbnail ${idx + 1}`} onMouseOver={() => setNav1(idx)} value={idx} style={{ width: "80%", height: "100%", objectFit: "contain" }} />
                                <img src={db} alt={`${name} view ${idx + 1}`} style={{ display: `${nav1 === 999 ? "flex" : nav1 === idx ? "flex" : "none"}`, top: "0", left: "35%", width: "100%", position: "absolute", height: "100%", objectFit: "cover" }} />
                            </div>
                        ))}
                    </div>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }} mt={14} p={2}>
                    <Typography variant="h4" my={1} fontWeight={600}>{name}</Typography>
                    <Typography variant="h6" my={1} fontWeight={600} color="primary.main">{item1?.price} ₹</Typography>
                    <Typography fontWeight={600} my={1} color="grey.main">SKU: N/A</Typography>
                    <Typography component="div" display={"flex"} flexWrap={"wrap"} my={1} fontWeight={600} color="grey.main">CATEGORIES: {item1?.categories?.map((db, idx) => <Typography key={idx} fontWeight={600} color="grey.main" display={"flex"} >&nbsp;{db}</Typography>)}</Typography>
                    <Typography component="div" display={"flex"} flexWrap={"wrap"} my={1} fontWeight={600} color="grey.main">TAGS: {item1?.tags?.map((db, idx) => <Typography fontWeight={600} color="grey.main" display={"flex"} key={idx}>&nbsp;{db}</Typography>)}</Typography>
                    <Typography fontWeight={400} mt={4} mb={10} color="grey.main">{item1?.description}</Typography>
                    <Stack direction={"row"} gap={"3em"}>
                        <Button
                            variant='text'
                            disableRipple
                            sx={{
                                borderRadius: "0",
                                border: "1px solid #000000",
                                px: 2,
                                whiteSpace: "nowrap",
                                "&:hover": {
                                    color: "#fff",
                                    backgroundColor: "secondary.main",
                                },
                            }}
                            onClick={handleAddToCart}
                        >
                            <ShoppingCartOutlinedIcon sx={{ fontSize: { md: "1.5rem", sm: "1rem", xs: "1.5rem" } }} />
                            ADD TO CART
                        </Button>
                        <Button
                            variant='text'
                            disableRipple
                            sx={{
                                borderRadius: "0",
                                border: "1px solid #000000",
                                px: 2,
                                whiteSpace: "nowrap",
                                "&:hover": {
                                    color: "#fff",
                                    backgroundColor: "secondary.main",
                                },
                            }}
                            onClick={() => {
                                if (!isInFavorites) {
                                    handleClickFavorite();
                                    toast.success(`Successfully Added to Wishlist`);
                                } else {
                                    handleRemoveFavorite();
                                    toast.success(`Successfully remove item from Wishlist`);
                                }
                            }}
                        >

                            {isInFavorites ? <FaHeart fontSize={25} color="#ff0000" /> : <CiHeart fontSize={25} />}
                        </Button></Stack>
                </Grid>
            </Grid>



            <Tabs value={activeTab} onChange={handleChange} centered aria-label="basic tabs example">
                <Tab value="description" color="grey.main" label="DESCRIPTION" />
                <Tab value="info" color="grey.main" label="ADDITIONAL INFORMATION" />
                <Tab value="reviews" color="grey.main" label="REVIEW(1)" />
            </Tabs>
            {activeTab === "description" && <DescriptionTab />}
            {activeTab === "info" && (
                <InfoTab
                    brand={Watches[name]["brand"]}
                    manufacturer={Watches[name]["Manufacturer"]}
                    display={Watches[name]["Display"]}
                    color={Watches[name]["color"]}
                    strapMaterial={Watches[name]["Strap Material"]}
                    waterResistance={Watches[name]["Water Resistance"]}
                    movement={Watches[name]["Movement"]}
                    alarmClock={Watches[name]["Alarm Clock"]}
                />
            )}
            {/* {activeTab === "reviews" && <ReviewsTab name={item.toLowerCase()} />}  */}

            <Box>
                <Typography variant='h4' fontWeight={400} textAlign={"center"} sx={{ margin: "30px 0" }}>
                    RECOMMENDED WATCHES
                </Typography>

                <Grid container>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Product name="THE RUNWELL SPORT CHRONO SILVER" />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Product name={"DAPPER ROUND ANALOG"} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Product name={"ROUND ANALOG WHITE & BEE DIAL LADIES"} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Product name={"ROUND ANALOG WHITE DIAL LADIES"} />
                    </Grid>
                </Grid>

            </Box>
        </div>
    )
}

export default ProductDetail
