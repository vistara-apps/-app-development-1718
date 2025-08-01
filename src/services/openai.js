import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateApplicationContent = async (prompt, section) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: `You are an expert YC application advisor. Help founders write compelling ${section} sections for their Y Combinator applications. Provide specific, actionable content that demonstrates traction, market opportunity, and team strength.`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating content:', error);
    throw new Error('Failed to generate content. Please try again.');
  }
};

export const reviewApplication = async (applicationContent) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a former YC partner reviewing applications. Provide constructive feedback on strengths, weaknesses, and specific suggestions for improvement. Focus on clarity, market opportunity, traction, and team credibility."
        },
        {
          role: "user",
          content: `Please review this YC application content and provide detailed feedback:\n\n${applicationContent}`
        }
      ],
      temperature: 0.3,
      max_tokens: 800
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error reviewing application:', error);
    throw new Error('Failed to review application. Please try again.');
  }
};

export const generateInterviewQuestions = async (businessIdea) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a customer development expert. Generate insightful interview questions to help founders validate their business idea and understand customer pain points."
        },
        {
          role: "user",
          content: `Generate 10 customer interview questions for this business idea: ${businessIdea}`
        }
      ],
      temperature: 0.6,
      max_tokens: 600
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating interview questions:', error);
    throw new Error('Failed to generate questions. Please try again.');
  }
};