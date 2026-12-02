import { useEffect, useRef, useState } from "react";
import { api } from "../utils/api";

export default function CameraFeed() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const intervalRef = useRef(null);
  const [resultFrame, setResultFrame] = useState(null);
  const [metadata, setMetadata] = useState(null);
  const [status, setStatus] = useState("Ready to start camera.");
  const [isStreaming, setIsStreaming] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);

  useEffect(() => {
    return () => {
      const tracks = videoRef.current?.srcObject?.getTracks?.() ?? [];
      tracks.forEach((track) => track.stop());
      clearInterval(intervalRef.current);
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      setIsStreaming(true);
      setStatus("Camera is live. Ready for live detection.");
    } catch (error) {
      setStatus(`Unable to access camera: ${error.message}`);
    }
  };

  const stopCamera = () => {
    const tracks = videoRef.current?.srcObject?.getTracks?.() ?? [];
    tracks.forEach((track) => track.stop());
    videoRef.current.srcObject = null;
    setIsStreaming(false);
    stopDetection();
    setStatus("Camera stopped.");
  };

  const captureFrame = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    if (videoRef.current.videoWidth === 0) {
      setStatus("Please allow camera access and wait for the stream.");
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

    const base64 = canvas.toDataURL("image/jpeg").split(",")[1];
    setStatus("Detecting objects in frame...");

    try {
      const response = await api.post("/detect/frame", { frame: base64 });
      setResultFrame(response.data.frame);
      setMetadata(response.data);
      setStatus(
        `Detected ${response.data.object_count} object${response.data.object_count === 1 ? "" : "s"}.`
      );
    } catch (error) {
      const errMsg = error.response?.data?.detail || error.response?.data || error.message;
      setStatus(`Detection error: ${errMsg}`);
    }
  };

  const startDetection = () => {
    if (!isStreaming) {
      setStatus("Start the camera first before live detection.");
      return;
    }
    if (isDetecting) return;

    setIsDetecting(true);
    setStatus("Live detection started.");
    intervalRef.current = setInterval(captureFrame, 700);
  };

  const stopDetection = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsDetecting(false);
    setStatus("Live detection stopped.");
  };

  const downloadResult = () => {
    if (!resultFrame) return;
    const link = document.createElement("a");
    link.href = `data:image/jpeg;base64,${resultFrame}`;
    link.download = `detected-frame-${Date.now()}.jpg`;
    link.click();
  };

  const detectionSummary = () => {
    if (!metadata) return null;
    const countEntries = Object.entries(metadata.counts || {});
    return (
      <div className="summary-container">
        <div className="stat-card">
          <div className="stat-val">{metadata.object_count}</div>
          <div className="stat-label">Total Detected</div>
        </div>
        <div className="summary-list">
          <div className="summary-list-title">Detected Classes & Frequency</div>
          {countEntries.length > 0 ? (
            <div className="tag-list">
              {countEntries.map(([label, count]) => (
                <span className="badge" key={label}>
                  {label}
                  <span className="badge-count">{count}</span>
                </span>
              ))}
            </div>
          ) : (
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              No objects identified in the current frame.
            </p>
          )}
        </div>
      </div>
    );
  };

  const getStatusDotClass = () => {
    if (status.includes("error") || status.includes("Unable")) return "status-dot error";
    if (status.includes("Detecting") || isDetecting) return "status-dot loading";
    return "status-dot";
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2>Live Camera Analyzer</h2>
        <p>Run real-time object detection directly on your webcam stream using YOLOv8.</p>
      </div>

      <div className="media-grid">
        <div className="video-box">
          <video
            ref={videoRef}
            muted
            playsInline
            style={{ display: isStreaming ? "block" : "none", width: "100%", height: "100%", objectFit: "cover" }}
          />
          {!isStreaming && (
            <div className="placeholder">
              <div className="placeholder-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  style={{ width: 24, height: 24 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
                  />
                </svg>
              </div>
              <span>Camera Stream Off</span>
            </div>
          )}
        </div>
        <div className="result-box">
          {resultFrame ? (
            <img src={`data:image/jpeg;base64,${resultFrame}`} alt="Processed live frame" />
          ) : (
            <div className="placeholder">
              <div className="placeholder-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  style={{ width: 24, height: 24 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                </svg>
              </div>
              <span>Annotated Frame Preview</span>
            </div>
          )}
        </div>
      </div>

      <canvas ref={canvasRef} hidden />

      <div className="actions">
        {!isStreaming ? (
          <button className="btn btn-primary" onClick={startCamera}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              style={{ width: 16, height: 16 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
              />
            </svg>
            Start Camera
          </button>
        ) : (
          <button className="btn" onClick={stopCamera}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              style={{ width: 16, height: 16 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 7.5A2.25 2.25 0 0 1 7.5 5.25h9a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9A2.25 2.25 0 0 1 5.25 16.5v-9Z" />
            </svg>
            Stop Camera
          </button>
        )}

        {isStreaming && (
          <>
            {!isDetecting ? (
              <button className="btn btn-secondary" onClick={startDetection}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  style={{ width: 16, height: 16 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.63 7.18a6 6 0 1 0 5.96 7.19Z"
                  />
                </svg>
                Start Live AI
              </button>
            ) : (
              <button className="btn" onClick={stopDetection}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  style={{ width: 16, height: 16 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
                </svg>
                Pause Live AI
              </button>
            )}
            <button className="btn" onClick={captureFrame}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                style={{ width: 16, height: 16 }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
                />
              </svg>
              Snapshot
            </button>
          </>
        )}

        <button className="btn" onClick={downloadResult} disabled={!resultFrame}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            style={{ width: 16, height: 16 }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
            />
          </svg>
          Save Snapshot
        </button>
      </div>

      {detectionSummary()}

      <div className="status-bar">
        <span className={getStatusDotClass()}></span>
        <span>Status: {status}</span>
      </div>
    </section>
  );
}
