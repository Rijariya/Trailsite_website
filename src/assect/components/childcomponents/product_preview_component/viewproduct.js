import { useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { EditCartContext } from '../../parentcomponent/parent';
import { IoHome } from "react-icons/io5";

import React from 'react';

const Viewproduct = () => {

     let navigate = useNavigate();


  const cartItems = useContext(EditCartContext)
  console.log(cartItems);

// cartstorage la object ah values store aagittu iruku
// {
//     orders:[]
//     setOrders:fun(){}
// }

function handleAddItems(productId){
    // console.log(productId);

    let newCartItem =  totalproducts.find((v)=>{
        return v.id === productId
    })

     if(cartItems.orders.some((v)=>{return v.id === newCartItem.id})){

             alert("already added in you'r cart ")
            return; 

     }


// y we use cartItems.orders here mean cart and setcart both are taken from usecontext adhula 2yume object kula kuduthu irukom atha tha inga item nu variable name potu vangi irukom 
// so object  kula iruka setcart use pananum na . vechu vanganum .
    cartItems.setOrders([...cartItems.orders,newCartItem])
    // console.log(newCartItem);

        // cartItems.setOrders([...cartItems.orders,newCartItem]) inga y array ahh pass panrom na apo tha adhu already iruka [ ] kula add aagum 
        // { } object ahh pass pana adhu already iruka array va thukitu object ahh change agirum apo next next object vara apo add agama new object matum dha display aagum
        // ...cartItems.orders nu pota already array kula ena store agi iruko adhaa inga vangi vechukum + newCartItem new value ah adhula join panika soli push panra process tha idhu
        //  [{old}, {new} , {etc...}] 
    }



    
    


    let totalproducts = JSON.parse(localStorage.getItem("productdata"));

    // console.log(totalproducts);

    // useParams is used for take an id from our port link and use it in code, ex:http://localhost:3000/product/1 the last 1 is the id
    let {id} = useParams()
    // console.log(id);

    let findProduct = totalproducts.filter((v)=>{

        return v.id === +id

    })

    // console.log(findProduct);
    


    return (
        <>
            <h1>This is View Product Component</h1>

       {
                findProduct && findProduct.map((v, i) => {
                    // console.log(v);
                    let { title, price, image,id} = v;

                    return (
                        <>
                            <div id='productcontainer' key={i}>
                                <img id='img' src={require(`/src/assect/images/${image}`)} alt="not found" />
                                <h3>{title}</h3>
                                <h3>price: ₹{price}</h3>
                                <button id='addcart-btn' onClick={()=>{handleAddItems(id)}} >Add to Cart</button>
                                <button id='viewcart-btn' onClick={()=>{navigate(`/orders`)}}>ViewCart</button>
                                <IoHome id='home-icon' onClick={()=>{navigate(`/home`)}} />
                            </div>
                            
                        </>
                    )

                })

            }

        </>
    );
}

export default Viewproduct;
