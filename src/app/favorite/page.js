"use client";

import {
    Typography,
    Button,
    Box,
    Card,
    CardMedia,
    Stack,
    CardContent,
    Rating,
    CardActions,
    Grid
} from "@mui/material";
import { grey } from "@mui/material/colors";
import { useSelector, useDispatch } from 'react-redux';
import CloseIcon from "@mui/icons-material/Close";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { favoriteActions } from "@/store/favoriteSlice";
import { cartActions } from "@/store/cartSlice";
import { getWatchBySlug } from "@/store/watches";
const Favorite = () => {
    const favoriteIds = useSelector((state) => state.favorite.ids);
    const dispatch = useDispatch();
    return (
        <Box>
            <Typography variant="h4" fontWeight={600} m={3}>Wishlist</Typography>
            <Grid container >

                {favoriteIds.length === 0 ? <Typography
                    variant="h6"
                    color={"secondary.main"}
                    fontWeight={600}
                    mt={2}
                    pl={3}
                >
                    No products were added to the wishlist.
                </Typography> :
                    favoriteIds.map((slug) => {
                        const watch = getWatchBySlug(slug);
                        return (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={slug} p={1}>
                            <Card
                                sx={{
                                    "&:hover": {
                                        boxShadow: "0 4px 25px 0 rgb(34 41 47 / 25%)",
                                    },
                                }}
                            >
                                <CardMedia
                                    component={"img"}
                                    alt={watch.name}
                                    sx={{
                                        width: 150,
                                        mx: "auto",
                                    }}
                                    image={watch.src[0]}
                                />
                                <CardContent>
                                    <Stack direction={"row"} justifyContent={"space-between"}>
                                        <Rating
                                            value={Math.ceil(Math.random() * 5)}
                                            readOnly
                                            size="small"
                                        />
                                        <Typography
                                            variant="body1"
                                            color={"secondary.main"}
                                            fontWeight={600}
                                        >
                                            ₹{watch.price}
                                        </Typography>
                                    </Stack>
                                    <Typography
                                        variant="subtitle2"
                                        color={"primary.main"}
                                        overflow={"hidden"}
                                        textOverflow={"ellipsis"}
                                        whiteSpace={"nowrap"}
                                    >
                                        {watch.name}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        color={"grey.main"}
                                        overflow={"hidden"}
                                        textOverflow={"ellipsis"}
                                        whiteSpace={"nowrap"}
                                        fontSize={"0.6rem"}
                                    >
                                        TAGS: {watch.tags.join(", ")}
                                    </Typography>
                                </CardContent>

                                <CardActions
                                    sx={{
                                        flexDirection: {
                                            sm: "column",
                                            xs: "row",
                                        },
                                        p: 0,
                                    }}
                                >
                                    <Button
                                        disableRipple
                                        variant="text"
                                        color="secondary"
                                        sx={{
                                            opacity: 0.7,
                                            bgcolor: `${grey[100]} !important`,
                                            width: "100%",
                                            columnGap: "0.5rem",
                                            borderRadius: {
                                                sm: "4px",
                                                xs: 0,
                                            },
                                        }}
                                        onClick={() =>
                                        { dispatch(favoriteActions.removeItem(slug));}
                                        }
                                    >
                                        <CloseIcon
                                            sx={{
                                                fontSize: "1rem",
                                            }}
                                        />
                                        Remove
                                    </Button>
                                    <Button
                                                                        variant="outlined"
                                        color="white"
                                        sx={{
                                            bgcolor: "primary.main",
                                            width: "100%",
                                            ml: `${0} !important`,
                                            border: 1,
                                            borderColor: "primary.main",
                                            borderRadius: {
                                                sm: "4px",
                                                xs: 0,
                                            },
                                            "&:hover": {
                                                bgcolor: "primary.main",
                                                border: 1,
                                                borderColor: "primary.main",
                                            },
                                        }}
                                        onClick={() => {
                                            dispatch(favoriteActions.removeItem(slug));
                                            dispatch(cartActions.addItem(slug))
                                        }}
                                    >
                                        <ShoppingCartOutlinedIcon /> Move to cart
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                        );
                    })}
            </Grid>
        </Box>
    )
}

export default Favorite
