import React, { createContext, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Register from '../childcomponents/registercomponent/register';
import Login from '../childcomponents/logincomponent/login';
import Homepage from '../childcomponents/homecomponent/homepage';
import Orderdetails from '../childcomponents/order_component/orderdetails';
import Viewproduct from '../childcomponents/product_preview_component/viewproduct';


export const EditCartContext = createContext(null);

const Parent = () => {

    const [orders, setOrders] = useState(JSON.parse(localStorage.getItem("ordersdata")) || []);

    const [product, setProduct] = useState([{ title: "Non-Veg", price: 250, id: 1, image: "nonveg.webp", quantity: 1 }, { title: "Veg", price: 150, id: 2, image: "veg.jpg", quantity: 1 }, { title: "Treats", price: 300, id: 3, image: "treats.jpg", quantity: 1 }]);


    useEffect(() => {
        localStorage.setItem("productdata", JSON.stringify(product))
    }, [product])

    useEffect(() => {
        localStorage.setItem("ordersdata", JSON.stringify(orders))
    }, [orders])

    return (
        <>
            <BrowserRouter>
                <EditCartContext.Provider value={{ orders, setOrders }}>
                    <Routes>
                        <Route path='/' element={<Register />} />
                        <Route path='/login' element={<Login />} />
                        <Route path='/home' element={<Homepage />} />
                        <Route path='/product/:id' element={<Viewproduct />} />
                        <Route path='/orders' element={<Orderdetails />} />
                    </Routes>
                </EditCartContext.Provider>
            </BrowserRouter>

        </>
    );
}

export default Parent;
