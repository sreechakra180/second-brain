import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { message, entries, history } = await req.json()
    
    // Get Groq API key from environment
    const groqApiKey = Deno.env.get('GROQ_API_KEY')
    if (!groqApiKey) {
      throw new Error('GROQ_API_KEY not configured')
    }

    // Prepare context from user's knowledge entries
    const context = entries?.map((entry: any) => 
      `Content: ${entry.content}\nTags: ${entry.tags?.join(', ') || 'None'}\nDate: ${entry.created_at}`
    ).join('\n\n') || 'No entries found.'

    // Prepare conversation history
    const conversationHistory = history?.map((msg: any) => 
      `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`
    ).join('\n') || ''

    // Create prompt for Groq
    const prompt = `You are an AI assistant for a "Second Brain" knowledge management app. You help users with their personal knowledge base.

User's Knowledge Base Context:
${context}

Recent Conversation:
${conversationHistory}

Current User Message: ${message}

Instructions:
- Help the user based on their stored knowledge entries
- If the question relates to their stored content, reference it specifically
- If they ask for summaries, provide concise summaries of relevant entries
- If they want to generate new content, use their existing knowledge as inspiration
- If they ask about topics not in their knowledge base, provide general helpful information
- Be conversational and helpful
- Keep responses concise but informative

Response:`

    // Call Groq API
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful AI assistant for a personal knowledge management system called "Second Brain".'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.status}`)
    }

    const data = await response.json()
    const aiResponse = data.choices[0]?.message?.content || 'I apologize, but I could not generate a response.'

    return new Response(
      JSON.stringify({ response: aiResponse }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  } catch (error) {
    console.error('Error in ai-assistant function:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      },
    )
  }
})