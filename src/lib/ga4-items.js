import { getWatchBySlug } from "@/store/watches";

export const toGa4Item = (product, quantity = 1) => ({
    item_id: product.slug,
    item_name: product.name,
    item_brand: product.brand,
    item_category: product.categories[0],
    price: Number(product.price),
    quantity,
});

export const toGa4Items = (lines) =>
    lines.map((line) => toGa4Item(getWatchBySlug(line.id), line.quantity));

export const getEcommerce = (items) => ({
    currency: "INR",
    value: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    items,
});
