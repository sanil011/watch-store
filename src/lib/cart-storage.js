import { getWatchBySlug } from "@/store/watches";

const KEY = "cart";

export const loadCart = () => {
    try {
        const items = JSON.parse(localStorage.getItem(KEY));
        if (!Array.isArray(items)) return [];
        return items.filter((item) => getWatchBySlug(item.id) && item.quantity > 0);
    } catch {
        return [];
    }
};

export const saveCart = (items) => {
    localStorage.setItem(KEY, JSON.stringify(items));
};
