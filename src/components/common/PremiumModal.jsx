import { useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";

/**
 * Premium Modal Component with Enhanced UX
 *
 * Features:
 * - Focus management & focus trap
 * - Keyboard navigation (ESC, Tab, Enter)
 * - Smooth animations
 * - Accessibility (ARIA labels, roles)
 * - Click-outside to close
 * - Body scroll lock
 */
export const Modal = ({ isOpen, onClose, title, children, size = "md" }) => {
  const modalRef = useRef(null);
  const previousActiveElement = useRef(null);

  // Size variants - responsive
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-full sm:max-w-lg",
    lg: "max-w-full sm:max-w-2xl",
    xl: "max-w-full sm:max-w-4xl",
  };

  // Handle ESC key
  const handleEscape = useCallback(
    (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    },
    [isOpen, onClose]
  );

  // Focus trap
  const handleTabKey = useCallback((e) => {
    if (!modalRef.current) return;

    const focusableElements = modalRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      // Shift + Tab
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else {
      // Tab
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  }, []);

  // Keyboard event handler
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleEscape(e);
      } else if (e.key === "Tab") {
        handleTabKey(e);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleEscape, handleTabKey]);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      // Store currently focused element
      previousActiveElement.current = document.activeElement;

      // Focus first focusable element in modal
      setTimeout(() => {
        if (modalRef.current) {
          const firstInput = modalRef.current.querySelector(
            "input, select, textarea, button:not([data-modal-close])"
          );
          if (firstInput) {
            firstInput.focus();
          }
        }
      }, 100);

      // Lock body scroll
      document.body.style.overflow = "hidden";
    } else {
      // Restore focus
      if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }

      // Unlock body scroll
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const modalContent = (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop with animation */}
      <div
        className="fixed inset-0 bg-[#222222] bg-opacity-75 transition-opacity duration-300 ease-out backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal container */}
      <div className="flex min-h-full items-end sm:items-center justify-center p-0 sm:p-4 md:p-6">
        {/* Modal content with animation */}
        <div
          ref={modalRef}
          className={`
            relative bg-white border-0 sm:border-[3px] border-[#222222] neo-shadow-xl
            ${sizeClasses[size]} w-full
            transform transition-all duration-300 ease-out
            animate-slideUp
            rounded-t-2xl sm:rounded-none
            max-h-[90vh] sm:max-h-none
          `}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b-[3px] border-[#222222] bg-gradient-to-r from-[#0e4c92] to-[#2d6db5]">
            <h2
              id="modal-title"
              className="text-lg sm:text-xl md:text-2xl font-bold text-white uppercase tracking-tight"
            >
              {title}
            </h2>
            <button
              onClick={onClose}
              data-modal-close
              className="
                text-white hover:bg-white hover:text-[#0e4c92]
                transition-all duration-200 p-2 sm:p-2.5
                border-[2px] border-white hover:border-[#222222]
                neo-shadow-sm hover:scale-110
                focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-50
              "
              aria-label="Close modal"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6 md:p-8 bg-white max-h-[calc(90vh-8rem)] sm:max-h-[calc(100vh-16rem)] overflow-y-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  );

  // Render in portal
  return createPortal(modalContent, document.body);
};
