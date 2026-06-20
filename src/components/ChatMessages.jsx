import { useRef, useEffect } from 'react';
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css';

export function ChatMessages({chatMessages}){

    function useAutoScroll(dependencies){
        const chatMessagesRef = useRef(null);
        useEffect(() =>{
            const containerElem = chatMessagesRef.current;

            if(containerElem){
            containerElem.scrollTop = containerElem.scrollHeight;
            }

        },[dependencies]);

        return(
            chatMessagesRef
        );
    }

    const chatMessagesRef = useAutoScroll(chatMessages);

    return(
        <div className = "chat-messages-container"
        ref = {chatMessagesRef}>
            {chatMessages.length === 0 && (
                <p className = "welcome-message">
                    Welcome to the chatBot project! Send a message to begin chatting.
                </p>
            )}

            {chatMessages.map((chatMessage) =>{
                return(
                    <ChatMessage 
                    message = {chatMessage.message} 
                    sender = {chatMessage.sender}
                    key = {chatMessage.id}
                    time = {chatMessage.time}
                    />
                );
            })}
        </ div>
    );
} 
