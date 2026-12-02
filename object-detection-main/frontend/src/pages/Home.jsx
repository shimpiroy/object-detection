export default function Home({ setView }) {
  return (
    <div className="home-container">
      <header className="hero">
        <div>
          <p className="eyebrow">AetherDetect AI</p>
          <h1>Real-Time Object Detection Engine</h1>
          <p>
            Powered by YOLOv8, analyze and identify objects in real time from your live camera feed or batch process uploaded video files instantly.
          </p>
        </div>
      </header>

      <div className="features-grid">
        <div className="feature-card" onClick={() => setView("live")}>
          <div className="feature-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"
              />
            </svg>
          </div>
          <h3>Live Camera Feed</h3>
          <p>
            Stream from your webcam, perform millisecond-latency object recognition, view statistics, and download custom annotated snapshots.
          </p>
        </div>

        <div className="feature-card" onClick={() => setView("upload")}>
          <div className="feature-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-7.5c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Zm0-3.75h7.5c.621 0 1.125-.504 1.125-1.125V13.5c0-.621-.504-1.125-1.125-1.125h-7.5C2.504 12.375 2 12.879 2 13.5v1.125c0 .621.504 1.125 1.125 1.125Zm0-3.75h7.5m-7.5 0c-.621 0-1.125-.504-1.125-1.125V8.25c0-.621.504-1.125 1.125-1.125h7.5c.621 0 1.125.504 1.125 1.125v1.125c0 .621-.504 1.125-1.125 1.125Zm0-3.75h7.5m-7.5 0a1.125 1.125 0 0 1-1.125-1.125V3.75c0-.621.504-1.125 1.125-1.125h7.5c.621 0 1.125.504 1.125 1.125v1.125c0 .621-.504 1.125-1.125 1.125Zm12.75 3.75h3.75a1.125 1.125 0 0 1 1.125 1.125v7.5a1.125 1.125 0 0 1-1.125 1.125h-3.75a1.125 1.125 0 0 1-1.125-1.125v-7.5a1.125 1.125 0 0 1 1.125-1.125Zm0 0V5.25A2.25 2.25 0 0 0 13.5 3h-2.25"
              />
            </svg>
          </div>
          <h3>Video Upload & Process</h3>
          <p>
            Upload any standard mp4 video file. The server will process all frames through YOLO, draw bounding boxes, re-encode, and prepare a web-playable annotated stream.
          </p>
        </div>
      </div>
    </div>
  );
}
