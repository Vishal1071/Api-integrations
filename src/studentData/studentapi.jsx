import React, { useEffect, useState } from 'react'
import axios from "axios"
import '../App.css'

const studentapi = () => {

    const [data, setData] = useState([])
    const [loading, setLoding] = useState(true);

    const api = "https://jsonplaceholder.typicode.com/users"

    const handdata = async () => {
        try {
            const res = await axios.get(api)
            setData(res.data);
            setLoding(false);
        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(() => {
        handdata();
    }, [])

    if (loading) {
        return (
            <div className="loader-container">
                <div className="loader"></div>
                <p>Loading users...</p>
            </div>
        );
    }

    return (
        <>
            <div className="main-container">
                <div className="cards-container">
                    {data.map((user) => (
                        <div className="user-card" key={user.id}>
                            <div className="card-header">
                                <h2>{user.name}</h2>
                                <span>@{user.username}</span>
                            </div>

                            <div className="card-body">
                                <p><strong>Email:</strong> {user.email}</p>
                                <p><strong>Phone:</strong> {user.phone}</p>
                                <p><strong>City:</strong> {user.address.city}</p>
                                <p><strong>Zip:</strong> {user.address.zipcode}</p>
                            </div>

                            <div className="company-section">
                                <h4>Company</h4>
                                <p>{user.company.name}</p>
                                <small>{user.company.catchPhrase}</small>
                            </div>

                            <div className="address-section">
                                <h4>Address</h4>
                                <p>{user.address.street},{user.address.suite},{user.address.city}-{user.address.zipcode}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default studentapi
