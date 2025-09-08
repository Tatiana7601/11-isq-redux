import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

export interface StatsState{
    followers:number;
    following: number;
}

const initialState: StatsState = {
    followers: 0,
    following: 0
};

interface ChangeStatsPayload{
    statsType: keyof StatsState;
    sum: number;
}

const  statsSlice = createSlice({
    name:'stats',
    initialState,
    reducers: {
        changeStats: (state, action: PayloadAction<ChangeStatsPayload>) => {
            const { statsType, sum } = action.payload;
            state[statsType] = Math.max(0, state[statsType] + sum);
        },
    },
});

export const {changeStats} = statsSlice.actions;
export default statsSlice.reducer;

