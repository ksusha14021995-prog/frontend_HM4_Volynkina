import { useRef, useEffect } from 'react';
import { Message as MessageType } from '../../types/message';
import Message from './Message';
import TypingIndicator from './TypingIndicator';

interface MessageListProps {
  messages: MessageType[];
  isLoading: boolean;
}

function MessageList({ messages, isLoading }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="chat-messages" role="log" aria-live="polite" aria-label="Чат">
      {messages.length === 0 && !isLoading && (
        <div className="chat-empty">
          <div className="chat-empty-icon" aria-hidden="true">💬</div>
          <p>Начните диалог — напишите первое сообщение</p>
        </div>
      )}

      {messages.map((msg) => (
        <Message key={msg.id} message={msg} variant={msg.role} />
      ))}

      <TypingIndicator isVisible={isLoading} />

      <div ref={bottomRef} className="chat-scroll-anchor" />
    </div>
  );
}

export default MessageList;
