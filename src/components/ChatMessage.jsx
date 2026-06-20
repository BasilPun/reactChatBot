import botProfileIMG from '../assets/bot.jpeg';
import userProfileIMG from '../assets/user.png';
import './ChatMessage.css';

export function ChatMessage({message, sender, time}){
    //const {message, sender} = props;

    //{if true && do this}, called a guard operator
    return(
        <div className = {
        sender === "user" ? 
        "chat-message-user" : 
        "chat-message-bot"
        }>
        {sender === "bot" && (
            <img src = {botProfileIMG} className = "chat-message-profile"/>
        )}
        <div className = "chat-message-box">
            <div className = "chat-message-text"> {message} </ div>
            <div className = "chat-message-time"> {time} </div>
        </div>
        {sender === "user" && (
            <img src = {userProfileIMG} className = "chat-message-profile"/>
        )}
        </div>
    );
}