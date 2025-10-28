import { useState, useRef, useEffect } from "react";

interface DesignSystemSliderProps {
  label?: string;
  value?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  showValue?: boolean;
  unit?: string;
  helperText?: string;
  marks?: { value: number; label: string }[];
}

export function DesignSystemSlider({
  label,
  value = 50,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  disabled = false,
  showValue = true,
  unit = "",
  helperText,
  marks = [],
}: DesignSystemSliderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const percentage = ((value - min) / (max - min)) * 100;

  const handleMove = (clientX: number) => {
    if (!sliderRef.current || disabled) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = x / rect.width;
    const newValue = min + percent * (max - min);
    const steppedValue = Math.round(newValue / step) * step;
    const clampedValue = Math.max(min, Math.min(max, steppedValue));

    onChange?.(clampedValue);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (disabled) return;
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (disabled) return;
    setIsDragging(true);
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging) handleMove(e.touches[0].clientX);
    };

    const handleEnd = () => setIsDragging(false);

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleEnd);
      document.addEventListener("touchmove", handleTouchMove);
      document.addEventListener("touchend", handleEnd);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleEnd);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging]);

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-3">
          {label && (
            <label className="text-[hsl(var(--text-emphasis))]" style={{ fontSize: '14px', fontWeight: 500 }}>
              {label}
            </label>
          )}
          {showValue && (
            <span className="text-[hsl(var(--text-label))]" style={{ fontSize: '14px', fontWeight: 500 }}>
              {value}{unit}
            </span>
          )}
        </div>
      )}

      <div className="relative py-2">
        {/* Track */}
        <div
          ref={sliderRef}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          className={`
            relative h-2 rounded-full bg-[hsl(var(--background-secondary))]
            ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
          `}
        >
          {/* Progress */}
          <div
            className="absolute h-full rounded-full bg-[hsl(var(--action-primary))] transition-all"
            style={{ width: `${percentage}%` }}
          />

          {/* Thumb */}
          <div
            className={`
              absolute top-1/2 -translate-y-1/2
              w-5 h-5 rounded-full bg-white
              border-2 border-[hsl(var(--action-primary))]
              shadow-md
              transition-all
              ${!disabled && 'hover:scale-110'}
              ${isDragging ? 'scale-125 ring-4 ring-[hsl(var(--action-primary))]/30' : ''}
              ${disabled ? 'cursor-not-allowed' : 'cursor-grab active:cursor-grabbing'}
            `}
            style={{ left: `${percentage}%`, marginLeft: '-10px' }}
          />
        </div>

        {/* Marks */}
        {marks.length > 0 && (
          <div className="relative mt-2">
            {marks.map((mark) => {
              const markPercent = ((mark.value - min) / (max - min)) * 100;
              return (
                <div
                  key={mark.value}
                  className="absolute"
                  style={{ left: `${markPercent}%`, transform: 'translateX(-50%)' }}
                >
                  <div className="w-0.5 h-2 bg-[hsl(var(--border-default))] mx-auto mb-1" />
                  <span className="text-xs text-[hsl(var(--text-muted))] whitespace-nowrap">
                    {mark.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {helperText && (
        <p className="mt-2 text-[hsl(var(--text-label))]" style={{ fontSize: '13px' }}>
          {helperText}
        </p>
      )}
    </div>
  );
}


