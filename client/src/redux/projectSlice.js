import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllProjects, createProject, updateProject, deleteProject } from "../services/projectService";

// Async thunks
export const fetchProjects = createAsyncThunk(
  "projects/fetchProjects",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAllProjects();
      return response;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch projects");
    }
  }
);

export const addProject = createAsyncThunk(
  "projects/addProject",
  async (projectData, { rejectWithValue }) => {
    try {
      const response = await createProject(projectData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to create project");
    }
  }
);

export const editProject = createAsyncThunk(
  "projects/editProject",
  async ({ id, projectData }, { rejectWithValue }) => {
    try {
      const response = await updateProject(id, projectData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to update project");
    }
  }
);

export const removeProject = createAsyncThunk(
  "projects/removeProject",
  async (id, { rejectWithValue }) => {
    try {
      await deleteProject(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to delete project");
    }
  }
);

const initialState = {
  projects: [],
  loading: false,
  error: null,
  currentPage: 1,
  searchTerm: "",
  filterStatus: "all",
  isInitialized: false,
};

const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Projects
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload;
        state.isInitialized = true;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add Project
      .addCase(addProject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addProject.fulfilled, (state, action) => {
        state.loading = false;
        state.projects.push(action.payload);
      })
      .addCase(addProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Edit Project
      .addCase(editProject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editProject.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.projects.findIndex(p => p.ProjectId === action.payload.ProjectId);
        if (index !== -1) {
          state.projects[index] = action.payload;
        }
      })
      .addCase(editProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Remove Project
      .addCase(removeProject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeProject.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = state.projects.filter(p => p.ProjectId !== action.payload);
      })
      .addCase(removeProject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCurrentPage, setSearchTerm, setFilterStatus, clearError } = projectSlice.actions;

export default projectSlice.reducer; 