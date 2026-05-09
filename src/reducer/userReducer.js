import {CHANGE_AVATAR, CHANGE_NAME} from "../actions/userActions.js";

export const userReducer = (user, action) => {
    switch (action.type) {
        case CHANGE_AVATAR:
            return {...user, avatar: action.payload || user.avatar};
        case CHANGE_NAME:
            return {...user, name: action.payload || user.name};
        default:
            return user;
    }
}

export default userReducer;