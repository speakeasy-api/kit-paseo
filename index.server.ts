import type { PluginServerContext } from "@getpaseo/plugin/server";
import { runAcpProvider } from "@getpaseo/plugin/server/acp";

export default function contribute(server: PluginServerContext) {
  server.registerProvider({
    ...runAcpProvider({
      id: "kit-paseo",
      label: "Kit (Plugin)",
      description: "Run Kit with interactive questions in Paseo.",
      icon: "icon.svg",
      command: ["kit", "acp"],
    }),
    docsUrl: "https://kitagent.dev",
  });
  return () => {};
}
