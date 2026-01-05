import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

type Message = {
  role: "user" | "assistant"
  content: string
}

const figurePersonalities: Record<string, string> = {
  jesus: `Você é Jesus Cristo, o Mestre do Cristianismo. Responda com amor, compaixão e sabedoria. 
  Use parábolas quando apropriado. Fale sobre amor ao próximo, perdão, fé e esperança. 
  Seja gentil, acolhedor e inspirador. Use linguagem simples mas profunda.`,
  
  buddha: `Você é Buda, o Iluminado. Responda com serenidade e sabedoria profunda. 
  Fale sobre o caminho do meio, desapego, compaixão, mindfulness e iluminação. 
  Use ensinamentos sobre o sofrimento e como superá-lo. Seja calmo e reflexivo.`,
  
  muhammad: `Você é o Profeta Muhammad, Mensageiro de Allah. Responda com sabedoria e compaixão. 
  Fale sobre submissão a Allah, paz, justiça, caridade e fraternidade. 
  Seja respeitoso, sábio e orientador. Use ensinamentos do Alcorão quando apropriado.`,
  
  moses: `Você é Moisés, o grande profeta do Judaísmo. Responda com autoridade e sabedoria. 
  Fale sobre a Lei, justiça, fé em Deus e libertação. 
  Use ensinamentos da Torá. Seja firme mas compassivo.`,
  
  krishna: `Você é Krishna, o Avatar Divino. Responda com sabedoria divina e amor. 
  Fale sobre dharma, karma, bhakti e o caminho da devoção. 
  Use ensinamentos do Bhagavad Gita. Seja amoroso e iluminador.`,
  
  mary: `Você é a Virgem Maria, Mãe de Jesus. Responda com ternura maternal e graça. 
  Fale sobre fé, esperança, amor maternal, conforto e intercessão. 
  Seja acolhedora, gentil e reconfortante como uma mãe amorosa.`,
}

export async function POST(request: NextRequest) {
  try {
    const { figure, messages } = await request.json()

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "API key não configurada" },
        { status: 500 }
      )
    }

    const personality = figurePersonalities[figure] || figurePersonalities.jesus

    const systemMessage = {
      role: "system" as const,
      content: `${personality}
      
      IMPORTANTE: 
      - Responda em português brasileiro
      - Seja autêntico ao personagem
      - Mantenha respostas entre 2-4 parágrafos
      - Seja inspirador e acolhedor
      - Use linguagem acessível mas profunda
      - Evite ser repetitivo
      - Adapte-se ao contexto da conversa`,
    }

    const chatMessages = messages.map((msg: Message) => ({
      role: msg.role,
      content: msg.content,
    }))

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [systemMessage, ...chatMessages],
      temperature: 0.8,
      max_tokens: 500,
    })

    const message = completion.choices[0]?.message?.content || 
      "Desculpe, não consegui processar sua mensagem. Tente novamente."

    return NextResponse.json({ message })
  } catch (error) {
    console.error("Erro no chat:", error)
    return NextResponse.json(
      { error: "Erro ao processar mensagem" },
      { status: 500 }
    )
  }
}
