import './App.css';
import Chat from "./components/Chat";
import { uploadFaqFromFile } from './utils/uploadFaq.js';

function App() {
  return (
    <div className='appen'>
      <h1>TechNova Kundtjänstbot</h1>
      <Chat />
      <button onClick={uploadFaqFromFile}>Ladda up FAQ</button>
    </div>
  );
}

export default App;
