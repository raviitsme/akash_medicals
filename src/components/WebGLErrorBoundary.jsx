import React from 'react';

export class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully fall back to CSS visual when WebGL context fails
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export function Hero3DFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-48 w-48 animate-float-slow sm:h-64 sm:w-64">
        <div className="absolute inset-0 rounded-[2.5rem] bg-emeraldBrand-500/20 blur-2xl" />
        <div className="absolute left-1/2 top-0 h-full w-16 -translate-x-1/2 rounded-3xl bg-gradient-to-br from-emeraldBrand-400 via-emeraldBrand-600 to-emeraldBrand-800 shadow-emeraldGlow sm:w-20" />
        <div className="absolute left-0 top-1/2 h-16 w-full -translate-y-1/2 rounded-3xl bg-gradient-to-br from-emeraldBrand-400 via-emeraldBrand-600 to-emeraldBrand-800 shadow-emeraldGlow sm:h-20" />
      </div>
    </div>
  );
}
