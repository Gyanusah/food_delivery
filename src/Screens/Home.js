
import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
//import Carousel from "../Components/Carousel";
//import { assets } from '../assets/assets'
import Footer from "../Components/Footer";
import Card from "../Components/Card";

export default function Home() {
  const [search, setSearch] = useState(" ");
  const [FoodItem, setData] = useState([]);
  const [foodCat, setFood] = useState([]);

  const loadData = async () => {
    let response = await fetch("http://localhost:5000/api/displayfood", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    response = await response.json();

    setData(response[0]);
    setFood(response[1]);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <Navbar />


      <div id="carouselExampleFade" className="carousel slide carousel-fade" data-bs-ride="carousel" style={{ objectFit: "contain !important" }}>
        <div className="carousel-inner" id="carousel">
          <div className="carousel-caption" style={{ zIndex: "10" }}>
            <div className="d-flex justify-content-center">
              <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"
                value={search} onChange={(e) => { setSearch(e.target.value) }} />
              <button className="btn btn-outline-success" type="submit">Search</button>
            </div>

          </div>
          <div className="carousel-item active">
            <img src="https://media.istockphoto.com/id/2206210783/photo/large-group-of-raw-food-for-a-well-balanced-diet-includes-carbohydrates-proteins-and-dietary.webp?a=1&b=1&s=612x612&w=0&k=20&c=6ia0VqqWw8v0v8REnmfculgs9ynjoMMSScNVi0WxX0Y=" className="d-block w-100" style={{ filter: "brightness(30%)" }} alt="..." />

          </div>
          <div className="carousel-item">
            <img src="https://www.foodiesfeed.com/wp-content/uploads/2023/05/juicy-cheeseburger.jpg.webp" className="d-block w-100" style={{ filter: "brightness(30%)" }} alt="..." />
          </div>
          <div className="carousel-item">
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D" className="d-block w-100" style={{ filter: "brightness(30%)" }} alt="..." />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>







      <div className="container">
        {foodCat.length > 0 ? (
          foodCat.map((data) => (
            <div key={data._id} className=" row mb-3">
              <div className="fs-3 m-3">{data.CategoryName}</div>
              <hr />
              <div className="row g-3 ">
                {FoodItem.length > 0 ? (
                  FoodItem.filter(
                    (item) => (item.CategoryName === data.CategoryName)
                      && (item.name.toLowerCase().includes(search.toLocaleLowerCase())))
                    .map((item) => (
                      <div key={item._id}
                        className="col-12 col-md-6 col-lg-3 " >
                        <Card foodName={item}
                          options={item.options[0]}
                        //imgSrc={item.img}
                        ></Card>
                      </div>
                    ))
                ) : (
                  <div>No such Data food</div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div>Loading...</div>
        )}
      </div>
      <Footer />
    </div>
  );
}

