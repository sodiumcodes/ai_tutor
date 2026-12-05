// The contract any AI provider must follow, so Gemini can be swapped or replaced by a mock in tests.

export type ModelRequest = {
  system: string;
  user: string;
  schema: object;
};

export interface LLMProvider {
  // Returns the model's raw text, which should be JSON matching the schema.
  generate(request: ModelRequest): Promise<string>;
}
