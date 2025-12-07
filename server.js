import { config } from "dotenv";
import { AttachmentBuilder, Client, GatewayIntentBits } from "discord.js";
import { GoogleGenAI } from "@google/genai";

config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function generateContent(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
      config: {
      temperature: 0.7,
    }
  });

  return response.text;
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.on("ready", () => {
  console.log("Bot is Ready");
});

client.on("messageCreate", async (message) => {
  const isBot = message.author.bot;

  if (isBot) return;

  const aiResponse = await generateContent(message.content);
  if (aiResponse) {
      message.reply(aiResponse);
  }
});

client.login(process.env.DISCORD_BOT_TOKEN);
