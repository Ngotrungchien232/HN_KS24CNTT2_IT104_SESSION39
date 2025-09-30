import { useState } from "react";
import CloudinaryUploadWidget from "./CloudinaryUploadWidget";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

interface Props {
  onAdd: (product: Product) => void;
}

const ProductForm = ({ onAdd }: Props) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState({
    name: false,
    price: false,
    description: false,
    imageUrl: false
  });

  const handleImageUpload = (url: string) => {
    setImageUrl(url);
    setError("");
    setTouched(prev => ({ ...prev, imageUrl: true }));
  };

  const handleUploadError = (error: string) => {
    setError(error);
  };

 
  const isFormValid = () => {
    return name.trim().length >= 3 && 
           price > 0 && 
           description.trim().length >= 10 && 
           imageUrl !== "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    setTouched({
      name: true,
      price: true,
      description: true,
      imageUrl: true
    });
    
    const errors = validateForm();
    if (errors.length > 0) {
      setError(errors[0]);
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name: name.trim(),
      price: Number(price),
      description: description.trim(),
      imageUrl,
    };

    onAdd(newProduct);
    
    // Reset form
    setName("");
    setPrice(0);
    setDescription("");
    setImageUrl("");
    setError("");
    setTouched({
      name: false,
      price: false,
      description: false,
      imageUrl: false
    });
  };

  const handleBlur = (field: keyof typeof touched) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const errors = validateForm();
    setError(errors.length > 0 ? errors[0] : "");
  };

  return (
    <form onSubmit={handleSubmit} className="border p-6 rounded shadow-md max-w-md mx-auto bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Thêm sản phẩm mới</h2>
      
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded">
          
          <p>{error}</p>
        </div>
      )}

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
          Tên sản phẩm *
        </label>
        <input
          type="text"
          id="name"
          placeholder="Nhập tên sản phẩm"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => handleBlur('name')}
          className={`border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 ${
            touched.name && !name.trim() ? 'border-red-500' : 'focus:ring-blue-500'
          }`}
          required
        />
        {touched.name && !name.trim() && (
          <p className="text-red-500 text-xs italic mt-1" style={{ color: 'red' }}>Vui lòng nhập tên sản phẩm</p>
        )}
        {touched.name && name.length > 0 && name.length < 3 && (
          <p className="text-red-500 text-xs italic mt-1" style={{ color: 'red' }}>Tên sản phẩm phải có ít nhất 3 ký tự</p>
        )}
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="price">
          Giá (VNĐ) *
        </label>
        <input
          type="number"
          id="price"
          placeholder="Nhập giá sản phẩm"
          value={price || ''}
          onChange={(e) => setPrice(Number(e.target.value))}
          onBlur={() => handleBlur('price')}
          min="1"
          step="1000"
          className={`border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 ${
            touched.price && price <= 0 ? 'border-red-500' : 'focus:ring-blue-500'
          }`}
          required
        />
        {touched.price && price <= 0 && (
          <p className="text-red-500 text-xs italic mt-1" style={{ color: 'red' } }>Giá sản phẩm phải lớn hơn 0</p>
        )}
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
          Mô tả sản phẩm *
        </label>
        <textarea
          id="description"
          placeholder="Mô tả chi tiết sản phẩm (ít nhất 10 ký tự)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onBlur={() => handleBlur('description')}
          rows={3}
          className={`border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 ${
            touched.description && !description.trim() ? 'border-red-500' : 'focus:ring-blue-500'
          }`}
          required
        />
        {touched.description && !description.trim() && (
          <p className="text-red-500 text-xs italic mt-1" style={{ color: 'red' }}>Vui lòng nhập mô tả sản phẩm</p>
        )}
        {touched.description && description.length > 0 && description.length < 10 && (
          <p className="text-red-500 text-xs italic mt-1" style={{ color: 'red' }}>Mô tả quá ngắn (tối thiểu 10 ký tự)</p>
        )}
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Hình ảnh sản phẩm *
        </label>
        <CloudinaryUploadWidget 
          onUploadSuccess={handleImageUpload} 
          onUploadError={handleUploadError} 
        />
        {touched.imageUrl && !imageUrl && (
          <p className="text-red-500 text-xs italic mt-1" style={{ color: 'red' }}>Vui lòng tải lên hình ảnh sản phẩm</p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <button
          type="submit"
          disabled={!isFormValid()}
          className={`bg-blue-500 text-white font-bold py-2 px-6 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors duration-200 ${
            !isFormValid() ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'
          }`}
        >
          Thêm sản phẩm
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
