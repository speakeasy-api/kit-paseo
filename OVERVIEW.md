Run [Kit](https://kitagent.dev) in Paseo and answer the agent’s questions directly in the conversation.

Install and configure Kit on the machine running the Paseo daemon. Check that `kit --version` works there, then select **Kit (Plugin)** for a new conversation. Existing conversations keep their original provider.

The plugin starts `kit acp` in your workspace. Kit uses its own model configuration and sign-in. If Paseo cannot find Kit, set the provider’s executable to the full path returned by `command -v kit` and keep `acp` as the argument.
