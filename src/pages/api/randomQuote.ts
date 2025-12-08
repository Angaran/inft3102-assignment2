import type { NextApiRequest, NextApiResponse } from "next";

const quotes = [
  "The best way to get started is to quit talking and begin doing. — Walt Disney",
  "Dream big and dare to fail. — Norman Vaughan",
  "If you can dream it, you can do it. — Walt Disney",
  "Do what you can, with what you have, where you are. — Theodore Roosevelt",
  "Stay hungry, stay foolish. — Steve Jobs",
  "The only way to do great work is to love what you do. — Steve Jobs",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
  "Dream big and dare to fail.” — Norman Vaughan",
  "It always seems impossible until it's done.” — Nelson Mandela",
  "The future depends on what you do today.” — Mahatma Gandhi",
  "Do something today that your future self will thank you for.",
  "Don’t watch the clock; do what it does. Keep going.” — Sam Levenson",
  "The best way to predict the future is to create it.” — Peter Drucker"
  ];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  res.status(200).json({ quote: random });
}
