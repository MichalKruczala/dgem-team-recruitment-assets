# VS Code setup: AGEM LLM Gateway (BYOK)

Use this guide to install the AGEM LLM Gateway extension and use the provided project API key in GitHub Copilot Chat. Bring Your Own Key (BYOK) sends requests for gateway models to the gateway without using the Copilot proxy.

## Prerequisites

- VS Code with GitHub Copilot installed, signed in, and a GitHub Copilot subscription.
- A project API key in the form `sk-gw-...`, provided to you for the exercise. Personal keys from the **Copilot keys** page do not work for BYOK.
- The AGEM LLM Gateway extension `.vsix` file, provided to you or downloaded as described below.
- A connection to the Capgemini network, or VPN with Zscaler.

Keep your API key private. Do not put it in source code, commit it, or include it in screenshots or your submission.

## Install the extension

1. Save the provided `.vsix` file.
2. In VS Code, open the Command Palette with `Ctrl+Shift+P` on Windows or `Cmd+Shift+P` on macOS.
3. Run **Extensions: Install from VSIX...** and select the downloaded file.
4. Reload VS Code when prompted.

## Enable BYOK models

1. Click **DGEM LLM Gateway** in the status bar at the bottom of VS Code.
2. Select **Add new key...** and paste the project API key provided to you. The extension validates it and retrieves its name and current spend.
3. Open the status bar menu again and select **Enable DGEM models (BYOK)...** under **Models (BYOK)**.
4. Select the project key you added.
5. Reload VS Code when prompted.

The extension fetches the models allowed for your key's project and adds them to the chat model picker. Do not edit `chatLanguageModels.json` manually.

BYOK and the Copilot proxy are separate. Do not activate the project key as a Copilot proxy key or configure a proxy certificate for this setup. Selecting a key in the menu's **Keys** section sets the proxy key, not the BYOK key.

## Use and verify

1. Open the folder containing your exercise in VS Code.
2. Open Copilot Chat and select a model whose name starts with **DGEM** in the model picker. Available models depend on your project key.
3. Send a short test message, such as `Reply with "Ready".`
4. Confirm you receive a response. Hover over the gateway status bar item to check the BYOK key, spend, and model count.

Keep a **DGEM** model selected when working on the exercise. If you have dashboard access, you can also check the request, tokens, and cost in **Logbook**.

## Change or refresh models

- To switch project keys, open the status bar menu and select **Models (BYOK) > BYOK key**. Select another saved project key, then reload VS Code.
- If your allowed models change, select **Refresh DGEM models**.
- To remove gateway models from the picker, select **Disable DGEM models**. Other model providers remain available.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Extension is not visible | Reload VS Code and search for "AGEM" in the Extensions panel to confirm it is installed. |
| Key is rejected for BYOK | Use the project key provided for the exercise, not a personal Copilot proxy key. If it is still rejected, contact the person who sent you the key. |
| No DGEM models in the picker | Confirm BYOK is enabled with the project key, select **Refresh DGEM models**, and reload VS Code. If no models appear, ask the exercise contact to check the project's allowed models. |
| Status bar shows "Off" | Enable **DGEM models (BYOK)** with your project key. Do not select a proxy key as a workaround. |
| Models are slow or "Could not reach the gateway" appears | Check your network or VPN connection. Open **Diagnostics** from the status bar menu and check **Gateway host**. With extension 1.17.0 or later, set `llmGateway.routing` to `public` in VS Code settings to rule out the direct host. |
| "Budget exceeded" (HTTP 402) | The key or project has reached its spending limit. Contact the person coordinating your exercise. |
