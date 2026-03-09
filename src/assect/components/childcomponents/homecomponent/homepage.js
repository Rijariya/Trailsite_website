import React from 'react';
import { useNavigate } from 'react-router-dom';

const Homepage = () => {

    let totalproducts = JSON.parse(localStorage.getItem("productdata"));

    console.log(totalproducts);

    let navigate = useNavigate();

    
    function handleView(productId){
        navigate(`/product/${productId}`)
    }


    return (
       <>
        <h1>welcome to our zepto</h1><br /><br />
        <div id='main-container'>
           
            {
                totalproducts && totalproducts.map((v, i) => {
                    // console.log(v);
                    let { title, price, image,id} = v;

                    return (
                        <>
                         <div id='container'>
                               <div id='product-container' key={i}>
                                <img id='img' src={require(`/src/assect/images/${image}`)} alt="not found" />
                                <h3>{title}</h3>
                                <h3>price: ₹{price}</h3>
                                <button id='btn' onClick={()=>{handleView(id)}}>View</button>
                            </div>
                         </div>
                        </>
                    )

                })

            }

        </div>
       </>
    );
}

export default Homepage;
