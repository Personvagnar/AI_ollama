import { supabaseClient } from "./supabaseClient";

export async function uploadFaqFromFile() {
  try {
    const response = await fetch("/2rpk_1761296419722_technova-ab-faq-policydokument.txt");
    const text = await response.text();

    const chunks = text
      .split(/\n{2,}/)
      .map(chunk => chunk.trim())
      .filter(Boolean);

    for (let i = 0; i < chunks.length; i++) {
      const { data, error } = await supabaseClient
        .from("faq_chunks")
        .insert([{ content: chunks[i], metadata: { chunkIndex: i } }]);

      if (error) console.error("Fel vid upload:", error);
      else console.log("Chunk uppladdad:", chunks[i].slice(0, 50), "...");
    }

    console.log("Alla chunks uppladdade!");
  } catch (err) {
    console.error("Fel vid läsning av fil:", err);
  }
}
