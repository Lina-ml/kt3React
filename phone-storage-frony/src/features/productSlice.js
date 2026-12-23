
import { createSlice, createAsyncThunk, isRejectedWithValue } from "@reduxjs/toolkit";
import Product from "../../../phone-store/src/models/Product";
// const API_URL = "http://localhost:5000/api/product"

// export const addProduct = createAsyncThunk(  // создание 
//     "product/addproduct",
//     async (req, res)=> {
//         if(!brand || !model || !title || !price || !description || !quantity || !storage || !color){
//             alert("Заполните поля")
//             return
//         }
        
//         const data = {
//             brand,
//             model,
//             title,
//             description,
//             price,
//             quantity,
//             storage,
//             color


//         }
    
       
//             try {
//                 const response = await fetch(`${API_URL}/addproduct`, {
//                    method: "POST",
//                    headers: {
//                        'Content-Type': "application/json"
//                    },
//                    body: JSON.stringify({ brand, model, title, description,price,quantity, storage, color})
//                })
//                const result = await response.json()
//                alert("товар успешно добавлен")
//                if(!response.ok){
//                    throw new Error("ошибка при добавление товара" + result.message)
//                }
              
//            } catch (error) {
               
//            }

      
//     }
   
// )

// export const  GetProduct =  createAsyncThunk(  //получение
//   "prodcut/getproducts",


//   async (_, { getState, rejectWithValue }) => { _ как пустота
//     try {
//       const products = await  Product.find();
//       res.status(200).json(products);
//       if (!products) {
//         return rejectWithValue("ошибка при получение товара");
//       }

//       const response = await fetch(`${API_URL}/getproducts`, {
//         method: "GET",
//         headers: { 'Content-Type': "application/json" },
//       });

//       const data = await response.json();
//       if (!response.ok) {
//         throw new Error(data.message || "Невалидный токен");
//       }

    
//       return data;



//   }catch(err){
//     return rejectWithValue(err.message)
//   }
// }
// )

// export const deleteProduct = createAsyncThunk( //  удаление
//   "products/deleteProduct",
//   async (id, { rejectWithValue }) => {
//     try {
//       const response = await fetch(`${API_URL}/deleteproduct/${id}`, {
//         method: "DELETE",
//       });

//       if (!response.ok) {
//         return rejectWithValue("Ошибка при удалении товара");
//       }

//       return id;
//     } catch (err) {
//       return rejectWithValue(err.message);
//     }
//   }
// );const productSlice = createSlice({
//   name: "product",
//   initialState: {
//     products: [],
//     token: localStorage.getItem("token") || null,
//     error: null,
//     loading: false,
//   },
//   reducers: {},

//   extraReducers: (builder) => {
//     builder
//       .addCase(product.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(product.fulfilled, (state, action) => {
//         state.loading = false;
//         state.token = action.payload.token;
//         state.products = action.payload.products;
//       })
//       .addCase(product.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload || action.error.message;
//       })
//       .addCase(deleteProduct.rejected, (state, action) => {
//         state.error = action.payload || action.error.message;
//       });
//   },
// });

// export default productSlice.reducer;


const API_URL = "http://localhost:5000/api/product"
export const fetchProducts = createAsyncThunk("producy/getproducts",
  async(_, {rejectWithValue})=>{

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
    return data
  }catch (error) {
  return rejectWithValue(err.message)
}

  }
)
const productSlice = createSlice({
  name: "product",
   initialState: {
  products: [],
     token: localStorage.getItem("token") || null,
     error: null,
    loading: false,
  },
 reducers: {},
 extraReducers:(builder)=>{
  builder
  .addCase(fetchProducts.pending, (state) =>{
state.loading = true;
  state.error = null;
  })
  .addCase(fetchProducts.fulfilled, (state, action)=>{
    state.loading = false;
    state.token = action.payload.token;
    state.products = action.payload.products;
  })
  .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
       })
      }
})
export default productSlice.reducer;