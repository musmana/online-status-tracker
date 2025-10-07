import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  // State management
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [lastChanged, setLastChanged] = useState(new Date())
  const [connectionType, setConnectionType] = useState('')
  const [downlink, setDownlink] = useState('')
  const [showNotification, setShowNotification] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState('')
  
  // Audio ref for notifications
  const onlineSoundRef = useRef(null)
  const offlineSoundRef = useRef(null)

  // Handle online status change
  const handleOnline = () => {
    setIsOnline(true)
    setLastChanged(new Date())
    setNotificationMessage('You are back online! 🎉')
    setShowNotification(true)
    
    // Play online sound if enabled
    if (onlineSoundRef.current) {
      onlineSoundRef.current.play().catch(e => console.log('Audio play failed:', e))
    }
    
    // Hide notification after 3 seconds
    setTimeout(() => setShowNotification(false), 3000)
  }

  const handleOffline = () => {
    setIsOnline(false)
    setLastChanged(new Date())
    setNotificationMessage('You are currently offline! ⚠️')
    setShowNotification(true)
    
    // Play offline sound if enabled
    if (offlineSoundRef.current) {
      offlineSoundRef.current.play().catch(e => console.log('Audio play failed:', e))
    }
    
    // Hide notification after 3 seconds
    setTimeout(() => setShowNotification(false), 3000)
  }

  // Update connection information
  const updateConnectionInfo = () => {
    if (navigator.connection) {
      setConnectionType(navigator.connection.effectiveType || 'unknown')
      setDownlink(navigator.connection.downlink ? `${navigator.connection.downlink} Mbps` : 'unknown')
    }
  }

  // Effect for event listeners
  useEffect(() => {
    // Add event listeners
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    
    // Listen for connection changes
    if (navigator.connection) {
      navigator.connection.addEventListener('change', updateConnectionInfo)
      updateConnectionInfo() // Initial call
    }

    // Create audio elements for notifications
    onlineSoundRef.current = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==')
    offlineSoundRef.current = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==')

    // Cleanup function
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      if (navigator.connection) {
        navigator.connection.removeEventListener('change', updateConnectionInfo)
      }
    }
  }, [])

  // Format time difference
  const formatTimeDifference = (date) => {
    const now = new Date()
    const diffInSeconds = Math.floor((now - date) / 1000)
    
    if (diffInSeconds < 60) {
      return `${diffInSeconds} second${diffInSeconds !== 1 ? 's' : ''} ago`
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60)
      return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`
    } else {
      const hours = Math.floor(diffInSeconds / 3600)
      return `${hours} hour${hours !== 1 ? 's' : ''} ago`
    }
  }

  // Simulate connection loss for testing
  const simulateConnectionLoss = () => {
    handleOffline()
  }

  // Simulate connection recovery for testing
  const simulateConnectionRecovery = () => {
    handleOnline()
  }

  return (
    <div className={`app ${isOnline ? 'online' : 'offline'}`}>
      {/* Notification Toast */}
      {showNotification && (
        <div className={`notification ${isOnline ? 'online' : 'offline'}`}>
          <div className="notification-content">
            <span className="notification-icon">
              {isOnline ? '✅' : '⚠️'}
            </span>
            <span className="notification-message">{notificationMessage}</span>
            <button 
              className="notification-close"
              onClick={() => setShowNotification(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <div className="container">
        {/* Header */}
        <header className="header">
          <h1>🌐 Online Status Tracker</h1>
          <p>Real-time internet connection monitoring</p>
        </header>

        <main className="main-content">
          {/* Status Card */}
          <div className="status-card">
            <div className="status-indicator">
              <div className={`status-dot ${isOnline ? 'online' : 'offline'}`}>
                <div className="pulse"></div>
              </div>
              <div className="status-text">
                <h2>You are currently</h2>
                <div className={`status ${isOnline ? 'online' : 'offline'}`}>
                  {isOnline ? 'ONLINE' : 'OFFLINE'}
                </div>
              </div>
            </div>

            {/* Connection Details */}
            <div className="connection-details">
              <div className="detail-item">
                <span className="detail-label">Last Status Change:</span>
                <span className="detail-value">
                  {lastChanged.toLocaleTimeString()}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Time Since Change:</span>
                <span className="detail-value">
                  {formatTimeDifference(lastChanged)}
                </span>
              </div>
              {connectionType && (
                <div className="detail-item">
                  <span className="detail-label">Connection Type:</span>
                  <span className="detail-value">
                    {connectionType.toUpperCase()}
                  </span>
                </div>
              )}
              {downlink && (
                <div className="detail-item">
                  <span className="detail-label">Download Speed:</span>
                  <span className="detail-value">{downlink}</span>
                </div>
              )}
            </div>
          </div>

          {/* Statistics */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <h3>Current Status</h3>
                <p className={`stat-value ${isOnline ? 'online' : 'offline'}`}>
                  {isOnline ? 'Connected' : 'Disconnected'}
                </p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🕒</div>
              <div className="stat-content">
                <h3>Last Update</h3>
                <p className="stat-value">
                  {lastChanged.toLocaleTimeString()}
                </p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🔔</div>
              <div className="stat-content">
                <h3>Notifications</h3>
                <p className="stat-value">Enabled</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🌍</div>
              <div className="stat-content">
                <h3>Real-time</h3>
                <p className="stat-value">Active</p>
              </div>
            </div>
          </div>

          {/* Features List */}
          <div className="features-section">
            <h3>Features</h3>
            <div className="features-grid">
              <div className="feature-item">
                <span className="feature-icon">🎯</span>
                <div className="feature-content">
                  <h4>Real-time Monitoring</h4>
                  <p>Instantly detects when you go online or offline</p>
                </div>
              </div>

              <div className="feature-item">
                <span className="feature-icon">🔔</span>
                <div className="feature-content">
                  <h4>Smart Notifications</h4>
                  <p>Get notified immediately when status changes</p>
                </div>
              </div>

              <div className="feature-item">
                <span className="feature-icon">📊</span>
                <div className="feature-content">
                  <h4>Connection Details</h4>
                  <p>View connection type and speed information</p>
                </div>
              </div>

              <div className="feature-item">
                <span className="feature-icon">⚡</span>
                <div className="feature-content">
                  <h4>Lightweight</h4>
                  <p>Minimal resource usage, maximum reliability</p>
                </div>
              </div>
            </div>
          </div>

          {/* Testing Section */}
          <div className="testing-section">
            <h3>Test Connection Status</h3>
            <p>Simulate connection changes to test the tracker</p>
            <div className="test-buttons">
              <button 
                className="test-btn offline-test"
                onClick={simulateConnectionLoss}
              >
                Simulate Offline
              </button>
              <button 
                className="test-btn online-test"
                onClick={simulateConnectionRecovery}
              >
                Simulate Online
              </button>
            </div>
          </div>

          {/* Instructions */}
          <div className="instructions">
            <h3>How It Works</h3>
            <div className="steps">
              <div className="step">
                <span className="step-number">1</span>
                <p>The app listens to browser online/offline events</p>
              </div>
              <div className="step">
                <span className="step-number">2</span>
                <p>When your connection changes, the UI updates instantly</p>
              </div>
              <div className="step">
                <span className="step-number">3</span>
                <p>You get visual and audio notifications for changes</p>
              </div>
              <div className="step">
                <span className="step-number">4</span>
                <p>All event listeners are properly cleaned up</p>
              </div>
            </div>
          </div>
        </main>

        <footer className="footer">
          <div className="footer-content">
            <p>
              Built with React & Vite • 
              Real-time connection monitoring •
              Deployed by musmana
            </p>
            <p className="footer-note">
              This app works entirely in your browser and respects your privacy.
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App