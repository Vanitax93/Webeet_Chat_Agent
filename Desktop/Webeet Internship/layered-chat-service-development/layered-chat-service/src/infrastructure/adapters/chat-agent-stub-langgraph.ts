import type { ChatAgent } from '../../application/ports/chat-agent';
import type { UserInput } from '../../domain/entities/user-input';
import type { AgentResponse } from '../../domain/entities/agent-response';

const chatAgentStubLangGraph: ChatAgent = {
    async *streamMessages(userInput: UserInput) {
        await new Promise(resolve => setTimeout(resolve, 100));

        const response = `Stub response to: "${userInput.content}"`;

        for (const word of response.split(' ')) {
            yield {
                content: word + ' '
            } as AgentResponse;

            await new Promise(resolve => setTimeout(resolve, 50));
        }
    },

    async getAllMessages(threadId: string): Promise<Array<AgentResponse>> {
        return [
            { content: 'Hello! How can I help you?' },
            { content: 'This is a stub implementation.' },
            { content: 'Messages would come from LangGraph agent here.' }
        ];
    }
};

export default chatAgentStubLangGraph;
