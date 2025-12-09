import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AddFruit = () => {
  const [image, setImage] = useState(null)
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const navigate = useNavigate()

  const AddFruitInfo = async() => {
    setError("")
    setSuccess("")
    
    // Basic validation
    if (!name.trim() || !price.trim() || !category.trim()) {
      setError("Please fill in all fields")
      return
    }

    setLoading(true)
    
    try {
      let formField = new FormData()
      formField.append("name", name)
      formField.append("price", price)
      formField.append("category", category)

      if(image instanceof File){
        formField.append("image", image)
      }

      await axios.post('http://localhost:8000/api/', formField)
      setSuccess("Fruit added successfully!")
      
      // Reset form
      setName("")
      setPrice("")
      setCategory("")
      setImage(null)
      
      // Navigate after 1.5 seconds
      setTimeout(() => {
        navigate("/")
      }, 1500)
      
    } catch (error) {
      setError("Failed to add fruit. Please try again.")
      console.error('Error adding fruit:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="add-fruit-container">
      <h1 className="add-fruit-title">Add New Fruit</h1>
      
      <div className="add-fruit-form">
        {/* Image preview */}
        {image && (
          <div className="add-fruit-preview">
            <img 
              src={URL.createObjectURL(image)} 
              alt="Preview" 
            />
          </div>
        )}

        {/* Image upload */}
        <div className="form-group">
          <label className="form-label">Select Image</label>
          <input 
            type="file" 
            className="form-file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])} 
          />
        </div>

        {/* Name input */}
        <div className="form-group">
          <label className="form-label">Fruit Name</label>
          <input 
            type="text" 
            className="form-input"
            placeholder="Enter fruit name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Price input */}
        <div className="form-group">
          <label className="form-label">Price</label>
          <input 
            type="text" 
            className="form-input"
            placeholder="Enter fruit price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        {/* Category input */}
        <div className="form-group">
          <label className="form-label">Category</label>
          <input 
            type="text" 
            className="form-input"
            placeholder="Enter fruit category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
        </div>

        {/* Status messages */}
        {error && <div className="add-fruit-error">{error}</div>}
        {success && <div className="add-fruit-success">{success}</div>}

        {/* Loading indicator */}
        {loading && <div className="add-fruit-loading">Adding fruit...</div>}

        {/* Action buttons */}
        <div className="add-fruit-actions">
          <button 
            className="add-fruit-submit-btn"
            onClick={AddFruitInfo}
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Fruit"}
          </button>
          
          <button 
            className="add-fruit-cancel-btn"
            onClick={() => navigate("/")}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddFruit