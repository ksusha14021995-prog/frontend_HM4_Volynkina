import { Message as MessageType } from '../../types/message';

interface MessageProps {
  message: MessageType;
  variant: 'user' | 'assistant';
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function Message({ message, variant }: MessageProps) {
  return (
    <div className={`message-wrapper ${variant}`}>
      <div className="message-bubble">{message.content}</div>
      <span className="message-timestamp">{formatTime(message.timestamp)}</span>
    </div>
  );
}

export default Message;
