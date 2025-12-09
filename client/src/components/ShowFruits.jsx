import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';

const ShowFruits = () => {

    const [products, setProducts] = useState([])

    const getFruits = async() => {
        const response = await axios.get('http://localhost:8000/api/')
        setProducts(response.data)
    }

    useEffect(() => {
        getFruits()
    }, [])
    
    return (
  <div>
    <div className="page-header">
      <h1 className="page-title">Fresh Fruits</h1>
      <p className="page-subtitle">Select from our premium collection</p>
    </div>
    
    <div className='products-grid'>
      {products.map(product => (
        <div key={product.id} className='product-card'>
          <div className='product-image-wrapper'>
            <img src={product.image} alt={product.name} className='product-image' />
          </div>
          
          <div className='product-content'>
            <h3 className='product-name'>{product.name}</h3>
            <p className='product-price'>{product.price}</p>
            
            <Link to={`/${product.id}/`} className='product-link'>
              View Details
            </Link>
          </div>
        </div>
      ))}
    </div>
  </div>
)
}

export default ShowFruits

