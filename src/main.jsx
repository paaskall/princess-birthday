import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/theme.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Terjadi kendala saat menampilkan halaman.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          style={{
            maxWidth: '560px',
            margin: '64px auto',
            padding: '28px',
            borderRadius: '20px',
            background: '#ffffff',
            border: '2px solid #f7c6d6',
            color: '#3b232c',
            fontFamily: 'Nunito, sans-serif',
          }}
        >
          <h1 style={{ marginTop: 0, color: '#b8295c' }}>Ups, halaman gagal dimuat</h1>
          <p>{this.state.errorMessage}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Muat Ulang Halaman
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
