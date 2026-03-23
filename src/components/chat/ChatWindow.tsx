import { useState } from 'react';
import { Message as MessageType } from '../../types/message';
import MessageList from './MessageList';
import InputArea from './InputArea';

const MOCK_REPLIES: string[] = [
  'Привет! Чем могу помочь?',
  'Это очень интересный вопрос. Давайте разберёмся вместе.',
  'Понял вас. Могу предложить несколько вариантов решения.',
  'Отличная идея! Расскажите подробнее.',
  'Конечно, я готов помочь с этим.',
  'Хороший вопрос! Вот что я об этом думаю…',
  'Позвольте уточнить детали, чтобы дать вам наиболее точный ответ.',
];

function getRandomReply(): string {
  return MOCK_REPLIES[Math.floor(Math.random() * MOCK_REPLIES.length)];
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function ChatWindow() {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  function handleSend(content: string) {
    const userMessage: MessageType = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const timerId = setTimeout(() => {
      const assistantMessage: MessageType = {
        id: generateId(),
        role: 'assistant',
        content: getRandomReply(),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timerId);
  }

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-header-avatar" aria-hidden="true">🤖</div>
        <div className="chat-header-info">
          <h2>Ассистент</h2>
          <span>{isLoading ? 'печатает…' : 'онлайн'}</span>
        </div>
      </div>
      <MessageList messages={messages} isLoading={isLoading} />
      <InputArea onSend={handleSend} isLoading={isLoading} />
    </div>
  );
}

export default ChatWindow;
