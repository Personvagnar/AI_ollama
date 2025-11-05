import { SupabaseVectorStore } from "@langchain/community/vectorstores/supabase";
import { OllamaEmbeddings } from "@langchain/community/embeddings/ollama";
import { supabaseClient } from "../supabaseClient.js";

const embeddings = new OllamaEmbeddings({
  model: "nomic-embed-text",
});

export const vectorStore = new SupabaseVectorStore(embeddings, {
  client: supabaseClient,
  tableName: "faq_chunks",
  queryName: "match_documents",
});



/*import { supabaseClient } from "../utils/supabaseClient";

export async function makeRetriever() {
  // Hämta alla FAQ-rader
  const { data, error } = await supabaseClient
    .from("faq_chunks")
    .select("*");

  if (error) {
    console.error("Fel vid hämtning av FAQ:", error);
    return null;
  }

  // Returnera ett in-memory retriever-liknande objekt
  return {
    getRelevantDocuments: async (query) => {
      if (!query) return [];

      const lowerQuery = query.toLowerCase();

      return data.filter(d =>
        lowerQuery
          .split(" ")
          .some(word => d.content.toLowerCase().includes(word))
      );
    }
  };
}*/
