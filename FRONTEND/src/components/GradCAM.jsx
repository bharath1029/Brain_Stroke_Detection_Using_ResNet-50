import React from "react";

function GradCAM({ data }) {
  return (
    <div className="mt-4 text-center">
      <h4>Grad-CAM Explanation</h4>
      <img
        src={data.heatmap_url}
        alt="GradCAM"
        className="img-fluid rounded shadow mt-2"
        style={{ maxWidth: "300px" }}
      />
    </div>
  );
}

export default GradCAM;
