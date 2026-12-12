"use client";

import { Component, type ReactNode } from "react";

/**
 * The hero already works with no 3D accent, so a WebGL context loss or a
 * three.js runtime error should fall back to rendering nothing rather than
 * a broken canvas or a crashed page.
 */
export class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}
