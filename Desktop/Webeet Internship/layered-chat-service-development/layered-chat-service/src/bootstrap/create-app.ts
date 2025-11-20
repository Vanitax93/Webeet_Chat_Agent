import fastify, { type FastifyInstance } from 'fastify';
import type { ChatAgentPort } from '../application/ports/chat-agent.port';
import { createStreamMessagesUseCase } from '../application/use_cases/stream-messages.use-case';
import { createGetAllMessagesUseCase } from '../application/use_cases/get-all-messages.use-case';
import { registerChatRoutes } from '../entrypoints/http/chat-controller';

type ChatUseCases = {
    streamMessages: ReturnType<typeof createStreamMessagesUseCase>;
    getAllMessages: ReturnType<typeof createGetAllMessagesUseCase>;
};

function createApp(chatAgent: ChatAgentPort): FastifyInstance {
    const streamMessagesUseCase = createStreamMessagesUseCase(chatAgent);
    const getAllMessagesUseCase = createGetAllMessagesUseCase(chatAgent);

    const chatUseCases: ChatUseCases = {
        streamMessages: streamMessagesUseCase,
        getAllMessages: getAllMessagesUseCase
    };

    const app = fastify({
        logger: true
    });

    registerChatRoutes(app, chatUseCases);

    return app;
}

export { type ChatUseCases, createApp };

