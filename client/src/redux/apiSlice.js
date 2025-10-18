import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

import { API_URL } from "../config/ApiConfig";


const baseQuery = fetchBaseQuery({ baseUrl: API_URL});


export const apiSlice = createApi ({
    baseQuery,
    tagTypes: [],
    endpoints: (builder) => ({}),
});