import { useState } from "react";

const ShoppingCart = () => {

    const [products, setProducts] = useState([]);

    const [productName, setProductName] = useState("");

    const [productPrice, setProductPrice] = useState("");

  

    const handleAddproduct = () => {

        if (productName.trim() !== "" && productPrice.trim() !== "") {

            const newProduct = {
                name: productName,
                price: parseFloat(productPrice),
                quantity: 1,
                id: Date.now()


            }


            setProducts([...products, newProduct]);

            setProductPrice("");
            setProductName("")
            
           

            
            
        }

      
        
    }

      const removeProduct = (id) => {

        const updatedProducts = products.filter(product => product.id !== id)

        setProducts(updatedProducts)

            

        }


        const increaseQuantity = (id) => {

            const updatedProducts = products.map(product => 

                product.id === id ?  {...product, quantity : product.quantity  + 1}: product


            )

            setProducts (updatedProducts)

           
        }

        

        const decreaseQuantity = (id) => {
            const updatedProducts = products.map(product => (
                product.id === id && product.quantity >1 ? {...product, quantity: product.quantity -1}: product
            ))

            setProducts(updatedProducts);
            

        }

        const totalPrice = products.reduce((total , product)=> total + product.price *product.quantity,0)


    return (

        <div>
            <h2>Simple Shopping Cart</h2>

            <div>
                <h3>Add a product</h3>

                <input type="text"
                    placeholder="Product Name" 
                    onChange={(e)=> setProductName(e.target.value)}
                    value={productName}
                    />

                <input type="number"
                    placeholder="Price" 
                    min = "0"
                    onChange={(e)=> setProductPrice(e.target.value)}
                    value={productPrice}/>

                <button onClick={handleAddproduct}>Add Cart</button>
            </div>

            {
                products.length > 0 ? (

                    <div>

                        <h3>Product in cart</h3>

                        <ul>

                            {
                                products.map(product => (

                                    <li key={product.id}>
                                        <strong>{product.name}</strong> - ${product.price.toFixed(2)}


                                        <div>
                                            Quantity: 
                                            <button onClick={()=> decreaseQuantity(product.id)}>-</button>
                                            {product.quantity}
                                            <button onClick={()=> increaseQuantity(product.id)} >+</button>
                                            
                                            
                                
                                        </div>
                                        <button onClick={()=>removeProduct(product.id)}>Remove</button>
                                    </li>
                                ))
                            }
                        </ul>

                        Total Price: ${totalPrice}


                    </div>


                ) : <p>This cart is empty</p>
            }
        </div>
    )
}

export default ShoppingCart;