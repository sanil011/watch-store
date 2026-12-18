"use client";

import { Backdrop, Stack, TextField, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

const SearchOverlay = ({ open, close }) => (
    <Backdrop
        open={open}
        sx={{
            justifyContent: "start",
            rowGap: "10rem",
            backgroundColor: "#1e2123eb",
            zIndex: "tooltip",
            flexDirection: "column",
            "& .MuiInput-root": {
                color: "white.main",
            },
            "& .MuiInputBase-root.MuiInput-root:before": {
                border: "none !important",
            },
            "& .MuiInputBase-root.MuiInput-root:after": {
                border: "none !important",
            },
        }}
    >
        <Stack
            width={"100%"}
            direction="row"
            justifyContent="end"
            mt={{
                md: "2rem",
                sm: "3rem",
                xs: "1rem",
            }}
        >
            <CloseIcon
                sx={{
                    cursor: "pointer",
                    color: "#fff !important",
                    fontSize: "2rem !important",
                    mr: {
                        md: "8rem",
                        sm: "3rem",
                        xs: "1rem",
                    },
                }}
                onClick={close}
            />
        </Stack>
        <Typography variant={"h4"} color={"#fff"} fontWeight={700} mt={15}>
            SEARCH
        </Typography>
        <Stack
            direction="row"
            borderBottom={1}
            borderColor={"#fbfbfb !important"}
            width={{
                md: "60%",
                sm: "80%",
                xs: "90%",
            }}
            justifyContent="space-between"
        >
            <TextField
                sx={{ width: "100%" }}
                color={"white"}
                variant="standard"
                placeholder="what are you looking for?"
            />
            <SearchIcon
                sx={{ cursor: "pointer", color: "#fff !important" }}
            />
        </Stack>
    </Backdrop>
);

export default SearchOverlay;
