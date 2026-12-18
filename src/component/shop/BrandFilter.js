"use client";

import CheckboxFilter from "./CheckboxFilter";

const brands = ["CARTIER", "CASIO", "GUCCI", "SONATA", "TISSOT", "TOM FORD"];

const BrandFilter = ({ onChange }) => (
    <CheckboxFilter title="BRANDS" options={brands} onChange={onChange} />
);

export default BrandFilter;
