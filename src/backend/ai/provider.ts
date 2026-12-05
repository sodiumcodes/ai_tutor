// The contract any AI provider must follow, so providers can be swapped or replaced by a mock in tests.

export type ModelRequest = {
  system: string;
  user: string;
  schema: object;
  // Lets the provider reject a badly shaped reply and try another key.
  isValid?: (text: string) => boolean;
};

export interface LLMProvider {
  // Returns the model's raw text, which should be JSON matching the schema.
  generate(request: ModelRequest): Promise<string>;
}
