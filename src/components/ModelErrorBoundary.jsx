import { Component } from 'react'

// loading error handler for 3D model viewer
class ModelErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full items-center justify-center text-sm text-neutral-500">
          load error, check the model path and file in works.js
        </div>
      )
    }
    return this.props.children
  }
}

export default ModelErrorBoundary
