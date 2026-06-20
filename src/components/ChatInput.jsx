import { useState } from 'react'
//import { Chatbot } from 'supersimpledev'
import { GoogleGenAI } from "@google/genai";
import dayjs from 'dayjs';
import './ChatInput.css';
import loadingSpinnerIMG from '../assets/loading-spinner.gif'

export function ChatInput({chatMessages, setChatMessages}){
    const[inputText, setInputText] = useState('');
    const[isLoading, setIsLoading] = useState(false);

    function saveInputText(event){
        setInputText(event.target.value);
    }

    async function sendMessage(){

        if (isLoading === true || inputText === ''){
        return;
        }

        const newChatmessages = [
            //... = spread operator, loads in data from chatMessages
            ...chatMessages,
            {
                message: inputText,
                sender: 'user',
                id: crypto.randomUUID(),
                time: dayjs().format('h:mm A')
            }
        ]
        setIsLoading(true);
        setInputText('');
        setChatMessages(newChatmessages);
        setChatMessages([
        ...newChatmessages,
        {
            message: <img src = {loadingSpinnerIMG} className = "loading-spinner" />,
            sender: 'bot',
            id: crypto.randomUUID(),
            time: null
        }
        ]);  

        const APIKEY = import.meta.env.VITE_GEMINI_KEY;

        //const response = await Chatbot.getResponseAsync(inputText);
        const ai = new GoogleGenAI({apiKey: APIKEY});

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: inputText,
        });


        setChatMessages([
            //... = spread operator, loads in data from chatMessages
            ...newChatmessages,
            {
                message: response.text,
                sender: 'bot',
                id: crypto.randomUUID(),
                time: dayjs().format('h:mm A')
            }
        ]);  
        setIsLoading(false);     
    }

    function checkKeyDown(event){
        if (event.key === 'Enter'){
            sendMessage();
        }
        else if(event.key === 'Escape'){
            setInputText('');
        }
    }

    function clearMessages(){
        setChatMessages([])
        localStorage.removeItem('messages');
    }

    return(
        <div className = "chat-input-container">
        <input 
            placeholder = "Send a message to ChatBot"
            size = "30"
            onChange = {saveInputText}
            value = {inputText}
            onKeyDown = {checkKeyDown}
            className = "chat-input">
            </input>
        <button
            onClick = {sendMessage}
            className = "send-button"
        >Send</button>
        <button
            onClick = {clearMessages}
            className = "clear-button">
            Clear
        </button>
        </ div>
    )
}
