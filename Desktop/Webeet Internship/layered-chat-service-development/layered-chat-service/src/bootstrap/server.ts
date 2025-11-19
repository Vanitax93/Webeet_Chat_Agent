import fastify, { type FastifyInstance } from 'fastify';
import chatAgentStubLangGraph from '../infrastructure/adapters/chat-agent-stub-langgraph';
import { chatHandler } from '../application/use_cases/chat-handler';
import { registerChatRoutes } from '../entrypoints/http/chat-controller';

export const createApp = (): FastifyInstance => {
    
    const chatAgent = chatAgentStubLangGraph;

    const chatHandlerInstance = chatHandler(chatAgent);

    const app = fastify({
        logger: true
    });

    registerChatRoutes(app, chatHandlerInstance);

    return app;
};
