interface ZenControlsProps {
  isTyping: boolean
  isPaused: boolean
}

export default function ZenControls({
  isTyping,
  isPaused,
}: ZenControlsProps) {
  return (
    <p
      role="status"
      className="text-center font-mono text-xs text-text-muted sm:text-sm"
    >
      {!isTyping ? (
        'Start typing to begin'
      ) : !isPaused ? (
        <><kbd className="text-text">Esc</kbd> to pause</>
      ) : (
        <><kbd className="text-text">Space</kbd> to continue</>
      )}
    </p>
  )
}
