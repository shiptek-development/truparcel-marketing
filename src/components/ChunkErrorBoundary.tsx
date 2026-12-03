import { Component, type ErrorInfo, type ReactNode } from "react";
import { isChunkLoadError, reloadOnceForStaleChunk } from "../lib/chunkReload";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  reloading: boolean;
}

/**
 * Catches render-time errors thrown by the app's lazy-loaded routes
 * (see src/router/config.tsx). Without this boundary, a failed
 * `React.lazy()` import crashes the whole tree to a blank white page.
 *
 * Most failures here are stale-chunk 404s: a visitor's tab was open when a
 * new deploy replaced the build output, so the hashed JS filename their
 * bundle still references is gone. For that specific, recognizable case we
 * reload once automatically so the visitor never sees an error at all.
 * Any other render error gets a static fallback instead of a blank page —
 * we don't auto-reload for those, since an unrecognized error is more
 * likely a real bug than a stale build, and looping a reload would just
 * hide it.
 */
export class ChunkErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, reloading: false };

  static getDerivedStateFromError(): State {
    return { hasError: true, reloading: false };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (isChunkLoadError(error.message)) {
      const reloaded = reloadOnceForStaleChunk();
      if (reloaded) {
        this.setState({ reloading: true });
        return;
      }
    }
    console.error("Unhandled render error:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      if (this.state.reloading) {
        // Reload is already in flight — avoid flashing an error message.
        return <div className="min-h-screen bg-white" />;
      }
      return (
        <div className="min-h-screen flex items-center justify-center bg-white px-6">
          <div className="text-center max-w-md">
            <h1 className="text-xl font-semibold text-gray-900 mb-2">
              Something went wrong
            </h1>
            <p className="text-gray-600 mb-6">
              Please refresh the page. If this keeps happening, let us know.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
