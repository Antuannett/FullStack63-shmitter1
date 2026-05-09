import {CHANGE_STATS} from "../actions/statsActions.js";

export const statsReducer = (stats, action) => {
    switch (action.type) {
        case CHANGE_STATS: {
            const res = stats[action.payload.statsType] + action.payload.sum;
            return {...stats, [action.payload.statsType]: res < 0 ? 0 : res};
        }
        default:
            return stats;
    }
}

export default statsReducer;