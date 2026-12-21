export const TOPICS = [
  { id: "flutter", label: "Flutter and mobile", pattern: /\b(flutter|riverpod|mobile)\b/i },
  { id: "ai", label: "AI and ML", pattern: /\b(ai|llms?|ml|machine learning|gemini|embeddings?|vector|semantic search)\b/i },
  { id: "tools", label: "Developer tools", pattern: /\b(vs code|chrome extension|codeloom|syncmind|developer tool(s|ing)|ci\/cd|git)\b/i },
  // Everything that matches no topic above.
  { id: "craft", label: "Craft and process", pattern: null },
] as const;

export type TopicId = (typeof TOPICS)[number]["id"];

/** Topics for a post, read from its title and excerpt. A post can have several. */
export function getTopics(text: string): TopicId[] {
  const matches = TOPICS.filter((topic) => topic.pattern?.test(text)).map((topic) => topic.id);
  return matches.length > 0 ? matches : ["craft"];
}
