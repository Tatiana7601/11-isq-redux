import {configureStore} from "@reduxjs/toolkit";
import userSlice from "../features/user/userSlice.ts";
import statsSlice from "../features/stats/statsSlice.ts";


export const store = configureStore({
   reducer:{
      user: userSlice,
      stats: statsSlice
   }
})


