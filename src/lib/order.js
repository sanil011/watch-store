export const SHIPPING = 20;

const STORAGE_KEY = "orders";

export const getOrders = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
};

export const getOrder = (id) => getOrders().find((order) => order.id === id) || null;

export const saveOrder = (order) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...getOrders(), order]));
};

export const markTracked = (orderId) => {
    const orders = getOrders().map((order) =>
        order.id === orderId ? { ...order, tracked: true } : order
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
};
