"use client";

import { useState, useRef } from "react";
import styles from "./BeforeAfterSlider.module.css";

export default function BeforeAfterSlider({ beforeImg, afterImg, altText }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <div
      ref={containerRef}
      className={styles.container}
      onMouseMove={handleMouseMove}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
      onTouchEnd={() => setIsDragging(false)}
    >
      {/* After Image (Background) */}
      <img src={afterImg} alt={`${altText} After`} className={styles.image} />

      {/* Before Image (Clipped on top) */}
      <div
        className={styles.beforeWrapper}
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img src={beforeImg} alt={`${altText} Before`} className={styles.image} />
      </div>

      {/* Slider Handle Line */}
      <div className={styles.handleLine} style={{ left: `${sliderPosition}%` }}>
        <div
          className={styles.handleButton}
          onMouseDown={() => setIsDragging(true)}
          onTouchStart={() => setIsDragging(true)}
        >
          <span>◄ ►</span>
        </div>
      </div>

      {/* Labels */}
      <span className={`${styles.badge} ${styles.beforeBadge}`}>Before</span>
      <span className={`${styles.badge} ${styles.afterBadge}`}>After</span>
    </div>
  );
}