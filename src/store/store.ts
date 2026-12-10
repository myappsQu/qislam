import { configureStore } from "@reduxjs/toolkit";
import readerReducer from "./readerSlice";

export function makeStore() {
  return configureStore({
    reducer: {
      reader: readerReducer,
    },
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
