import toast from "react-hot-toast";

let lastAddedToastId;

export const showAddedToCart = () => {
    if (lastAddedToastId) toast.remove(lastAddedToastId);
    lastAddedToastId = toast.success("Added to cart");
};
