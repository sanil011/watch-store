"use client";

import CheckboxFilter from "./CheckboxFilter";

const straps = ["ALUMINUM", "BLACK CROCODILE", "BROWN CROCODILE", "CALF LEATHER"];

const StrapFilter = ({ onChange }) => (
    <CheckboxFilter title="STRAP" options={straps} onChange={onChange} />
);

export default StrapFilter;
