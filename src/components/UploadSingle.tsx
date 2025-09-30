import { useState } from "react";
import axios from "axios";

function UploadSingle() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);

    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Vui lòng chọn file trước khi upload!");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
   formData.append("upload_preset", "Session39");

    formData.append("folder", "Session39"); 

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dqy5ubmde/image/upload",
        formData
      );
      setImageUrl(res.data.secure_url);
    } catch (err) {
      console.error(err);
      alert("Upload thất bại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ margin: "20px" }}>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>

      {/* Preview */}
      {preview && (
        <div style={{ marginTop: "10px" }}>
          <p>Preview:</p>
          <img src={preview} alt="preview" width={150} />
        </div>
      )}

      {/* Kết quả sau khi upload */}
      {imageUrl && (
        <div style={{ marginTop: "10px" }}>
          <p>Uploaded Image:</p>
          <img src={imageUrl} alt="uploaded" width={200} />
          <p>
            <a href={imageUrl} target="_blank" rel="noopener noreferrer">
              {imageUrl}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

export default UploadSingle;
