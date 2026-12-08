import { useUI } from '../../context/UIContext'

// The little black message that appears at the bottom of the screen.
export default function Toast() {
  const { toast } = useUI()
  return (
    <div className={toast.visible ? 'toast on' : 'toast'} role="status" aria-live="polite">
      {toast.message}
    </div>
  )
}
