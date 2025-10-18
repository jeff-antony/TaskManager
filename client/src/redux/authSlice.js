import { createSlice } from "@reduxjs/toolkit";

const getInitialUser = () => {
  try {
    const userInfo = localStorage.getItem('userInfo');
    return userInfo ? JSON.parse(userInfo) : null;
  } catch (error) {
    console.error('Error parsing user info from localStorage:', error);
    localStorage.removeItem('userInfo'); // Clear invalid data
    return null;
  }
};

const initialState = {
    user: getInitialUser(),
    isSidebarOpen: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            state.user = action.payload;
            try {
                localStorage.setItem("userInfo", JSON.stringify(action.payload));
            } catch (error) {
                console.error('Error saving user info to localStorage:', error);
            }
        },
        logout: (state) => {
            state.user = null;
            state.isSidebarOpen = false;
            // Clear all auth-related data from localStorage
            localStorage.removeItem("userInfo");
            localStorage.removeItem("token");
            // Clear any other auth-related items if they exist
            Object.keys(localStorage).forEach(key => {
                if (key.startsWith('auth_')) {
                    localStorage.removeItem(key);
                }
            });
        },
        setOpenSidebar: (state, action) => {
            state.isSidebarOpen = action.payload;
        }  
    }
});

export const { setCredentials, logout, setOpenSidebar } = authSlice.actions;

export default authSlice.reducer;