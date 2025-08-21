import React, { useRef, useEffect, useState } from 'react'
import { useCart } from './ContextReducer';
import { useCartDispatch } from './ContextReducer';


export default function Card(props) {

  let dispatch = useCartDispatch();
  let data=useCart()
  let priceRef=useRef()
let options= props.options;
let priceOptions = Object.keys(options);

const [qty, setQty] = useState(1);
const [size, setSize] = useState("");
const handleAddtoCart = async () => {

  let food = []
  for (const item of data) {
    if (item.id === food._id) {
      food = item;

      break;
    }
  }


  // console.log(food)
  // console.log(new Date())
  if (food.length !== 0) {
    if (food.size === size) {
      await dispatch({ type: "UPDATE", id: props.food._id, price: finalPrice, qty: qty })
      return
    }
    else if (food.size !== size) {
      await dispatch({ type: "ADD", id: food._id, name: food.name, price: finalPrice, qty: qty, size: size, img: props.ImgSrc })
      //console.log("Size different so simply ADD one more to the list")
      return
    }
    return
  }

await dispatch({
  type: "ADD",
  id: props.foodName._id,
  name: props.foodName.name,
  price: options[size],
  qty: qty,
  size: size,
});
console.log(data);
}

let finalPrice=qty*parseInt(options[size]);
useEffect(() => {
  setSize(priceRef.current.value);
}, [props.foodName]);
  return (
    <div>
      <div>
        <div className="card mt-3 " style={{ width: "18rem", maxHeight: "360px" }}>
          <img src={props.foodName.img} className="card-img-top" alt="..."  style={{height:"150px",objectFit:"fill"}}/>
          <div className="card-body">
            <h5 className="card-title" >{props.foodName.name}</h5>
            {/* <p className="card-text">
              Some quick example text to build on the card title{" "}
            </p> */}
            <div className="container w-100">
              <select className="m-2 h-100  bg-success" onChange={(e) => { setQty(Number(e.target.value) )}}>
                {Array.from(Array(6), (e, i) => {
                  return (
                    <option key={i + 1} value={i + 1}>
                      {" "}
                      {i + 1}{" "}
                    </option>
                  );
                })}
              </select>

              <select className="m-2 h-100 bg-success rounded"  ref={priceRef} onChange={(e)=>{setSize(e.target.value)}}>
                {priceOptions.map((data) => {
                 return <option key={data} value={data}>
                  {data}
                </option>

                })}
              </select>

              <div className="d-inline h-100 fs-5"> 
                Rs {finalPrice}/-
                </div>
            </div>
            <hr> 
            </hr>
            <button className="btn btn-success justify-center ms-2" onClick={handleAddtoCart}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}


