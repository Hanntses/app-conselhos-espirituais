"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Loader2, Plus, Sparkles, Heart, Star, Moon, Sun, Zap, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

type SpiritualFigure = {
  id: string
  name: string
  icon: React.ReactNode
  gradient: string
  description: string
  greeting: string
}

type Message = {
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const spiritualFigures: SpiritualFigure[] = [
  {
    id: "jesus",
    name: "Jesus Cristo",
    icon: <Heart className="w-8 h-8 sm:w-10 md:w-12" />,
    gradient: "from-rose-400 via-pink-500 to-red-500",
    description: "Mestre do Cristianismo",
    greeting: "Paz esteja contigo, meu filho. Como posso iluminar seu caminho hoje?",
  },
  {
    id: "buddha",
    name: "Buda",
    icon: <Star className="w-8 h-8 sm:w-10 md:w-12" />,
    gradient: "from-amber-400 via-orange-500 to-yellow-500",
    description: "O Iluminado",
    greeting: "Que a paz interior esteja com você. Qual sabedoria você busca?",
  },
  {
    id: "muhammad",
    name: "Profeta Muhammad",
    icon: <Moon className="w-8 h-8 sm:w-10 md:w-12" />,
    gradient: "from-emerald-400 via-teal-500 to-cyan-500",
    description: "Mensageiro de Allah",
    greeting: "As-salamu alaykum. Como posso guiá-lo na jornada da fé?",
  },
  {
    id: "moses",
    name: "Moisés",
    icon: <Zap className="w-8 h-8 sm:w-10 md:w-12" />,
    gradient: "from-blue-400 via-indigo-500 to-purple-500",
    description: "Profeta do Judaísmo",
    greeting: "Shalom. Que sabedoria das escrituras você procura?",
  },
  {
    id: "krishna",
    name: "Krishna",
    icon: <Sun className="w-8 h-8 sm:w-10 md:w-12" />,
    gradient: "from-violet-400 via-purple-500 to-fuchsia-500",
    description: "Avatar Divino",
    greeting: "Namaste. Como posso ajudá-lo em sua jornada espiritual?",
  },
  {
    id: "mary",
    name: "Virgem Maria",
    icon: <Shield className="w-8 h-8 sm:w-10 md:w-12" />,
    gradient: "from-sky-400 via-blue-500 to-indigo-500",
    description: "Mãe de Jesus",
    greeting: "Que a graça divina esteja com você, meu filho. Como posso confortá-lo?",
  },
]

export default function Home() {
  const [selectedFigure, setSelectedFigure] = useState<string>("")
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const currentFigure = spiritualFigures.find((f) => f.id === selectedFigure)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const startConversation = (figureId: string) => {
    const figure = spiritualFigures.find((f) => f.id === figureId)
    if (figure) {
      setSelectedFigure(figureId)
      setMessages([
        {
          role: "assistant",
          content: figure.greeting,
          timestamp: new Date(),
        },
      ])
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }

  const sendMessage = async () => {
    if (!input.trim() || !selectedFigure || loading) return

    const userMessage: Message = {
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          figure: selectedFigure,
          messages: [...messages, userMessage],
        }),
      })

      const data = await response.json()

      const assistantMessage: Message = {
        role: "assistant",
        content: data.message,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      const errorMessage: Message = {
        role: "assistant",
        content: "Desculpe, não consegui processar sua mensagem. Tente novamente.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const resetChat = () => {
    setSelectedFigure("")
    setMessages([])
    setInput("")
  }

  if (!selectedFigure) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 shadow-2xl">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative max-w-5xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="relative">
                <Sparkles className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 animate-pulse" />
                <div className="absolute inset-0 blur-xl bg-white/30 animate-pulse"></div>
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Divine Connect
              </h1>
            </div>
            <p className="text-purple-100 text-base sm:text-lg md:text-xl lg:text-2xl font-light max-w-2xl mx-auto px-4">
              Conecte-se com grandes mestres espirituais e receba orientação divina personalizada
            </p>
          </div>
        </div>

        {/* Selection Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 text-white px-4">
            Escolha seu guia espiritual
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {spiritualFigures.map((figure) => (
              <Card
                key={figure.id}
                className="group relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-slate-700 hover:border-transparent transition-all duration-500 cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
                onClick={() => startConversation(figure.id)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${figure.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                <div className="relative p-6 sm:p-8 text-center space-y-3 sm:space-y-4">
                  <div className={`inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br ${figure.gradient} text-white shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    {figure.icon}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-300">
                    {figure.name}
                  </h3>
                  <p className="text-sm text-slate-400 group-hover:text-slate-300">
                    {figure.description}
                  </p>
                  <Button className={`w-full bg-gradient-to-r ${figure.gradient} hover:opacity-90 text-white font-semibold py-5 sm:py-6 rounded-xl shadow-lg transition-all duration-300 text-sm sm:text-base`}>
                    Iniciar Conversa
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Info Section */}
          <div className="mt-12 sm:mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-slate-700 p-6 sm:p-8 text-center hover:border-purple-500 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white mb-3 sm:mb-4">
                <Shield className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-white">
                Respeitoso
              </h3>
              <p className="text-sm text-slate-400">
                Conversas alinhadas com cada tradição espiritual
              </p>
            </Card>
            <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-slate-700 p-6 sm:p-8 text-center hover:border-purple-500 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-3 sm:mb-4">
                <Sparkles className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-white">
                Interativo
              </h3>
              <p className="text-sm text-slate-400">
                Faça perguntas e receba respostas personalizadas
              </p>
            </Card>
            <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-slate-700 p-6 sm:p-8 text-center hover:border-purple-500 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 text-white mb-3 sm:mb-4">
                <Star className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-white">
                Inspirador
              </h3>
              <p className="text-sm text-slate-400">
                Orientações que iluminam seu caminho espiritual
              </p>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900">
      {/* Chat Header */}
      <div className={`relative overflow-hidden bg-gradient-to-r ${currentFigure?.gradient} text-white py-4 sm:py-5 md:py-6 px-4 sm:px-6 shadow-2xl`}>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
            <div className={`flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-white/20 backdrop-blur-sm shadow-lg flex-shrink-0`}>
              {currentFigure?.icon}
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold truncate">
                {currentFigure?.name}
              </h2>
              <p className="text-xs sm:text-sm text-white/80 truncate">
                {currentFigure?.description}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={resetChat}
            className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm flex-shrink-0 h-9 sm:h-10 px-3 sm:px-4 text-xs sm:text-sm"
          >
            <Plus className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
            <span className="hidden sm:inline">Nova Conversa</span>
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 px-3 sm:px-4 py-4 sm:py-6 md:py-8 bg-slate-950" ref={scrollRef}>
        <div className="max-w-5xl mx-auto space-y-4 sm:space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[85%] md:max-w-[75%] rounded-2xl px-4 sm:px-5 md:px-6 py-3 sm:py-4 shadow-xl ${
                  message.role === "user"
                    ? `bg-gradient-to-r ${currentFigure?.gradient} text-white`
                    : "bg-gradient-to-br from-slate-800 to-slate-900 text-white border-2 border-slate-700"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3 pb-2 sm:pb-3 border-b border-slate-700">
                    <div className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br ${currentFigure?.gradient} flex-shrink-0`}>
                      {currentFigure?.icon}
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-slate-300 truncate">
                      {currentFigure?.name}
                    </span>
                  </div>
                )}
                <p className="text-sm sm:text-base md:text-lg leading-relaxed whitespace-pre-line break-words">
                  {message.content}
                </p>
                <p
                  className={`text-xs mt-2 sm:mt-3 ${
                    message.role === "user"
                      ? "text-white/70"
                      : "text-slate-500"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString("pt-BR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-slate-700 rounded-2xl px-4 sm:px-5 md:px-6 py-3 sm:py-4 shadow-xl">
                <div className="flex items-center gap-2 sm:gap-3">
                  <Loader2 className={`w-4 h-4 sm:w-5 sm:h-5 animate-spin text-transparent bg-clip-text bg-gradient-to-r ${currentFigure?.gradient}`} />
                  <span className="text-xs sm:text-sm text-slate-300">
                    {currentFigure?.name} está digitando...
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-slate-800 bg-slate-900/80 backdrop-blur-xl px-3 sm:px-4 py-3 sm:py-4 md:py-6">
        <div className="max-w-5xl mx-auto flex gap-2 sm:gap-3">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`Pergunte para ${currentFigure?.name}...`}
            disabled={loading}
            className="flex-1 h-12 sm:h-13 md:h-14 bg-slate-800 border-2 border-slate-700 focus:border-purple-500 text-white placeholder:text-slate-500 rounded-xl text-sm sm:text-base px-3 sm:px-4"
          />
          <Button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className={`h-12 sm:h-13 md:h-14 w-12 sm:w-auto sm:px-6 md:px-8 bg-gradient-to-r ${currentFigure?.gradient} hover:opacity-90 disabled:opacity-50 rounded-xl shadow-lg transition-all duration-300 flex-shrink-0`}
          >
            {loading ? (
              <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin" />
            ) : (
              <Send className="w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
