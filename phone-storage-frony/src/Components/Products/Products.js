
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { fetchProducts } from "../../features/productSlice";
function Products(){
    const dispatch =  useDispatch()
    const {products, loading, error} = useSelector((state)=>{
        state.products
    })
    return (
        <>
        
        </>
    )
}
export default Products