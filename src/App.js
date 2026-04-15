import React, { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [image, setImage] = useState("");
  const [uploadedImage, setUploadedImage] = useState(null);
  const [analysis, setAnalysis] = useState("");

  // ✅ Enhance Prompt (with fallback)
  const enhancePrompt = () => {
  if (!prompt) {
    alert("Please enter a prompt");
    return;
  }

  const styles = [
    "cinematic lighting",
    "ultra realistic",
    "4k resolution",
    "professional photography",
    "depth of field",
    "dramatic shadows"
  ];

  const randomStyle = styles[Math.floor(Math.random() * styles.length)];

  const improved = `A highly detailed scene of ${prompt}, ${randomStyle}, vibrant colors, sharp focus`;

  setEnhanced(improved);
};

  // ✅ Generate Image (mock images)
  const generateImage = () => {
  if (!enhanced) {
    alert("Please enhance prompt first");
    return;
  }

  const keywords = prompt.toLowerCase();

  let imageUrl = "";

  if (keywords.includes("cat")) {
    imageUrl = "https://images.unsplash.com/photo-1518791841217-8f162f1e1131";
  } else if (keywords.includes("dog")) {
    imageUrl = "https://images.unsplash.com/photo-1558788353-f76d92427f16";
  } else if (keywords.includes("girl")) {
    imageUrl = "https://images.unsplash.com/photo-1494790108377-be9c29b29330";
  } else {
    imageUrl = "https://picsum.photos/300";
  }

  setImage(imageUrl);
};
  // ✅ Image Upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setUploadedImage(imageURL);
    }
  };

  // ✅ Analyze Image
  const analyzeImage = () => {
  if (!uploadedImage) {
    alert("Upload image first");
    return;
  }

  setAnalysis(
    "Detected: Subject with natural lighting, balanced composition, modern artistic style, vibrant color palette."
  );
};

  // ✅ Generate Variation (bonus feature)
  const generateVariation = () => {
    if (!analysis) {
      alert("Please analyze image first");
      return;
    }

    const images = [
      "https://picsum.photos/300?random=10",
      "https://picsum.photos/300?random=11",
      "https://picsum.photos/300?random=12"
    ];

    const randomImage =
      images[Math.floor(Math.random() * images.length)];

    setImage(randomImage);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Pear Media AI Prototype</h1>

      {/* TEXT WORKFLOW */}
      <div style={{
        border: "1px solid #ccc",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "30px"
      }}>
        <h2>Text to Image</h2>

        <input
          type="text"
          placeholder="Enter your idea..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <button onClick={enhancePrompt}>Enhance Prompt</button>

        <br /><br />

        <textarea
          placeholder="Enhanced prompt..."
          value={enhanced}
          onChange={(e) => setEnhanced(e.target.value)}
          rows={4}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        <button onClick={generateImage}>Generate Image</button>

        <br /><br />

        {image && <img src={image} alt="generated" width="300" />}
      </div>

      {/* IMAGE WORKFLOW */}
      <div style={{
        border: "1px solid #ccc",
        padding: "20px",
        borderRadius: "10px"
      }}>
        <h2>Image Workflow</h2>

        <input type="file" onChange={handleImageUpload} />

        <br /><br />

        {uploadedImage && (
          <img src={uploadedImage} alt="upload" width="300" />
        )}

        <br /><br />

        <button onClick={analyzeImage}>Analyze Image</button>

        <br /><br />

        <textarea
          value={analysis}
          onChange={(e) => setAnalysis(e.target.value)}
          rows={4}
          style={{ width: "100%" }}
        />

        <br /><br />

        <button onClick={generateVariation}>
          Generate Variation
        </button>
      </div>
    </div>
  );
}

export default App;