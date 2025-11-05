import { ChatOllama } from "@langchain/community/chat_models/ollama";
import { RunnableSequence } from "@langchain/core/runnables";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { answerTemplate } from "./promtTemplates.mjs";

const prompt = answerTemplate;

const model = new ChatOllama({
  model: "llama3.1:8b",
  temperature: 0.0,
});

export const chain = RunnableSequence.from([
  prompt,
  model,
  new StringOutputParser(),
]);


/*export async function makeChain(retriever, llm) {
  return {
    call: async ({ question }) => {
      const docs = await retriever.getRelevantDocuments(question);

      if (docs.length === 0) {
        return {
          text: "Tyvärr, jag kan bara svara på frågor om TechNova, produkter, leveranser eller garantier.",
          sourceDocuments: []
        };
      }

      // Kombinera FAQ-rader till en textblock
      const combinedText = docs.map(d => d.content).join("\n");

      // Ollama LLM: använd generate()
      const response = await llm.generate([
        {
          role: "user",
          content: `Du är TechNova kundtjänst. Svara på frågan: "${question}" med hjälp av följande info:\n${combinedText}`
        }
      ]);

      const answer = response.results[0].content;

      return { text: answer, sourceDocuments: docs };
    }
  };
}*/
