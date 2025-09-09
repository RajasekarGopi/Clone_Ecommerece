import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/Authcontext';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

function EditProduct() {
  const { getProduct, editProduct } = useContext(AuthContext);
  const navigate = useNavigate();
  const { id } = useParams(); 

  const [product, setProduct] = useState({
    title: "",
    brand: "",
    image_url: "",
    rating: "",
    price: ""
  });

  const [imageFile, setImageFile] = useState(null);

  const [loading, setLoading] = useState(true);


  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const products = await getProduct();
      const productToEdit = products.find(p => p._id === id);
      
      if (productToEdit) {
        setProduct({
          title: productToEdit.title || "",
          brand: productToEdit.brand || "",
          image_url: productToEdit.image_url || "",
          rating: productToEdit.rating || "",
          price: productToEdit.price || ""
        });
      } else {
        toast.error("Product not found!");
        navigate('/product');
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      toast.error("Failed to fetch product");
    } finally {
      setLoading(false);
    }
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
    }
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
     
      if (!product.title || !product.brand || !product.price) {
        toast.error("Please fill all required fields");
        return;
      }
      if (imageFile) {
        const formData = new FormData();
        formData.append('title', product.title);
        formData.append('brand', product.brand);
        formData.append('price', product.price);
        formData.append('rating', product.rating);
        formData.append('image', imageFile);
        
        await editProduct(id, formData);
      } else {
        // Use regular object if no new image
        await editProduct(id, product);
      }
      
      navigate('/product');
      
    } catch (error) {
      console.error("Error updating product:", error);
      toast.error("Failed to update product");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  return (
<div className="min-h-screen bg-gradient-to-r from-purple-600 to-indigo-400 py-10 px-4">
    <div className="max-w-3xl mx-auto bg-gradient-to-br from-orange-100 to-yellow-200 rounded-2xl shadow-lg p-8 sm:p-10">
      
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-10">
        Edit Product
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-900 mb-2">
            Product Title *
          </label>
          <input
            id="title"
            type="text"
            name="title"
            value={product.title}
            onChange={handleChange}
            required
            placeholder="Enter product title"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div>
          <label htmlFor="brand" className="block text-sm font-medium text-gray-900 mb-2">
            Brand *
          </label>
          <input
            id="brand"
            type="text"
            name="brand"
            value={product.brand}
            onChange={handleChange}
            required
            placeholder="Enter brand name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-900 mb-2">
            Price (₹) *
          </label>
          <input
            id="price"
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            placeholder="Enter price"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div>
          <label htmlFor="rating" className="block text-sm font-medium text-gray-900 mb-2">
            Rating
          </label>
          <input
            id="rating"
            type="number"
            name="rating"
            value={product.rating}
            onChange={handleChange}
            min="1"
            max="5"
            step="0.1"
            placeholder="Enter rating (1-5)"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-900 mb-2">
            Product Image
          </label>
          {product.image_url && (
            <div className="mb-4">
              <p className="text-sm text-gray-700 mb-2">Current image:</p>
              <img
                src={`http://localhost:6050${product.image_url}`}
                alt="Current product"
                className="w-32 h-32 object-cover rounded-lg border"
              />
            </div>
          )}
          <input
            id="image"
            type="file"
            name="image"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <p className="text-sm text-gray-600 mt-2">
            Leave empty to keep current image
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 pt-6">
          <button
            type="submit"
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300"
          >
            Update Product
          </button>
          <button
            type="button"
            onClick={() => navigate("/product")}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
);

}

export default EditProduct;
