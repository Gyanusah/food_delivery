

import React, { useEffect, useState } from 'react'
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';

export default function MyOrder(props) {
    const [orderData, setOrderData] = useState(null);

    const fetchMyOrder = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/MyOrderData", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: localStorage.getItem('userEmail')
                })
            });

            const response = await res.json();
            console.log("Fetched orders:", response);

            // save directly the backend object
            setOrderData(response.orderData || null);
        } catch (err) {
            console.error("Error fetching orders:", err);
        }
    };

    useEffect(() => {
        fetchMyOrder();
    }, []);

    // 🔒 protect against null
    if (!orderData || !orderData.order_data) {
        return (
            <div>
                <Navbar />
                <div className="container">
                    <h3 className="mt-5">No orders found.</h3>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div>
            <Navbar />

            <div className="container">
                <div className="row">
                    {orderData.order_data.slice(0).reverse().map((order, i) => (
                        <div key={i}>
                            <h5 className="mt-4">{order[0].Order_date}</h5>
                            <hr />
                            <div className="row">
                                {order.map((item, j) => (
                                    <div className="col-12 col-md-6 col-lg-3" key={j}>
                                        <div className="card mt-3" style={{ width: "16rem", maxHeight: "360px" }}>
                                            <img src={item._img} className="card-img-top" alt="..." style={{ height: "120px", objectFit: "fill" }} />
                                            <div className="card-body">
                                                <h5 className="card-title">{item.name}</h5>
                                                <div className="container w-100 p-0" style={{ height: "38px" }}>
                                                    <span className="m-1">{item.qty}</span>
                                                    <span className="m-1">{item.size}</span>
                                                    <span className="m-1">{order[0].Order_date}</span>
                                                    <div className="d-inline ms-2 h-100 w-20 fs-5">
                                                        ₹{item.price}/-
                                                     </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
}




