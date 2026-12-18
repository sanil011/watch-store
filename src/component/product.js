"use client";

import { Typography, Button, Box, keyframes } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import { Watches } from "../store/watches";
import { useState, Fragment } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from 'react-redux';
import { cartActions } from "@/store/cartSlice";
import { favoriteActions } from "@/store/favoriteSlice";
import toast from 'react-hot-toast';
import { showAddedToCart } from "@/lib/toast";
import { track } from "@/lib/track";
import { toGa4Item, getEcommerce } from "@/lib/ga4-items";
import { getWatchBySlug } from "@/store/watches";
import { FaHeart } from "react-icons/fa6";
import { CiHeart } from "react-icons/ci";


const Product = ({ name }) => {
    const item = Watches[name];
    const slug = item.slug;
    const favoriteIds = useSelector((state) => state.favorite.ids);
    const isInFavorites = favoriteIds.includes(slug);
    const dispatch = useDispatch();
    const [show, setShow] = useState(false)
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

    const raise = keyframes`
  0% {
        opacity: 0;
        transform: translateY(-1.7rem);
    }

    100% {
        opacity: 1;
        transform: translateY(0);
    }
  `;
    const raise1 = keyframes`
       0% {
        opacity: 0;
        transform: translateY(1.7rem);
    }

    100% {
        opacity: 1;
        transform: translateY(0);
    }`
    return (
        <Box
            onMouseEnter={() => setShow(true)}
            onMouseLeave={() => setShow(false)}
            style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", padding: "5px 0 15px 0", alignItems: "center", position: "relative", border: ".2px solid grey", cursor: "pointer" }}>
            <Link href={`/product/${item.slug}`} style={{ width: "80%" }}>
                <img src={item.src[0]} alt={name} width={"100%"} />
            </Link>

            <Box sx={{ minHeight: 72, display: "flex", alignItems: "center", justifyContent: "center", mt: 1 }}>
                {!show && <Typography variant='body2'
                    color={"secondary.main"}
                    fontWeight={700}
                    sx={{
                        opacity: "0",
                        animation: `${raise} 200ms linear 1 forwards `,
                    }} textAlign={"center"}>
                    {name}
                    <br /> ₹{item?.price}
                </Typography>}

                {show && <Box

                    sx={{
                        display: "flex",
                        gap: "2em",
                        opacity: "0",
                        animation: `${raise1} 200ms linear 1 forwards`,

                    }}>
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
                    </Button>
                </Box>}
            </Box>

        </Box>
    )
}

export default Product