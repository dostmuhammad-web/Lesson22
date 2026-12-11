import { useEffect } from "react";
import "./App.css"
import { useState } from "react";
import axios from "axios";

<button>Hammasini o'chirish</button>

function App() {
let [products, setProducts] = useState([])

// fetch("https://fakestoreapi.com/products")
// .then((res) => res.json())
// .then((data) => console.log(data.products));
// .catch(() => {});
  


useEffect(() => {
  axios
  .get("https://dummyjson.com/products")
  .then((data) => setProducts(data.data.products));
}, []);

function deleteProduct(id) {
  console.log(id);
  axios.delete(`https://dummyjson.com/products${id}`)
  setProducts(products.filter((product) => product.id !== id)); 
  
}

function deleteall(id) {
  axios.delete(`https://dummyjson.com/products`)
  setProducts(products.filter((product) => product.id == id));

}

  return (

  <div className="App container">
<div className="products____navbar">
    {products.length ? <h1>Salom👋 Productlarni tanlang</h1> : <h1>Productlar qolmadi 🙁</h1> } 

    <button onClick={() => deleteall(deleteall.id)} >⨠ Hammasini o'chirish </button>
 </div>  



      <div className="products">

    {products.map((product)=> {
      return(
        <div key={product.id} className="products__card">
          <img src={product.thumbnail} alt="" />
          <h1>{product.title}</h1>
          <p>{product.description.slice(0,60)}</p>
          <p>{product.price}</p>
          <button onClick={() => deleteProduct(product.id)}>Delete</button>
                  </div>

      
      )
    
   }) }
           </div>
  </div>
  )
} 


export default App;