"use client";

import { useState } from "react";
import { Box, Checkbox, FormControlLabel, FormGroup, Typography } from "@mui/material";

const CheckboxFilter = ({ title, options, onChange }) => {
    const [selected, setSelected] = useState([]);

    const handleToggle = (value) => {
        const next = selected.includes(value)
            ? selected.filter((item) => item !== value)
            : [...selected, value];
        setSelected(next);
        onChange(next);
    };

    return (
        <Box>
            <Typography variant="subtitle2" fontWeight={700} color="secondary.main" mb={0.5}>
                {title}
            </Typography>
            <FormGroup>
                {options.map((option) => (
                    <FormControlLabel
                        key={option}
                        control={
                            <Checkbox
                                size="small"
                                checked={selected.includes(option)}
                                onChange={() => handleToggle(option)}
                            />
                        }
                        label={
                            <Typography variant="body2" color="grey.main" fontWeight={600}>
                                {option}
                            </Typography>
                        }
                    />
                ))}
            </FormGroup>
        </Box>
    );
};

export default CheckboxFilter;
