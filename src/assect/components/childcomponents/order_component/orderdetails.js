// import React, { useContext } from 'react';
import { MdAddBox } from "react-icons/md";
import { FaSquareMinus } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa6";
import { EditCartContext } from "../../parentcomponent/parent";
import { useContext } from "react";




const Orderdetails = () => {

    const cartItems = useContext(EditCartContext)
    // console.log(cartItems);
    let totalorders = JSON.parse(localStorage.getItem("ordersdata")) || [];
    let productData = JSON.parse(localStorage.getItem("productdata")) || [];


    // increment function

    function incrementFun(productId) {
        // console.log(productId);


        let addQuantity = totalorders.map((v) => {

            return v.id === productId ? { ...v, quantity: v.quantity + 1 } : v

        })


        cartItems.setOrders(addQuantity)

        console.log(addQuantity);

        localStorage.setItem("ordersdata", JSON.stringify(addQuantity))

    }

    // decrement fun 

    function decrementFun(productId) {
        let addQuantity = totalorders.map((v) => {

            return v.id === productId ? { ...v, quantity: Math.max(1, v.quantity - 1) } : v

        })


        cartItems.setOrders(addQuantity)

        console.log(addQuantity);

        localStorage.setItem("ordersdata", JSON.stringify(addQuantity));
    }



    // delete function 

    function handleDelete(deleteId) {
        // console.log("deleted", deleteId);
        let remainingData = totalorders.filter((v) => {
            return v.id !== deleteId;
        })
        // delete agara data thavara bal data ela reminingdata la store aagum.
        // ipo orders ku update pana setorders la remining data ah push pani vtanum.
        cartItems.setOrders(remainingData)

        // ipo referesh panatha UI & localstorage update aagum  but referesh panama instant ah update aga nama localstorage ku reminingdata send pananum.  

        localStorage.setItem("ordersdata", JSON.stringify(remainingData))

        //    console.log(remainingData);


    }


    // TO SUM TOTAL COST IN ORDERS PAGE

        let grandTotal = totalorders.reduce((acc,cur)=>{ return acc+(cur.price*cur.quantity)},0)


   
    return (
        <>
            <h1>Your Orders... 🛒 </h1><br /><br />
            {

                totalorders.length === 0 ? (<center><h2>Your 🛍️ Is Empty....😰</h2></center>) : (
                     totalorders && totalorders.map((v, i) => {
                    let { title, price, image, quantity, id } = v;

                    return (
                        <>
                        <div id='productcontainer' key={i}>
                            <img id='img' src={require(`../../../images/${image}`)} alt="not found" />
                            <h3>{title}</h3>
                            <h3>price: ₹{price}</h3>
                            <div id='qty-container'>
                                <MdAddBox onClick={() => { incrementFun(id) }} />
                                <div>Qty:{quantity}</div>

                                <div>
                                    <FaSquareMinus onClick={() => { decrementFun(id) }} />
                                </div>
                                <FaTrash id='trash' onClick={() => { handleDelete(id) }} />
                            </div>

                             <h3>Total: ₹{(price * quantity)}</h3>
                        </div>
                        </>
                    )

                })
                )
               
            }
            <br /><br />
            <h2>Total Order Amount: ₹{grandTotal}</h2>
        </>
    );
}

export default Orderdetails;



// disable={quantity === 1}