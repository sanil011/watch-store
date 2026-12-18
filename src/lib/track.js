export const track = (eventName, ecommerce) => {
    if (typeof window === "undefined") return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ ecommerce: null });

    const event_id = eventName === "purchase" ? ecommerce.transaction_id : crypto.randomUUID();
    window.dataLayer.push({ event: eventName, event_id, ecommerce });
};
