import { useState , useEffect} from 'react';
//components
import { ChatInput } from './components/ChatInput';
import { ChatMessages } from './components/ChatMessages';
import './App.css';


function App(){
  //chatMessages = currentState, set = updater function
  const [chatMessages, setChatMessages] = useState(() =>{
    const previousMessages = localStorage.getItem('messages');
    if (previousMessages === null){
      return []
    }
    else{
      return JSON.parse(previousMessages);
    }
  });

  useEffect(() =>{
    localStorage.setItem('messages', JSON.stringify(
      //only strings, no imgs. (loading spinner)
      chatMessages.filter(m => typeof m.message === 'string')
    ));
  }, [chatMessages]);

  return(
    <div className = "app-container">
      <ChatMessages
        chatMessages = {chatMessages}
      />
      <ChatInput
        chatMessages = {chatMessages}
        setChatMessages = {setChatMessages}
      />
    </ div>
  );
}

export default App
