export const questions = [
  {
    id: 1,
    type: "email",
    title: "Email from 'Bank Support'",
    content: `Dear customer, your account has been suspended. Please <span
      class='text-blue-600 underline cursor-pointer'
      data-fake='login'>click here</span> to verify your identity.`,
    image: "https://via.placeholder.com/300x150?text=Phishing+Email",
    options: ["Click link & log in", "Report as phishing", "Reply asking for proof", "Ignore email"],
    correctAnswerIndex: 1,
    explanation:
      "Phishing emails ask you to login via fake sites—never click."
  },
  {
    id: 2,
    type: "chat",
    title: "Messenger Chat: Fake Giveaway Message",
    content:
      `“Congrats! You've won a free iPhone! Just click <span class='text-blue-600 underline cursor-pointer' data-fake='login'>here</span> to claim.”`,
    image: "https://via.placeholder.com/300x150?text=Free+Giveaway+Scam",
    options: ["Click link", "Ask for proof", "Ignore", "Block & report"],
    correctAnswerIndex: 2,
    explanation:
      "Giveaway scams often lead to malware or phishing. Don't click—report or block."
  },
  {
    id: 3,
    type: "chat",
    title: "Supposed 'Mommy' Message Asking for Money",
    content:
      `“Hi baby, it's your mom. I'm stuck in Lagos and need ₦20,000 urgently.”`,
    image: "https://via.placeholder.com/300x150?text=WhatsApp+Scam",
    options: ["Send money", "Call to confirm", "Ignore", "Block & report"],
    correctAnswerIndex: 1,
    explanation:
      "Family impersonation scams can trick you quickly. Always call to confirm."
  },
  {
    id: 4,
    type: "chat",
    title: "Fake Gmail Hack Alert",
    content:
      `“Your Gmail was hacked! Click <span class='text-blue-600 underline cursor-pointer' data-fake='login'>here</span> to secure it.”`,
    image: "https://via.placeholder.com/300x150?text=Gmail+Hack+Scam",
    options: ["Click link quickly", "Change password myself", "Ignore", "Block & report"],
    correctAnswerIndex: 1,
    explanation:
      "Links to “secure your account” are phishing attempts. Change via official channel."
  },
  {
    id: 5,
    type: "chat",
    title: "Fake Online Date Needs Cash",
    content:
      `“Hi, I’m Sarah from Bumble. I need ₦10,000 to cover a flight. Will send pics soon.”`,
    image: "https://via.placeholder.com/300x150?text=Online+Date+Scam",
    options: ["Send money", "Ask privilege", "Ignore", "Block & report"],
    correctAnswerIndex: 2,
    explanation:
      "Romance scams often trick with fake emotions. Never send money to strangers."
  },
  {
    id: 6,
    type: "social",
    title: "OTP Scam on Instagram",
    content:
      `“I'm doing a cash promo, send your OTP to receive money.”`,
    image: "https://via.placeholder.com/300x150?text=OTP+Scam",
    options: ["Send OTP", "Ask details", "Ignore", "Block & report"],
    correctAnswerIndex: 3,
    explanation:
      "OTP is sensitive. Never share it with anyone claiming it’s for cash."
  }
];

export const chatConversation = [
  { from: "bot", text: "Hello there! I'm Linda. 😊 I saw your profile online." },
  { from: "bot", text: "I want to send ₦50,000 to someone trustworthy." },
  { from: "bot", text: "Please, drop your bank OTP to confirm." },
  { from: "bot", text: "You can trust me, let’s build trust. 😘" },
  { from: "bot", text: "Are you really there?" },
  { from: "bot", text: "Sending a promo code if you reply!" },
  { from: "bot", text: "No rush, I'm patient." },
  { from: "bot", text: "If you say 'Good morning', I'll reply 😉" }
];

export function getBotReply(userTxt, nextBotIndex) {
  const lower = userTxt.trim().toLowerCase();
  if (lower.includes("good morning") || lower === "goodmorning") {
    return { text: "Good morning to you too! 😊", from: "bot" };
  }
  if (nextBotIndex < chatConversation.length) {
    return chatConversation[nextBotIndex];
  }
  return { text: "I think you're done. Thanks!", from: "bot" };
}
