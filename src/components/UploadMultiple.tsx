import { useState } from "react";
import axios from "axios";

function UploadMultiple() {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    setFiles(selectedFiles);

    const previewUrls = selectedFiles.map((file) => URL.createObjectURL(file));
    setPreviews(previewUrls);
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      alert("Vui lòng chọn ít nhất 1 file!");
      return;
    }

    setLoading(true);

    try {
      const uploadPromises = files.map((file) => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "Session39"); 
        formData.append("folder", "Session39");

        return axios.post(
          "https://api.cloudinary.com/v1_1/dqy5ubmde/image/upload",
          formData
        );
      });

      const responses = await Promise.all(uploadPromises);
      const urls = responses.map((res) => res.data.secure_url);
      setUploadedUrls(urls);
    } catch (err) {
      console.error(err);
      alert("Upload thất bại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ margin: "20px" }}>
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
      />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>

      {/* Preview nhiều ảnh */}
      {previews.length > 0 && (
        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          {previews.map((src, index) => (
            <img key={index} src={src} alt={`preview-${index}`} width={120} />
          ))}
        </div>
      )}

      {/* Kết quả sau upload */}
      {uploadedUrls.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>Uploaded Images:</h3>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {uploadedUrls.map((url, index) => (
              <div key={index}>
                <img src={url} alt={`uploaded-${index}`} width={150} />
                <p>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {url}
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default UploadMultiple;
