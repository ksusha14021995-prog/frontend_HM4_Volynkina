interface TypingIndicatorProps {
  isVisible: boolean;
}

function TypingIndicator({ isVisible }: TypingIndicatorProps) {
  if (!isVisible) return null;

  return (
    <div className="typing-indicator-wrapper">
      <div className="typing-indicator" aria-label="Ассистент печатает">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

export default TypingIndicator;
