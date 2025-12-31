import React, { useEffect, useRef, useState } from "react";
import * as fabric from "fabric";

const CanvasComp = () => {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const [position, setPosition] = useState({ x:null, y:null, w: null, h: null});

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 500,
      backgroundColor: "#f2f2f2",
      selection: true,
    });

    fabricCanvasRef.current = canvas;

    // canvas.on("object:modified", (e) => {
    //     const obj = e.target;
    //     console.log({
    //         x: Math.round(obj.left),
    //         y: Math.round(obj.top),
    //     });
    //     setPosition({
    //         x: Math.round(obj.left),
    //         y: Math.round(obj.top),
    //         w: Math.round(obj.width * obj.scaleX),
    //         h: Math.round(obj.height * obj.scaleY)
    //     });
    // });
    const updatePosition = (obj) => {
    if (!obj) return;

    console.log({
      x: Math.round(obj.left),
      y: Math.round(obj.top),
      width: Math.round(obj.width * obj.scaleX),
      height: Math.round(obj.height * obj.scaleY),
    });
    setPosition({
      x: Math.round(obj.left),
      y: Math.round(obj.top),
      w: Math.round(obj.width * obj.scaleX),
      h: Math.round(obj.height * obj.scaleY),
    });
  };

    canvas.on("selection:created", (e) => {
      updatePosition(e.selected[0]);
    });

    canvas.on("selection:updated", (e) => {
      updatePosition(e.selected[0]);
    });

    canvas.on("object:modified", (e) => {
      updatePosition(e.target);
    });
    return () => canvas.dispose();
  }, []);

  const handleDrop = async (e) => {
    e.preventDefault();
    const src = e.dataTransfer.getData("src");
    if (!src || !fabricCanvasRef.current) return;

    const canvas = fabricCanvasRef.current;
    const img = await fabric.FabricImage.fromURL(src);

    const MAX_WIDTH = 300;
    const MAX_HEIGHT = 200;

    const scaleX = MAX_WIDTH / img.width;
    const scaleY = MAX_HEIGHT / img.height;
    const scale = Math.min(scaleX, scaleY);

    img.scale(scale);

    img.set({
      originX: "center",
      originY: "center",
      left: canvas.getWidth() / 2,
      top: canvas.getHeight() / 2,
      selectable: true,
      hasControls: true,
    });

    canvas.add(img);
    canvas.setActiveObject(img);
    canvas.renderAll();
  };

  return (
    <div>
        {position.x !== null && <>Coordinates = X : {position.x} and Y : {position.y}, Width : {position.w} and Height : {position.h}</> }
        <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            style={{
                flex: 1,
                marginLeft: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#ddd",
            }}
        >
            <canvas ref={canvasRef} />
        </div>
    </div>
  );
}

export default CanvasComp;
