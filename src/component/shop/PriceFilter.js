"use client";

import { useState } from "react";
import { Box, Button, Slider, Typography } from "@mui/material";

const MIN_PRICE = 75;
const MAX_PRICE = 500;

const PriceFilter = ({ onChange }) => {
    const [range, setRange] = useState([MIN_PRICE, MAX_PRICE]);

    return (
        <Box>
            <Typography variant="subtitle2" fontWeight={700} color="secondary.main">
                PRICE
            </Typography>
            <Box px={1}>
                <Slider
                    getAriaLabel={() => "Price range"}
                    value={range}
                    onChange={(event, newValue) => setRange(newValue)}
                    min={MIN_PRICE}
                    max={MAX_PRICE}
                    valueLabelDisplay="auto"
                />
            </Box>
            <Typography color="grey.main" variant="body2" fontWeight={600} mb={1.5}>
                ₹{range[0]} - ₹{range[1]}
            </Typography>
            <Button fullWidth variant="outlined" onClick={() => onChange(range)}>
                APPLY PRICE
            </Button>
        </Box>
    );
};

export default PriceFilter;
