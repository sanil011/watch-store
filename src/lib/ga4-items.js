export const toGa4Item = (product, quantity = 1) => ({
    item_id: product.slug,
    item_name: product.name,
    item_brand: product.brand,
    item_category: product.categories[0],
    price: Number(product.price),
    quantity,
});
