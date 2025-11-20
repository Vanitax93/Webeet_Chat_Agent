// TODO: Replace with env once we have a secrets manager
import { createApp } from './bootstrap/create-app';
import type { ChatAgentPort } from './application/ports/chat-agent.port';

const port = 3000;

// TODO: For bootstrap, we're using a minimal placeholder ChatAgentPort.
// This will be replaced when the real LangGraph adapter is implemented.
// The bootstrap focuses on structure and wiring, not concrete implementations.
// The placeholder here is just to make the app runnable during bootstrap.
const chatAgent: ChatAgentPort = {
    async *streamMessages() {
        // Placeholder - will be replaced with real adapter
        yield { content: 'Bootstrap placeholder' };
    },
    async getAllMessages() {
        // Placeholder - will be replaced with real adapter
        return [];
    }
};

const app = createApp(chatAgent);

app.listen({ port }, function (err, address) {
    if (err) {
        app.log.error(err);
        process.exit(1);
    }
    console.log(`Server running at ${address}`);
});
