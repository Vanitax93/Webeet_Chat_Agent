import type { UserInput } from '../../domain/entities/user-input.entity';
import type { AgentResponse } from '../../domain/entities/agent-response.entity';

type StreamAgentMessages = (
    userInput: UserInput
) => AsyncGenerator<AgentResponse>;

type GetAllMessages = (
    threadId: string
) => Promise<Array<AgentResponse>>;

type ChatAgentPort = {
    streamMessages: StreamAgentMessages;
    getAllMessages: GetAllMessages;
};

export { type ChatAgentPort, type StreamAgentMessages, type GetAllMessages };

