"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Draggable from "react-draggable";
import Image from "next/image";
import html2canvas from "html2canvas";
import dynamic from "next/dynamic";
import type { CSSProperties } from "react";
import { Plus } from "lucide-react"; // at the top if using lucide-react
import { useProductStore } from "@/app/store/useProductStore";

interface CustomizeGalleryProps {
  images: string[];
  disableDefaultImage?: boolean;
  setDisableButtons: (check: boolean) => void;
  //   isInModal: boolean;
}

const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false });

export default function DraggableImageInPhoneFrame({
  images,
  disableDefaultImage = false,
  setDisableButtons,
}: CustomizeGalleryProps) {
  const [text, setText] = useState("Your text here");
  const [textColor, setTextColor] = useState("#000000");
  const [fontSize, setFontSize] = useState(32);
  const [fontWeight, setFontWeight] = useState("bold");
  const [fontFamily, setFontFamily] = useState("Arial");
  const [textShadow, setTextShadow] = useState(true);
  const [outlineColor, setOutlineColor] = useState("#ffffff");
  const editableRef = useRef<HTMLDivElement>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [stickers, setStickers] = useState<string[]>([]); // list of selected stickers
  const [showStickerPicker, setShowStickerPicker] = useState(false);
  const [textPosition, setTextPosition] = useState({ x: 0, y: 0 });
  const [showTextModal, setShowTextModal] = useState(false);
  const [textVisible, setTextVisible] = useState(false);
  const [showReadyMadeModal, setShowReadyMadeModal] = useState(false);
  const [selectedReadyMadeImage, setSelectedReadyMadeImage] = useState("");
  const { croppedImage, setCroppedImage, isCapturing, setIsCapturing } =
    useProductStore();
  const selectedReadyMadeImageLink = useRef<string>(selectedReadyMadeImage);

  const availableStickers = [
    "/stickers/birthday.png",
    "/stickers/buffalo.png",
    "/stickers/crocodile.png",
    "/stickers/cupcake.png",
    "/stickers/deer.png",
    "/stickers/hbd.png",
    "/stickers/lion.png",
    "/stickers/of.png",
    "/stickers/panda-bear.png",
  ];

  const readyMadeImages = [
    "/images/cover-1.jpeg",
    "/images/cover-2.jpeg",
    "/images/cover-3.jpeg",
    "/images/cover-4.jpeg",
    "/images/cover-5.jpeg",
    "/images/cover-6.jpeg",
    "/images/cover-7.jpeg",
    "/images/cover-8.jpeg",
    "/images/cover-9.jpeg",
    "/images/cover-10.jpeg",
    "/images/cover-11.jpeg",

    // Add as many as you want
  ];

  const [textAlign, setTextAlign] =
    useState<CSSProperties["textAlign"]>("center");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const frameWidth = 350;
  const frameHeight = 700;
  const screenWidth = 350;
  const screenHeight = 586;
  //   const imageWidth = 500; //500
  //   const imageHeight = 780; //780
  const imageWidth = 370; // slightly wider than screen
  const imageHeight = 640; // slightly taller than screen
  const screenRef = useRef(null);

  const [bounds, setBounds] = useState({
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
  });

  // useEffect(() => {
  //   if (images?.[0] && selectedReadyMadeImage !== images[0]) {
  //     setSelectedReadyMadeImage(images[0]);
  //   }
  // }, [images, selectedReadyMadeImage, setSelectedReadyMadeImage]);

  useEffect(() => {
    const horizontalBound = Math.max(0, imageWidth - screenWidth);
    const verticalBound = Math.max(0, imageHeight - screenHeight);

    setBounds({
      left: -horizontalBound,
      top: -verticalBound,
      right: 0,
      bottom: 0,
    });
  }, [imageWidth, imageHeight, screenWidth, screenHeight]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      // setUploadedImage(imageUrl);
      setSelectedReadyMadeImage(imageUrl);
      setDisableButtons(false);
    }
  };

  useEffect(() => {
    if (!disableDefaultImage) {
      if (images && images.length > 0) {
        setSelectedReadyMadeImage(images[0]);
      } else {
        setSelectedReadyMadeImage("");
      }
    } else {
      setSelectedReadyMadeImage("");
    }
  }, [images, disableDefaultImage]);
  // Place outside component or inside useEffect if needed globally
  const generateImage = useCallback(async () => {
    // if (!textVisible) return; // skip if text is being hidden
    if (screenRef.current) {
      try {
        setIsCapturing(true); // Hide close button
        await new Promise((res) => setTimeout(res, 520)); // Wait for DOM to update
        const canvas = await html2canvas(screenRef.current, {
          backgroundColor: null,
          useCORS: true,
        });
        const dataUrl = canvas.toDataURL("image/png");
        selectedReadyMadeImageLink.current = dataUrl;
        setCroppedImage(dataUrl);
      } catch (error) {
        console.error("Failed to generate image", error);
      } finally {
        setIsCapturing(false); // Show close button again
      }
    }
  }, [screenRef, selectedReadyMadeImageLink]);

  // Call on state/text/sticker change
  useEffect(() => {
    const timeout = setTimeout(() => {
      generateImage();
    }, 500); // Adjust delay as needed

    return () => clearTimeout(timeout); // Clean up previous timeout
  }, [
    selectedReadyMadeImage,
    text,
    textColor,
    fontSize,
    fontWeight,
    fontFamily,
    outlineColor,
    textShadow,
    stickers,
    textVisible,
  ]);

  // useEffect(() => {
  //   console.log("Uploaded Image Changed:", uploadedImage);
  //   console.log("Ready Made Image Changed:", selectedReadyMadeImage);
  //   console.log(
  //     "Selected Ready Made Image Link:",
  //     selectedReadyMadeImageLink.current
  //   );
  // }, [uploadedImage, selectedReadyMadeImage, selectedReadyMadeImageLink]);

  const handleDownload = async () => {
    try {
      if (screenRef.current) {
        const canvas = await html2canvas(screenRef.current, {
          backgroundColor: null,
          useCORS: true,
        });

        const dataUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = "selected-image.png";
        link.click();
      }
    } catch (error) {
      console.error("Screenshot error:", error);
    }
  };

  const handleEmojiClick = (emojiData: any) => {
    setText((prev) => prev + emojiData.emoji);
  };

  useEffect(() => {
    if (editableRef.current && text) {
      editableRef.current.innerText = text;
    }
  }, [textVisible]);

  return (
    <div className="w-full h-[700px] py-4 flex flex-col items-center justify-start bg-gray-100 rounded-lg">
      {/* Phone Frame + Image */}
      <div
        className="relative border-2 border-dashed border-gray-400 rounded-md overflow-hidden"
        style={{ width: screenWidth, height: screenHeight }}
      >
        <div
          ref={screenRef}
          className="relative overflow-hidden"
          style={{
            width: screenWidth,
            height: screenHeight,
            zIndex: 1,
          }}
        >
          <Draggable
            bounds={bounds}
            onStop={() => {
              generateImage(); // fire and forget
            }}
          >
            <div
              style={{
                width: imageWidth,
                height: imageHeight,
                position: "absolute",
                cursor: "grab",
                top: 0,
                left: 0,
                transform: "scale(1.05)", // 👈 Zoom in slightly
                transformOrigin: "center", // 👈 Zoom from center
              }}
            >
              {uploadedImage || selectedReadyMadeImage ? (
                <Image
                  src={uploadedImage || selectedReadyMadeImage}
                  alt=""
                  width={imageWidth}
                  height={imageHeight}
                  style={{
                    userSelect: "none",
                    pointerEvents: "none",
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: imageWidth,
                    height: imageHeight,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <label
                    htmlFor="imageUpload"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-all text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Upload Image
                  </label>
                </div>
              )}
              <input
                id="imageUpload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </Draggable>

          {textVisible && (
            <Draggable
              bounds="parent"
              onStop={() => {
                generateImage(); // fire and forget
              }}
              cancel=".no-drag"
            >
              <div
                style={{
                  position: "absolute",
                  top: 200,
                  left: 25,
                  cursor: "move",
                }}
              >
                {/* Text container with close button */}
                <div style={{ position: "relative", display: "inline-block" }}>
                  <div
                    key="editable"
                    ref={editableRef}
                    contentEditable
                    suppressContentEditableWarning
                    onInput={(e) => setText(e.currentTarget.innerText)}
                    style={{
                      direction: "ltr",
                      color: textColor,
                      fontSize,
                      fontWeight,
                      fontFamily,
                      textAlign,
                      WebkitTextStroke: `1px ${outlineColor}`,
                      textShadow: textShadow
                        ? "2px 2px 4px rgba(0,0,0,0.5)"
                        : "none",
                      userSelect: "none",
                      padding: 4,
                      whiteSpace: "pre-wrap",
                      outline: "none",
                      backgroundColor: "transparent",
                      borderRadius: 4,
                      minWidth: 40,
                      minHeight: 40,
                    }}
                    className="outline-none"
                  />

                  {/* Close button */}

                  {!isCapturing && (
                    <button
                      className="no-drag"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent the event from bubbling up to Draggable
                        e.preventDefault(); // Optional, prevents default behavior
                        setTextVisible(false);
                        setText("Your text here");
                      }}
                      style={{
                        position: "absolute",
                        top: -10,
                        right: -10,
                        background: "rgba(0,0,0,0.6)",
                        color: "white",
                        border: "none",
                        borderRadius: "9999px",
                        width: 20,
                        height: 20,
                        fontSize: 12,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </Draggable>
          )}

          {stickers.map((src, index) => (
            <Draggable
              bounds="parent"
              key={index}
              onStop={() => {
                generateImage(); // fire and forget
              }}
              cancel=".no-drag"
            >
              <div
                className="absolute cursor-move"
                style={{
                  top: 100 + index * 20,
                  left: 50 + index * 20,
                }}
              >
                <div style={{ position: "relative", display: "inline-block" }}>
                  <Image
                    src={src}
                    alt={`sticker-${index}`}
                    width={80}
                    height={80}
                    className="w-20 h-20 select-none pointer-events-none"
                  />

                  {/* Close button */}
                  {!isCapturing && (
                    <button
                      className="no-drag"
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        const newStickers = [...stickers];
                        newStickers.splice(index, 1);
                        setStickers(newStickers);
                      }}
                      style={{
                        position: "absolute",
                        top: -10,
                        right: -10,
                        background: "rgba(0,0,0,0.6)",
                        color: "white",
                        border: "none",
                        borderRadius: "9999px",
                        width: 20,
                        height: 20,
                        fontSize: 12,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </Draggable>
          ))}
        </div>
      </div>
      {/* Sidebar Controls below frame - now horizontal */}
      {/* Wrapper for control bar and modal */}
      <div className="relative w-full flex flex-col items-center mx-2 mt-5">
        <div className="flex flex-row flex-wrap gap-4 p-4 bg-gray-800 rounded shadow justify-center">
          {/* Controls */}
          <button
            onClick={() => {
              if (!textVisible) setTextVisible(true); // show text if hidden
              setShowTextModal(true); // always open the text settings modal
            }}
            className="px-4 py-2 bg-purple-600 text-white rounded text-sm hover:bg-purple-700 transition"
          >
            Text
          </button>

          <label
            htmlFor="imageUpload"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition-all text-sm"
          >
            <Plus className="w-4 h-4" />
            Upload Image
          </label>
          <input
            id="imageUpload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />

          <button
            onClick={() => setShowStickerPicker(!showStickerPicker)}
            className="px-4 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition"
          >
            🧩 Stickers
          </button>

          <button
            onClick={() => setShowReadyMadeModal(true)}
            className="px-4 py-2 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700 transition"
          >
            Ready Made
          </button>

          {/* <button
            onClick={handleDownload}
            className="px-4 py-2 bg-blue-600 text-white rounded text-sm"
          >
            Download
          </button> */}
        </div>

        {/* Sticker Picker (unchanged) */}
        {showStickerPicker && (
          <div
            className="absolute z-50 bg-white p-3 rounded-lg shadow-lg w-[80%] max-w-sm text-xs"
            style={{ bottom: "100%", marginBottom: "0.5rem" }}
          >
            <div className="flex items-center mb-2">
              <h2 className="text-base font-semibold text-gray-800 mx-auto">
                Choose a sticker
              </h2>
              <button
                onClick={() => setShowStickerPicker(false)}
                className="text-gray-400 hover:text-gray-700 text-sm"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {availableStickers.map((src, i) => (
                <div
                  key={i}
                  className="w-16 h-16 cursor-pointer hover:scale-110 transition-transform relative"
                >
                  <Image
                    src={src}
                    alt={`sticker-${i}`}
                    width={64} // 16 * 4 = 64px
                    height={64} // 16 * 4 = 64px
                    className="w-16 h-16 select-none pointer-events-none"
                    onClick={() => setStickers([...stickers, src])}
                  />
                  <div
                    className="absolute inset-0"
                    onClick={() => setStickers([...stickers, src])}
                    style={{ cursor: "pointer" }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Move modal just above control bar */}
        {showTextModal && (
          <div
            className="absolute z-50 bg-white p-3 rounded-lg shadow-lg w-[80%] max-w-sm text-xs"
            style={{ bottom: "100%", marginBottom: "0.5rem" }}
          >
            <div className="flex items-center mb-2">
              <h2 className="text-base font-semibold text-gray-800 mx-auto">
                Text Settings
              </h2>
              <button
                onClick={() => setShowTextModal(false)}
                className="text-gray-400 hover:text-gray-700 text-sm"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              <label className="flex items-center gap-1">
                <span className="text-xs text-gray-700">Color</span>
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="w-6 h-6"
                />
              </label>

              <label className="flex items-center gap-1">
                <span className="text-xs text-gray-700">Outline</span>
                <input
                  type="color"
                  value={outlineColor}
                  onChange={(e) => setOutlineColor(e.target.value)}
                  className="w-6 h-6"
                />
              </label>

              <label className="flex items-center gap-1">
                <span className="text-xs text-gray-700">Size</span>
                <input
                  type="range"
                  min={12}
                  max={72}
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-24"
                />
              </label>

              <select
                value={fontWeight}
                onChange={(e) => setFontWeight(e.target.value)}
                className="px-1 py-0.5 rounded border text-xs"
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
              </select>

              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="px-1 py-0.5 rounded border text-xs"
              >
                <option value="Arial">Arial</option>
                <option value="Courier New">Courier New</option>
                <option value="Georgia">Georgia</option>
                <option value="Impact">Impact</option>
                <option value="Times New Roman">Times New Roman</option>
              </select>

              <label className="flex items-center gap-1">
                <span className="text-xs text-gray-700">Shadow</span>
                <input
                  type="checkbox"
                  checked={textShadow}
                  onChange={(e) => setTextShadow(e.target.checked)}
                  className="w-4 h-4"
                />
              </label>
            </div>
          </div>
        )}

        {showReadyMadeModal && (
          <div
            className="absolute z-50 bg-white p-3 rounded-lg shadow-lg w-[90%] max-w-2xl text-xs"
            style={{ bottom: "100%", marginBottom: "0.5rem" }}
          >
            <div className="flex items-center mb-2">
              <h2 className="text-base font-semibold text-gray-800 mx-auto">
                Choose Ready Made
              </h2>
              <button
                onClick={() => setShowReadyMadeModal(false)}
                className="text-gray-400 hover:text-gray-700 text-sm"
              >
                ✕
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto overflow-y-hidden px-2 custom-scrollbar">
              {readyMadeImages.map((src, i) => (
                <div
                  key={i}
                  className="w-24 h-24 relative cursor-pointer overflow-hidden rounded-md hover:scale-110 transition-transform bg-white shrink-0"
                  onClick={() => {
                    setSelectedReadyMadeImage(src); // ← add this
                    setShowReadyMadeModal(false); // ← already there
                  }}
                >
                  <Image
                    src={src}
                    alt={`ready-made-${i}`}
                    fill
                    className="object-contain rounded-md"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
