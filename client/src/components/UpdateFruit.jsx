import axios from 'axios'
import React, {useState, useEffect} from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const UpdateFruit = () => {
  const [imageFile, setImageFile] = useState(null)
  const [imageUrl, setImageUrl] = useState("")
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("")
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const { id } = useParams()

  const loadFruit = async () => {
    try {
      const {data} = await axios.get(`http://localhost:8000/api/${id}/`)
      console.log("Loaded fruit:", data)
      setImageUrl(data.image) // Store image URL for display
      setName(data.name)
      setPrice(data.price)
      setCategory(data.category)
    } catch (error) {
      console.error("Error loading fruit:", error)
      alert("Failed to load fruit data")
    }
  }

  useEffect(() => {
    if (id) {
      loadFruit()
    }
  }, [id])

  // Update our fruit
  const UpdateFruitInfo = async () => {
    setLoading(true)
    try {
      let formField = new FormData()
      formField.append('name', name)
      formField.append('price', price)
      formField.append('category', category)
      
      // Only append image if a new file was selected
      if(imageFile) {
        formField.append('image', imageFile)
      }

      await axios.patch(`http://localhost:8000/api/${id}/`, formField)
      navigate('/')
    } catch (error) {
      console.error("Error updating fruit:", error)
      alert("Failed to update fruit")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>Update a Fruit</h1>

      <div className="container">
        <div className="form-group">
          <div className="form-group">
            {/* Show current image */}
            {imageUrl && (
              <img 
                src={imageFile ? URL.createObjectURL(imageFile) : imageUrl} 
                alt="Current fruit" 
                className="update-image-preview"
              />
            )}
            
            <label htmlFor="image">
              <h4>Select an image to upload</h4>
            </label>
            <input 
              type="file"
              className="form-control form-control-lg"
              id="image"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])} 
            />
          </div>

          <div className="form-group">
            <input 
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter product name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)} 
            />
          </div>

          <div className="form-group">
            <input 
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter product price"
              name="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)} 
            />
          </div>

          <div className="form-group">
            <input 
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter product category"
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)} 
            />
          </div>
        </div>

        <button 
          className="btn btn-success" 
          onClick={UpdateFruitInfo}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Fruit"}
        </button>
      </div>
    </div>
  )
}

export default UpdateFruit