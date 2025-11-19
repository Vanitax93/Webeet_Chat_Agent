import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { UserInput } from '../../domain/entities/user-input';
import type { AgentResponse } from '../../domain/entities/agent-response';

type ChatHandlerType = {
    streamMessages: (userInput: UserInput) => AsyncGenerator<AgentResponse>;
    getAllMessages: (threadId: string) => Promise<Array<AgentResponse>>;
};

export const registerChatRoutes = (
    fastify: FastifyInstance,
    chatHandler: ChatHandlerType
) => {
    fastify.post<{
        Body: {
            content: string;
            config: object;
            context: object;
        };
    }>('/chat/messages', async (request: FastifyRequest, reply: FastifyReply) => {
        const { content, config, context } = request.body as {
            content: string;
            config: object;
            context: object;
        };

        if (!content || typeof content !== 'string') {
            return reply.status(400).send({
                error: 'Bad Request',
                message: 'content is required and must be a string'
            });
        }

        const userInput: UserInput = {
            content,
            config,
            context
        };

        try {
            // Set headers for Server-Sent Events (SSE)
            reply.raw.writeHead(200, {
                'Content-Type': 'text/event-stream',
                'Cache-Control': 'no-cache',
                'Connection': 'keep-alive'
            });

            // Stream responses
            for await (const chunk of chatHandler.streamMessages(userInput)) {
                reply.raw.write(`data: ${JSON.stringify(chunk)}\n\n`);
            }

            reply.raw.end();
        } catch (error) {
            request.log.error(error, 'Error streaming messages');

            if (!reply.sent) {
                return reply.status(500).send({
                    error: 'Internal Server Error',
                    message: 'Failed to stream messages'
                });
            }
        }
    });


    fastify.get<{
        Querystring: {
            threadId: string;
        };
    }>('/chat/history', async (request: FastifyRequest, reply: FastifyReply) => {
        const { threadId } = request.query as { threadId: string };


        try {
            const messages = await chatHandler.getAllMessages(threadId);

            return reply.status(200).send(messages)
                
        } catch (error) {
            request.log.error(error, 'Error fetching message history');
            return reply.status(500).send({
                error: 'Internal Server Error',
                message: 'Failed to fetch message history'
            });
        }
    });

};
