import { createContext, useContext, useState } from 'react'
const ToastContext = createContext(() => {})
export function ToastProvider({ children }) {
  const [message, setMessage] = useState('')
  const notify = text => { setMessage(text); window.clearTimeout(window.__ffToast); window.__ffToast = window.setTimeout(() => setMessage(''), 2600) }
  return <ToastContext.Provider value={notify}>{children}{message && <div className="toast" role="status">{message}</div>}</ToastContext.Provider>
}
export const useToast = () => useContext(ToastContext)