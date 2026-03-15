import axios from "axios";
import { create } from "zustand";
let url = "https://696620f9f6de16bde44c4f76.mockapi.io/users";
export const todoStore = create((set, get) => ({
  data: [],
  getData: async () => {
    try {
      const { data } = await axios.get(url);
      set((state: { data: [] }) => (state.data = data));
    } catch (error) {}
  },

  deleteData: async (id: number) => {
    try {
      await axios.delete(`${url}/${id}`);
      get().getData();
    } catch (error) {}
  },
  addData: async (user: any) => {
    try {
      await axios.post(url, user);
      get().getData();
    } catch (error) {}
  },
  editData: async (id: number, user: any) => {
    try {
      await axios.put(`${url}/${id}`, user);
      get().getData();
    } catch (error) {}
  },
  searchData:async(name)=>{
    try {
        const {data}=await axios.get(`${url}?name=${name}`)
        set((state: { data: [] }) => (state.data = data));
    } catch (error) {
        console.error(error);
        
    }
  }
}));
