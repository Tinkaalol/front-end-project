import { LOGIN, LOGOUT ,UPDATE_PROFILE} from "../actions/userActions";

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: null,
  profile:JSON.parse(localStorage.getItem("profile")) || {
    avatar:"",
    name:"",
    email:""
  }
};

export default function userReducer(state = initialState, action) {
  switch (action.type) {

    case LOGIN:
    const userData =action.payload.user || action.payload;
    const profile={
        name:userData.name || "",
        email:userData.email || "",
        avatar:userData.avatar || ""
    }
    localStorage.setItem("user",JSON.stringify(userData))
    localStorage.setItem("profile",JSON.stringify(profile))
      return {
        ...state,
        user: userData,
        token: action.payload.token || null,
        profile
      };

    case LOGOUT:
      localStorage.removeItem("user");
      return {
        ...state,
        user: null,
        token: null,
        favorites: []
      };

    
    case UPDATE_PROFILE:{
        const updatedProfile={
            ...state.profile,
            ...action.payload
        }
        localStorage.setItem("profile",JSON.stringify(updatedProfile))
        return{
            ...state,
            profile:updatedProfile
        }
    }

    default:
      return state;
  }

  
}