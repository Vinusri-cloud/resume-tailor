import { useState, useEffect, useRef } from "react";

export default function ResumeUploader({ file, onFileSelect }) {
  const [previewUrl, setPreviewUrl] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function handleFile(selected) {
    if (!selected) return;
    if (selected.type !== "application/pdf") {
      alert("Please upload a PDF file.");
      return;
    }
    onFileSelect(selected);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files?.[0]);
  }

  return (
    <div className="panel">
      <h2 className="panel-title">📄 Your Resume</h2>

      {!file ? (
        <div
          className={`dropzone ${dragOver ? "dropzone-active" : ""}`}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <div className="dropzone-icon">⬆️</div>
          <p className="dropzone-text">
            <strong>Click to upload</strong> or drag & drop
          </p>
          <p className="dropzone-hint">PDF files only, up to 8MB</p>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
            hidden
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>
      ) : (
        <div className="resume-preview">
          <div className="resume-file-row">
            <span className="resume-file-name">📎 {file.name}</span>
            <button className="btn-link" onClick={() => onFileSelect(null)}>
              Remove
            </button>
          </div>
          {previewUrl && (
            <object data={previewUrl} type="application/pdf" className="pdf-viewer">
              <p>
                Preview not supported. <a href={previewUrl}>Open PDF</a>
              </p>
            </object>
          )}
        </div>
      )}
    </div>
  );
}
