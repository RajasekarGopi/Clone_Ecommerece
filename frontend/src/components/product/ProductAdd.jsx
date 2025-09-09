import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/Authcontext';
import { toast } from 'react-toastify';
import{profile_bg}from '../../assets/Img'

function ProductAdd() {
  const { create, getProduct } = useContext(AuthContext);

  const [input, setInput] = useState({
    title: "",
    brand: "",
    image: null,
    rating: "",
    price: ""
  });

  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
     
      const formData = new FormData();
      formData.append('title', input.title);
      formData.append('brand', input.brand);
      formData.append('price', input.price);
      formData.append('rating', input.rating);
      if (input.image) {
        formData.append('image', input.image);
      }
      
      await create(formData);
      toast.success("Product successfully created");
      
   
      setInput({
        title: "",
        brand: "",
        image: null,
        rating: "",
        price: ""
      });
      setImagePreview(null);
      await getProduct();
      
    } catch (error) {
      console.error("Error creating product:", error);
      toast.error("Failed to create product");
    }
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error('Please select a valid image file');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      
      setInput((prev) => ({
        ...prev,
        image: file,
      }));
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen flex items-center bg-cover bg-[url('https://wallpaperaccess.com/full/232432.jpg')] justify-center bg-gradient-to-r from-white to-blue-400 py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-gradient-to-r  from-orange-400 to-pink-200 shadow-emerald-950 bg-op p-8 rounded-lg shadow-2xl"
      >
        <h2 className="text-2xl font-semibold text-center text-purple-700 mb-6">
          Add New Product
        </h2>
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
             <input
            type='text'
            name='title'
            placeholder='Enter the title'
            value={input.title}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>
      
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">
             Brand
            </label> 
            <input
            type='text'
            name='brand'
            placeholder='Enter the brand'
            value={input.brand}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
          </div>
           
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">
             Price
            </label>
            <input
            type='text'
            name='price'
            placeholder='Enter the price'
            value={input.price}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
          </div>
            
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Image
            </label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
            {imagePreview && (
              <div className="mt-3">
                <p className="text-sm text-gray-600 mb-2">Image Preview:</p>
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="w-32 h-32 object-cover rounded-lg border shadow-sm"
                />
              </div>
            )}
            <p className="text-sm text-gray-500 mt-1">
              Supported formats: JPG, PNG, GIF (Max size: 5MB)
            </p>
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating
            </label> 
            <input
            type='text'
            name='rating'
            placeholder='Enter the rating'
            value={input.rating}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
          </div>
           
      
        <button
          type="submit"
          className="w-full btn-primary text-white font-semibold py-3 rounded-md transition-all duration-300"
        >
          Submit
        </button>
         
      </form>
     
    </div>
  );
}

export default ProductAdd;
