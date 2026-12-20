# Kit for Paseo

Run [Kit](https://kitagent.dev) in [Paseo](https://paseo.sh) and answer interactive questions directly in the conversation.

[Watch a 22-second demo](https://raw.githubusercontent.com/speakeasy-api/kit-paseo/main/assets/demo.mp4) · [Marketplace listing](https://paseo.sh/plugins/speakeasy-api/kit-paseo)

## Install from the Paseo marketplace

Use Paseo **0.21.1 or later**. Run these commands on the machine that runs the Paseo daemon, as the same user.

[Install Kit](https://github.com/speakeasy-api/kit#install). If Kit isn’t configured yet, run `kit init`. If the daemon user isn’t signed in, sign in as that user with `kit auth login openai` or another provider from [Quick start](https://github.com/speakeasy-api/kit#quick-start).

Check that both CLIs are available:

```sh
kit --version
paseo --version
```

Install the reviewed version and check its status:

```sh
paseo plugin add speakeasy-api/kit-paseo
paseo plugin ls kit-paseo
```

If the status is `disabled` even though the plugin is enabled, turn on plugin support for the daemon. This setting applies to **all enabled plugins**.

```sh
paseo daemon config set pluginsEnabled true
paseo reload
paseo plugin reload kit-paseo
```

## Start a conversation

Select **Kit** (the `k` and cursor icon) in Paseo and start a **new conversation**. Existing conversations keep their original provider. If you previously added Kit as a generic ACP provider, both entries may be named Kit.

To try an interactive question, send:

> Use `ask_user` to ask me to choose between Red and Blue, then repeat my choice.

You should see a choice in the conversation. Select a color and check that Kit replies with your selection.

![Kit asks which accent color to apply in Paseo](assets/question.png)

Reopen the same conversation to continue. In this example, Kit remembers the selected color and Paseo lists the edited file under **Changes**.

![Kit recalls Sea glass and Paseo shows the change to theme.js](assets/changes.png)

## If Kit doesn't appear

Run `paseo plugin ls kit-paseo` and `paseo provider ls`. Look for `running` on the plugin and `available` on the `kit-paseo` provider.

If Paseo can't find Kit, run `command -v kit` on the daemon host. Set the provider's executable to that full path and keep `acp` as the argument. Run `paseo provider models kit-paseo` to check that Paseo can start Kit and list its models.
