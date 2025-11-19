import type { UserInput } from 'src/domain/entities/user-input';
import type { AgentResponse } from 'src/domain/entities/agent-response';

export type StreamAgentMessages = (
    userInput: UserInput
) => AsyncGenerator<AgentResponse>;

export type GetAllMessages = (
    threadId: string
) => Promise<Array<AgentResponse>>

export type ChatAgent = {
    streamMessages: StreamAgentMessages,
    getAllMessages: GetAllMessages
};