import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type User } from "@/types";


// Define the shape of the ui
interface userState {
  isCreateModalOpen: boolean ;    // Controls Create User

  isEditModalOpen: boolean; // controls edit user model
  selectedUser: User | null; // currently selected user

  isloading: boolean ;//General loading state
  error: string | null;
}


const initialState: userState = {
  isCreateModalOpen: false,
  isEditModalOpen: false,
  selectedUser: null,
  isloading: false,
  error: null,
}


const userState = createSlice({
  name: 'user',
  initialState,
  reducers: {

    // Open the create user model
    openCreateModal: (state) => {
      state.isCreateModalOpen = true;

    },

    //close the create user model
    closeCreateModal : (state) => {
      state.isCreateModalOpen = false;
    },
    
    openEditModal: (state, action: PayloadAction<User>) => {
      state.isEditModalOpen = true;
      state.selectedUser = action.payload;
    },

    closeEditModal: (state) => {
      state.isEditModalOpen = false;
      state.selectedUser = null;
    },

    setloading: (state, action:PayloadAction<boolean>) => {
      state.isloading = action.payload;
    },


    setError: (state, action:PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },

})

export const {
  openCreateModal,
  closeCreateModal,
  openEditModal,
  closeEditModal,
  setloading,
  setError,
} = userState.actions;

export default userState.reducer