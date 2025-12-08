import type { NextApiRequest, NextApiResponse } from "next";

const techFacts = [
  "The first computer bug was a literal moth stuck in a relay.",
  "The first 1GB hard drive weighed 550 pounds.",
  "Bluetooth was named after a Viking king.",
  "NASA still uses 1970s software on the ISS.",
  "Email existed before the World Wide Web."
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const randomFact = techFacts[Math.floor(Math.random() * techFacts.length)];
  res.status(200).json({ fact: randomFact });
}
