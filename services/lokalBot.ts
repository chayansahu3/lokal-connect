
// This service operates locally to provide community summaries and chat interactions
export const generateAIAssistance = async (prompt: string): Promise<string> => {
  // Simple mock logic for the local assistant
  const responses = [
    "I'm here to help! Try asking about local events or job listings.",
    "That sounds interesting! Neighbors would love to hear more details about that.",
    "LokalConnect is all about community. How can I assist you with your post today?",
    "I can help you format your message or give you ideas for local announcements.",
    "Remember to keep local posts friendly and helpful for everyone!"
  ];
  
  // Return a random mock response after a short "thinking" delay
  await new Promise(resolve => setTimeout(resolve, 600));
  
  const lowerPrompt = prompt.toLowerCase();
  if (lowerPrompt.includes("polish") || lowerPrompt.includes("improve")) {
    return "Your post looks great! I've checked for clarity and it's ready to share with the neighborhood.";
  }
  
  if (lowerPrompt.includes("job") || lowerPrompt.includes("work")) {
    return "Searching for jobs? I recommend checking the 'Jobs' tab in the bottom menu for the latest listings from local businesses!";
  }
  
  return responses[Math.floor(Math.random() * responses.length)];
};

export const getCommunitySummary = async (posts: string[]): Promise<string> => {
  // Static community greetings/summaries
  const summaries = [
    "Neighborly spirits are high today! Check out the new garden opening and local job opportunities.",
    "Stay informed: Road work is planned for this weekend, but the bakery is serving fresh coffee!",
    "It's a busy day in Springfield! Lots of local talent looking for work and community events planned.",
    "Welcome back! Your neighbors have shared some fresh updates since you last checked in."
  ];
  return summaries[Math.floor(Math.random() * summaries.length)];
};
