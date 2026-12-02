import { useState, useRef } from "react";
import { api } from "../utils/api";

export default function VideoPlayer() {
  const [videoUrl, setVideoUrl] = useState("");
  const [status, setStatus] = useState("Choose a video file to upload.");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleUpload = async (file) => {
    if (!file) return;

    const form = new FormData();
    form.append("file", file);
    setStatus("Uploading and processing video. This can take a few minutes for larger files...");
    setIsUploading(true);

    try {
      const response = await api.post("/detect/video", form, { timeout: 600000 });
      setVideoUrl(response.data.processed_video);
      setStatus("Video processed successfully.");
    } catch (error) {
      const errMsg = error.response?.data?.detail || error.response?.data || error.message;
      setStatus(`Processing failed: ${errMsg}`);
    } finally {
      setIsUploading(false);
    }
  };

  const onFileChange = (event) => {
    const file = event.target.files[0];
    handleUpload(file);
  };

  const triggerFileInput = () => {
    if (!isUploading) {
      fileInputRef.current.click();
    }
  };

  const getStatusDotClass = () => {
    if (status.includes("failed") || status.includes("Error")) return "status-dot error";
    if (isUploading) return "status-dot loading";
    return "status-dot";
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2>Upload Video Analyzer</h2>
        <p>Submit a video clip, and YOLOv8 will run inference on all frames, annotate them, and return a streaming preview.</p>
      </div>

      <div
        className="file-upload-container"
        onClick={triggerFileInput}
        style={{ pointerEvents: isUploading ? "none" : "auto" }}
      >
        <div className="file-upload-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            style={{ width: 44, height: 44, margin: "0 auto" }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z"
            />
          </svg>
        </div>
        <div className="file-upload-text">
          <h4>{isUploading ? "Processing your video..." : "Drag & drop or click to upload video"}</h4>
          <p>Supports MP4, AVI, MOV up to 100MB</p>
        </div>
        <input
          type="file"
          accept="video/*"
          className="file-input"
          ref={fileInputRef}
          onChange={onFileChange}
          disabled={isUploading}
        />
      </div>

      {videoUrl && (
        <div className="video-preview-box">
          <video controls src={videoUrl} />
        </div>
      )}

      <div className="status-bar">
        <span className={getStatusDotClass()}></span>
        <span>{status}</span>
      </div>
    </section>
  );
}
