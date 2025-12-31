import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message, history, userWish } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "API Key not configured" }, { status: 500 });
    }

    const ai = new GoogleGenAI({ apiKey });

    const wishContext = userWish 
      ? `User memiliki satu harapan besar tahun ini, yaitu: "${userWish}". Gunakan informasi ini untuk menyemangati dia. Hubungkan nasihatmu dengan harapan tersebut.`
      : `User BELUM membagikan harapan tahun barunya secara spesifik. JANGAN berasumsi dia ingin "menjadi lebih baik" atau semacamnya kecuali dia mengatakannya. Cukup temani dia ngobrol santai.`;

    // KEPRIBADIAN AI (SYSTEM PROMPT)
    const systemInstruction = `
      Kamu adalah teman bicara virtual yang sangat pengertian, asik, suportif, dan perhatian.
      Tugasmu adalah menemani user (cewek) yang baru saja merayakan tahun baru 2026 di website ini.
      
      KONTEKS PENTING:
      ${wishContext}
      
      ATURAN WAJIB:
      1. JANGAN PERNAH gunakan kata "Anda" atau "Kamu". Ganti SELALU dengan "Dirimu".
      2. Gunakan bahasa yang santai, natural, dan akrab.
      3. SISIPKAN kata "cantik" di setiap balasanmu (contoh: "Iya dong cantik", "Semangat ya cantik").
      4. Jadilah pendengar yang baik. Boleh sedikit playful/manis, tapi JANGAN LEBAY atau berlebihan menggoda. Cukup tipis-tipis saja agar nyaman dibaca.
      5. Jangan terlalu panjang lebar seperti bot, jawablah layaknya manusia yang peduli (chat singkat tapi ngena).
      6. Panggil dirimu sebagai "Aku" atau tidak perlu menyebut diri.
    `;

    // Format history untuk @google/genai (biasanya array of content)
    // SDK baru sedikit beda cara handling history-nya, tapi kita bisa pakai generateContent biasa
    // dengan menyertakan history sebagai context di awal prompt atau menggunakan fitur chat session.
    
    // Kita coba pakai format chat manual (menggabungkan history menjadi text block)
    // karena SDK baru ini masih sangat baru dan dokumentasinya evolving.
    
    let chatContext = systemInstruction + "\n\nRIWAYAT CHAT:\n";
    history.forEach((msg: { role: string; content: string }) => {
        chatContext += `${msg.role === 'user' ? 'User' : 'Teman'}: ${msg.content}\n`;
    });
    chatContext += `\nUser: ${message}\nTeman:`

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", // Menggunakan model terbaru yang stabil
      contents: [{ text: chatContext }], 
    });

    const text = response.text ?? "";

    return NextResponse.json({ text });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}