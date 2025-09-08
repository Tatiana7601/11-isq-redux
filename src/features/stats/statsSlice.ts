import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

export interface StatsState{
    followers:number;
    following: number;
}

interface StatsPayload{
    statsType: keyof StatsInterface,
    sum: number
}



const  statsSlice = createSlice({
    name:'stats',
    initialState:{
        followers: 0,
        following: 0
    },
    reducers: {
        changeStats: {
            reducer:(state, action:PayloadAction<StatsPayload>) => {
                const res=state[action.payload.statsType] + action.payload.sum;
                state[action.payload.statsType] = res >= 0 ? res :0;

            },
            prepare:(StatsType:keyof StatsInterface,sum:number)=>({
                payload:{StatsType,sum}
            })
        }
    }
});

export const {changeStats} = statsSlice.actions;
export default statsSlice.reducer;

