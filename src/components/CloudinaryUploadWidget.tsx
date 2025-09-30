import { useState, useCallback } from 'react';
import axios from 'axios';

interface CloudinaryUploadWidgetProps {
  onUploadSuccess: (url: string) => void;
  onUploadError: (error: string) => void;
}

const CLOUD_NAME = 'dqy5ubmde'; 
const UPLOAD_PRESET = 'Session39'; 
const FOLDER = 'Session39'; 

const CloudinaryUploadWidget = ({ onUploadSuccess, onUploadError }: CloudinaryUploadWidgetProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setPreviewUrl(URL.createObjectURL(file));

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', UPLOAD_PRESET);
      formData.append('folder', FOLDER);

      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      
      onUploadSuccess(response.data.secure_url);
    } catch (error) {
      console.error('Upload failed:', error);
      onUploadError('Upload ảnh thất bại. Vui lòng thử lại.');
      setPreviewUrl(null);
    } finally {
      setIsUploading(false);
    }
  }, [onUploadSuccess, onUploadError]);

  const handleRemoveImage = useCallback(() => {
    setPreviewUrl(null);
    onUploadSuccess('');
  }, [onUploadSuccess]);

  return (
    <div className="mb-4">
      <div className="mb-2">
        {previewUrl ? (
          <div className="relative">
            <img 
              src={previewUrl} 
              alt="Preview" 
              className="w-32 h-32 object-cover rounded border"
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
              aria-label="Xóa ảnh"
            >
              ×
            </button>
          </div>
        ) : (
          <div className="border-2 border-dashed rounded p-4 text-center">
            <input
              type="file"
              id="file-upload"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              disabled={isUploading}
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer text-blue-500 hover:text-blue-700"
            >
              {isUploading ? 'Đang tải lên...' : 'Chọn ảnh từ máy'}
            </label>
            <p className="text-sm text-gray-500 mt-1">
              {isUploading ? 'Vui lòng chờ...' : 'Hoặc kéo thả ảnh vào đây'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CloudinaryUploadWidget;
