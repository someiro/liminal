"use client";

import Cropper, { type Area } from "react-easy-crop";
import { useCallback, useEffect, useRef, useState } from "react";

import styles from "./upload.module.css";

type UploadValue = {
  file: Blob | null;
  preview: string;
};

type UploadProps = {
  value: UploadValue;
  onChange: (value: UploadValue) => void;
};

const loadImage = (source: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("画像を読み込めませんでした。"));
    image.src = source;
  });

const canvasToBlob = (canvas: HTMLCanvasElement): Promise<Blob> =>
  new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
          return;
        }
        reject(new Error("画像を書き出せませんでした。"));
      },
      "image/jpeg",
      0.9,
    );
  });

const Upload = ({ value, onChange }: UploadProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [editingImage, setEditingImage] = useState("");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!editingImage) return;
    return () => URL.revokeObjectURL(editingImage);
  }, [editingImage]);

  const onCropComplete = useCallback(
    (_croppedArea: Area, completedArea: Area) => {
      setCroppedAreaPixels(completedArea);
    },
    [],
  );

  const selectFile = (file: File) => {
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setErrorMessage("JPG または PNG の画像を選択してください。");
      return;
    }

    setErrorMessage("");
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setCroppedAreaPixels(null);
    setEditingImage(URL.createObjectURL(file));
  };

  const createThumbnail = async () => {
    if (!croppedAreaPixels || !editingImage) return;

    let file: Blob;
    try {
      const image = await loadImage(editingImage);
      const canvas = document.createElement("canvas");
      canvas.width = 1280;
      canvas.height = 720;

      const context = canvas.getContext("2d");
      if (!context) {
        throw new Error("画像を処理できませんでした。");
      }

      context.drawImage(
        image,
        croppedAreaPixels.x,
        croppedAreaPixels.y,
        croppedAreaPixels.width,
        croppedAreaPixels.height,
        0,
        0,
        canvas.width,
        canvas.height,
      );

      file = await canvasToBlob(canvas);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "画像の処理に失敗しました。",
      );
      return;
    }

    const preview = URL.createObjectURL(file);
    onChange({ file, preview });
    setErrorMessage("");
    setEditingImage("");
  };

  return (
    <div className={styles.container}>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        className={styles.hiddenInput}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            selectFile(file);
          }
          e.target.value = "";
        }}
      />

      {errorMessage && (
        <p className={styles.error} role="alert">
          {errorMessage}
        </p>
      )}

      {!editingImage && (
        <button
          type="button"
          className={styles.dropArea}
          aria-label="サムネイル画像を選択"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();

            const file = e.dataTransfer.files?.[0];

            if (file) {
              selectFile(file);
            }
          }}
        >
          {value.preview ? (
            <img
              src={value.preview}
              alt="サムネイルのプレビュー"
              className={styles.preview}
              width={640}
              height={360}
            />
          ) : (
            <div className={styles.placeholder}>
              <p>画像をドラッグ＆ドロップ</p>
              <p>またはクリックして選択</p>
            </div>
          )}
        </button>
      )}

      {editingImage && (
        <div className={styles.editorWrapper}>
          <div className={styles.cropperWrapper}>
            <Cropper
              image={editingImage}
              crop={crop}
              zoom={zoom}
              aspect={16 / 9}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </div>

          <div className={styles.controls}>
            <input
              type="range"
              aria-label="画像の拡大率"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
            />

            <div className={styles.buttons}>
              <button type="button" onClick={() => setEditingImage("")}>
                キャンセル
              </button>

              <button
                type="button"
                disabled={!croppedAreaPixels}
                onClick={createThumbnail}
              >
                完了
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Upload;
export type { UploadProps, UploadValue };
