import type { ChatAgentPort } from '../ports/chat-agent.port';
import type { AgentResponse } from '../../domain/entities/agent-response.entity';

type GetAllMessagesUseCase = (
    threadId: string
) => Promise<Array<AgentResponse>>;

function createGetAllMessagesUseCase(chatAgent: ChatAgentPort): GetAllMessagesUseCase {
    return (threadId: string) => {
        return chatAgent.getAllMessages(threadId);
    };
}

export { type GetAllMessagesUseCase, createGetAllMessagesUseCase };

