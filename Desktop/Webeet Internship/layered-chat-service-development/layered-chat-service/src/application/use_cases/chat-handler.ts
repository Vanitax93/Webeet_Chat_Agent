import type { ChatAgent } from '../ports/chat-agent';
import type { UserInput } from '../../domain/entities/user-input';
import type { AgentResponse } from '../../domain/entities/agent-response';

type ChatHandlerType = {
    streamMessages: (userInput: UserInput) => AsyncGenerator<AgentResponse>;
    getAllMessages: (threadId: string) => Promise<Array<AgentResponse>>;
};

export const chatHandler = (chatAgent: ChatAgent): ChatHandlerType => {
    return {
        streamMessages: chatAgent.streamMessages,
        getAllMessages: chatAgent.getAllMessages
    };
};

