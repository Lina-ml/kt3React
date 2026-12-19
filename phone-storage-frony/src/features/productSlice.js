
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Product from "../../../phone-store/src/models/Product";
const API_URL = "http://localhost:5000/api/product"

export const addProduct = createAsyncThunk(  // создание 
    "product",
    async (req, res)=> {
        if(!brand || !model || !title || !price || !description || !quantity || !storage || !color){
            alert("Заполните поля")
            return
        }
        
        const data = {
            brand,
            model,
            title,
            description,
            price,
            quantity,
            storage,
            color


        }
    
       
            try {
                const response = await fetch(`${API_URL}/addproduct`, {
                   method: "POST",
                   headers: {
                       'Content-Type': "application/json"
                   },
                   body: JSON.stringify({ brand, model, title, description,price,quantity, storage, color})
               })
               const result = await response.json()
               alert("товар успешно добавлен")
               if(!response.ok){
                   throw new Error("ошибка при добавление товара" + result.message)
               }
              
           } catch (error) {
               
           }

      
    }
   
)

export const  GetProduct =  createAsyncThunk(
  "prodcut",


  async (_, { getState, rejectWithValue }) => {
    try {
      const products = await  Product.find();
      res.status(200).json(products);
      if (!products) {
        return rejectWithValue("ошибка при получение товара");
      }

      const response = await fetch(`${API_URL}/getproducts`, {
        method: "GET",
        headers: { 'Content-Type': "application/json" },
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Невалидный токен");
      }

    
      return data;



  }catch(err){
    return rejectWithValue(err.message)
  }
}
)



const productSlice = createSlice({
  name: "profuct",
  initialState: {
    products: null,
    token: localStorage.getItem("token") || null,
    error: null,
    loading: false,
  },

  
  extraReducers: (builder) => {
    builder
      .addCase(product.pending, (state) => {
        //  состояние при регистрации (если в режиме ожидания)
        state.loading = true; //  то  мы изменяем состояние то что у нас идет загрузка
        state.error = null; //  и тут мы сбрасываем предудщ  ошибку если она была и если нет
      })
      .addCase(product.fulfilled, (state, action) => {
        state.loading = false; // ост загрузку так как режим ожидания закончился
        state.token = action.payload.token; // присваиваем токен из полученыных данных
        state.products = action.payload.products; // присваиваем данные пользователя  из полученных данных
      })
      .addCase(product.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.error;
      })
        
  },
});
export default productSlice.reducer;
