import React, { useEffect, useRef, useState } from "react";
import "./FloatingWhatsApp.css";

// International format: country code and number, without the leading +.
const WHATSAPP_NUMBER = "923277883077";
const WHATSAPP_MESSAGE =
  "Hello! I visited your portfolio and would like to discuss a project or professional opportunity with you.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

// Pointer movement (in px) before a press counts as a drag rather than a click.
const DRAG_THRESHOLD = 6;
const EDGE_GAP = 8;
const KEY_STEP = 20;

export default function FloatingWhatsApp() {
  const wrapperRef = useRef(null);
  const drag = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    originLeft: 0,
    originTop: 0,
  });
  // null means "use the default bottom-right position from CSS".
  const [position, setPosition] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  // Keep the widget inside the visible viewport.
  const clamp = (left, top) => {
    const el = wrapperRef.current;
    const width = el ? el.offsetWidth : 0;
    const height = el ? el.offsetHeight : 0;
    return {
      left: Math.min(
        Math.max(EDGE_GAP, left),
        window.innerWidth - width - EDGE_GAP
      ),
      top: Math.min(
        Math.max(EDGE_GAP, top),
        window.innerHeight - height - EDGE_GAP
      ),
    };
  };

  useEffect(() => {
    const onResize = () => {
      setPosition((current) =>
        current ? clamp(current.left, current.top) : current
      );
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // clamp only reads the element size and window size, so it does not need to be a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    drag.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startY: event.clientY,
      originLeft: rect.left,
      originTop: rect.top,
    };
  };

  const handlePointerMove = (event) => {
    const state = drag.current;
    if (!state.active) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (!state.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      state.moved = true;
      setIsDragging(true);
      wrapperRef.current.setPointerCapture(event.pointerId);
    }
    setPosition(clamp(state.originLeft + dx, state.originTop + dy));
  };

  const endDrag = (event) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    if (drag.current.moved) {
      setIsDragging(false);
      wrapperRef.current.releasePointerCapture(event.pointerId);
    }
  };

  // Stops the click that follows a drag from opening WhatsApp.
  const handleClick = (event) => {
    if (drag.current.moved) {
      event.preventDefault();
      drag.current.moved = false;
    }
  };

  // Arrow keys move the widget, so keyboard users can reposition it too.
  const handleKeyDown = (event) => {
    const moves = {
      ArrowLeft: [-KEY_STEP, 0],
      ArrowRight: [KEY_STEP, 0],
      ArrowUp: [0, -KEY_STEP],
      ArrowDown: [0, KEY_STEP],
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const rect = wrapperRef.current.getBoundingClientRect();
    setPosition(clamp(rect.left + move[0], rect.top + move[1]));
  };

  const style = position
    ? { left: position.left, top: position.top, right: "auto", bottom: "auto" }
    : undefined;

  return (
    <div
      ref={wrapperRef}
      className={`floating-whatsapp${isDragging ? " is-dragging" : ""}`}
      style={style}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <span className="floating-whatsapp-tip" role="presentation">
        <strong>Let&apos;s Talk on WhatsApp</strong>
        <span>Available for Opportunities</span>
      </span>
      <a
        className="floating-whatsapp-btn"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Rai Muhammad Haider on WhatsApp. Use arrow keys to move this button."
        draggable={false}
        onClick={handleClick}
        onDragStart={(event) => event.preventDefault()}
        onKeyDown={handleKeyDown}
      >
        <i className="fab fa-whatsapp" aria-hidden="true" />
      </a>
    </div>
  );
}
