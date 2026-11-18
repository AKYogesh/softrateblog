import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext';
import './index.css';

console.log('>>> [TechPulse] main.jsx execution started!');

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('>>> [TechPulse ErrorBoundary caught error]:', error, info);
    this.setState({ info });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif', background: '#fee2e2', color: '#991b1b', minHeight: '100vh' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Application Render Error</h1>
          <p style={{ marginTop: '10px', fontSize: '16px' }}>{String(this.state.error?.message || this.state.error)}</p>
          <pre style={{ marginTop: '15px', background: '#ffffff', padding: '15px', borderRadius: '8px', overflow: 'auto', border: '1px solid #f87171' }}>
            {this.state.error?.stack}
          </pre>
          {this.state.info && (
            <pre style={{ marginTop: '15px', background: '#ffffff', padding: '15px', borderRadius: '8px', overflow: 'auto', border: '1px solid #f87171' }}>
              {this.state.info.componentStack}
            </pre>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Target container #root not found in document!');
  }
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <ErrorBoundary>
        <BrowserRouter>
          <AuthProvider>
            <App />
          </AuthProvider>
        </BrowserRouter>
      </ErrorBoundary>
    </React.StrictMode>
  );
  console.log('>>> [TechPulse] Root rendered successfully!');
} catch (err) {
  console.error('>>> [TechPulse] Top-level render exception:', err);
  const rootElement = document.getElementById('root');
  if (rootElement) {
    rootElement.innerHTML = `
      <div style="padding: 40px; font-family: sans-serif; background: #fee2e2; color: #991b1b;">
        <h1>Top Level Render Exception</h1>
        <p>${err.message}</p>
        <pre>${err.stack}</pre>
      </div>
    `;
  }
}
