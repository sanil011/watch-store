"use client";

import CheckboxFilter from "./CheckboxFilter";

const colors = ["BLACK", "BLUE", "BROWN", "GOLD", "SILVER"];

const ColorFilter = ({ onChange }) => (
    <CheckboxFilter title="COLOR" options={colors} onChange={onChange} />
);

export default ColorFilter;
