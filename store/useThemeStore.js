import { create } from "zustand";
import { white, orange, green } from "../colors/theme";

const useThemeStore = create((set) => ({
    modes: "white",  //目前有 white  orange  green
    updateTheme: (mode) => set({ modes: mode }),
}));

export default useThemeStore;