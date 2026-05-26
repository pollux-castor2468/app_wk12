import { create } from "zustand";


const useChatStore = create((set) => ({
    chat: [],
    updateChat: (newChat) => set((state) => ({
        chat: {...chat, newChat},
    }))
}));

export default useChatStore;