"use client";

import Link from "next/link";
import { Button, Card, Divider, Stack, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { SHIPPING } from "@/lib/order";

const Row = ({ label, value, bold }) => (
    <Stack direction="row" justifyContent="space-between" alignItems="baseline">
        <Typography fontWeight={bold ? 700 : 500} color={bold ? "secondary.main" : "grey.main"}>
            {label}
        </Typography>
        <Typography fontWeight={bold ? 700 : 600} fontSize={bold ? "1.5rem" : "1rem"}>
            ₹{value}
        </Typography>
    </Stack>
);

const CartSummary = ({ subtotal, onPurchase }) => (
    <Card variant="outlined" sx={{ p: 3, borderRadius: 3, position: "sticky", top: 16 }}>
        <Typography variant="h6" fontWeight={700} mb={2}>
            Order summary
        </Typography>
        <Stack spacing={1.5}>
            <Row label="Subtotal" value={subtotal} />
            <Row label="Shipping" value={SHIPPING} />
            <Divider />
            <Row label="Total (incl. taxes)" value={subtotal + SHIPPING} bold />
        </Stack>
        <Button
            variant="contained"
            fullWidth
            disableElevation
            onClick={onPurchase}
            sx={{ mt: 3, py: 1.25, borderRadius: 2, fontWeight: 700 }}
        >
            Purchase
        </Button>
        <Button
            component={Link}
            href="/shop"
            startIcon={<ArrowBackIcon />}
            sx={{ mt: 1.5, fontWeight: 600 }}
        >
            Continue shopping
        </Button>
    </Card>
);

export default CartSummary;

/*
Card form (disabled, it was a fake form). To bring it back, render it inside CartSummary
and import TextField, IconButton, PaypalIcon, MasterCardIcon, VisAIcon, AmericanExpressIcon
from "@/component/Cart/..." and keep a useState("paypal") for the selected card.
                                    <Typography variant="body2" color={"#fff"} pl={0.9}>
                                        Card Type
                                    </Typography>
                                    <Stack
                                        direction={"row"}
                                        sx={{
                                            "& svg": {
                                                bgcolor: "#fff",
                                            },
                                        }}
                                    >
                                        <IconButton
                                            sx={{
                                                height: "47.98px",
                                                backgroundColor: card === "paypal" && "#00000029",
                                                "&:hover": {
                                                    backgroundColor: card === "paypal" && "#00000029",
                                                },
                                            }}
                                            onClick={() => setCard("paypal")}
                                        >
                                            <PaypalIcon />
                                        </IconButton>
                                        <IconButton
                                            sx={{
                                                height: "47.98px",
                                                backgroundColor: card === "masterCard" && "#00000029",
                                                "&:hover": {
                                                    backgroundColor: card === "masterCard" && "#00000029",
                                                },
                                            }}
                                            onClick={() => setCard("masterCard")}
                                        >
                                            <MasterCardIcon />
                                        </IconButton>
                                        <IconButton
                                            sx={{
                                                height: "47.98px",
                                                backgroundColor:
                                                    card === "americanExpress" && "#00000029",
                                                "&:hover": {
                                                    backgroundColor:
                                                        card === "americanExpress" && "#00000029",
                                                },
                                            }}
                                            onClick={() => setCard("americanExpress")}
                                        >
                                            <AmericanExpressIcon />
                                        </IconButton>
                                        <IconButton
                                            sx={{
                                                height: "47.98px",
                                                backgroundColor: card === "visa" && "#00000029",
                                                "&:hover": {
                                                    backgroundColor: card === "visa" && "#00000029",
                                                },
                                            }}
                                            onClick={() => setCard("visa")}
                                        >
                                            <VisAIcon />
                                        </IconButton>
                                    </Stack>
                                    <Stack
                                        direction={"row"}
                                        flexWrap={"wrap"}
                                        rowGap={"2rem"}
                                        columnGap={"2rem"}
                                        mt={3}
                                        sx={{
                                            "& .MuiInputLabel-root": {
                                                color: "white.main",
                                            },
                                            "& fieldset": {
                                                borderColor: "#fbfbfb !important",
                                            },
                                            "& .MuiInputBase-input.MuiOutlinedInput-input": {
                                                color: "#fbfbfb !important",
                                            },
                                        }}
                                    >
                                        <TextField
                                            color="white"
                                            sx={{
                                                width: "100%",
                                            }}
                                            label="cardHolder's name"
                                            variant="outlined"
                                            placeholder="cardHolder's name"
                                        />

                                        <TextField
                                            color="white"
                                            sx={{
                                                width: "100%",
                                            }}
                                            label="Card Number"
                                            variant="outlined"
                                            placeholder="1234 5678 9012 3456"
                                        />

                                        <TextField
                                            color="white"
                                            sx={{
                                                width: "calc(50% - 1rem)",
                                            }}
                                            label="Expiration"
                                            variant="outlined"
                                            placeholder="MM/YYYY"
                                        />
                                        <TextField
                                            color="white"
                                            sx={{
                                                width: "calc(50% - 1rem)",
                                            }}
                                            label="CVC"
                                            variant="outlined"
                                            placeholder="&#9679;&#9679;&#9679;"
                                        />
                                        <Divider
                                            sx={{
                                                width: "100%",
                                                borderColor: "#ffffff70 !important",
                                            }}
                                        />
                                    </Stack>
                                    */
