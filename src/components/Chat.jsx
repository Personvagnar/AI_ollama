import "./chat.css";
import { useState, useEffect } from "react";
import { chain } from "../langchain/chain.js";
import { supabaseClient } from "../utils/supabaseClient.js";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDocument = async () => {
      const { data: chunks, error } = await supabaseClient
        .from("faq_chunks")
        .select("content");

        if (error) {
          console.log(error);
          return;
        }

        setContext(chunks.map(c => c.content).join("\n\n"));
    };
    fetchDocument();
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;
    setLoading(true);

    const userMsg = {role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);

    try {
      const reply = await chain.invoke({ input, context });
      const botMsg = { role: "assistant", content: reply };
      setMessages(prev => [...prev, botMsg]);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setInput("");
    }
  };

  return (
    <section className="chat">
      <section className="messages-container">
        {messages.map((m, i) => (
          <article
            key={i}
            className={`message ${m.role === "assistant" ? "assistant" : "user"}`}
          >
            {m.content}
          </article>
        ))}
      </section>
      <section className="user-container">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Skriv fråga..."
        />
        <button onClick={handleSend} disabled={loading}>
          {loading ? "Tänker..." : "Skicka"}
        </button>
      </section>
    </section>
  )
}

export default Chat;


/*import { useState, useEffect } from "react";
import { makeRetriever } from "../langchain/vectorstore.js";
import { makeChain } from "../langchain/chain.js";
import { Ollama } from "ollama";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [chain, setChain] = useState(null);

  useEffect(() => {
    async function init() {
      const retriever = await makeRetriever();
      const llm = new Ollama({ model: "llama3.1:8b" });
      const c = await makeChain(retriever, llm);
      setChain(c);
    }
    init();
  }, []);

    async function handleSend() {
    if (!input || !chain) return;

    // Lägg till användarens meddelande
    setMessages(prev => [...prev, { role: "user", text: input }]);

    try {
        // Anropa kedjan (chain.call) med frågan
        const res = await chain.call({ question: input });
        console.log(chain);

        // Lägg till assistentens svar
        setMessages(prev => [
        ...prev,
        { role: "assistant", text: res.text, sources: res.sourceDocuments }
        ]);
    } catch (error) {
        console.error("Fel vid generering av svar:", error);
        setMessages(prev => [
        ...prev,
        { role: "assistant", text: "Oj, något gick fel när jag försökte svara." }
        ]);
    }

    // Rensa inputfältet
    setInput("");
    }

  return (
    <div>
      <div style={{ minHeight: "300px", border: "1px solid gray", padding: "1rem" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: "0.5rem" }}>
            <b>{m.role}:</b> {m.text}
            {m.sources && (
              <div style={{ fontSize: "0.8rem", color: "gray" }}>
                Källor: {m.sources.map(s => s.metadata?.chunkIndex).join(", ")}
              </div>
            )}
          </div>
        ))}
      </div>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Skriv fråga..."
      />
      <button onClick={handleSend}>Skicka</button>
    </div>
  );
}*/
