import type { ChatAgentPort } from '../ports/chat-agent.port';
import type { UserInput } from '../../domain/entities/user-input.entity';
import type { AgentResponse } from '../../domain/entities/agent-response.entity';

type StreamMessagesUseCase = (
    userInput: UserInput
) => AsyncGenerator<AgentResponse>;

function createStreamMessagesUseCase(chatAgent: ChatAgentPort): StreamMessagesUseCase {
    return (userInput: UserInput) => {
        return chatAgent.streamMessages(userInput);
    };
}

export { type StreamMessagesUseCase, createStreamMessagesUseCase };

