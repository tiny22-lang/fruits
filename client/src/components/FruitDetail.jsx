import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'


const FruitDetail = () => {
    const [fruit, setFruit] = useState(null)
    const { id } = useParams()
    const navigate = useNavigate()

    const getSingleFruit = async() => {
        try {
            const { data } = await axios.get(`http://localhost:8000/api/${id}/`)
            setFruit(data)
        } catch (error) {
            console.error("Error fetching fruit:", error)
        }
    }

    useEffect(() => {
        if (id) {
            getSingleFruit()
        }
    }, [id])

    if (!fruit) return <div className="fruit-detail-loading">Loading...</div>


    // delete fruit
    const deleteFruit = async(id) => {
        await axios.delete(`http://localhost:8000/api/${id}/`)
        navigate("/")
    }

    return (
        <div className="fruit-detail-container">
            <div className="fruit-detail-card">
                <div className="fruit-image-wrapper">
                    <img 
                        src={fruit.image} 
                        alt={fruit.name}
                        className="fruit-detail-image"
                    />
                </div>
                
                <div className="fruit-info">
                    <h1 className="fruit-detail-name">{fruit.name}</h1>
                    
                    <div className="fruit-price-section">
                        <span className="fruit-price-label">Price:</span>
                        <span className="fruit-detail-price">${fruit.price}</span>
                    </div>
                    
                    <div className="fruit-category-section">
                        <span className="fruit-category-label">Category:</span>
                        <span className="fruit-detail-category">{fruit.category}</span>
                    </div>
                    
                    <div className="fruit-detail-actions">
                        <Link to={`/${fruit.id}/update`} className="btn-secondary">Update</Link>
                        <button onClick={() => deleteFruit(fruit.id)} className="btn-danger">Delete</button>
                        <button className="btn-primary">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FruitDetail