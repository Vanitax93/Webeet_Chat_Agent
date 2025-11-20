import { createApp } from '../bootstrap/create-app';
import type { ChatAgentPort } from '../application/ports/chat-agent.port';

// Simple test for chat controller endpoints
// Testing for happy path and error handling

describe('Chat Controller - Happy Path Tests', () => {
    let app: any;

    // Set up the app before each test
    beforeEach(async () => {
        const chatAgent: ChatAgentPort = {
            async *streamMessages() {
                yield { content: 'Test response' };
            },
            async getAllMessages() {
                return [{ content: 'Test message' }];
            }
        };
        app = createApp(chatAgent);
        await app.ready();
    });

    // Clean up
    afterEach(async () => {
        await app.close();
    });

    // Test POST endpoint - should return 200 for valid request
    test('POST /chat/messages should return 200 status (happy path)', async () => {
        const requestBody = {
            content: 'Hello, this is a test message',
            config: {},
            context: {}
        };

        // Make POST request to the endpoint
        const response = await app.inject({
            method: 'POST',
            url: '/chat/messages',
            payload: requestBody
        });

        // Check that we get 200 status code
        expect(response.statusCode).toBe(200);
    });

    // Test GET endpoint - should return 200 for valid request
    test('GET /chat/history should return 200 status (happy path)', async () => {
        const threadId = 'test-thread-123';

        // Make GET request to the endpoint
        const response = await app.inject({
            method: 'GET',
            url: `/chat/history?threadId=${threadId}`
        });

        //Check that we get 200 status code
        expect(response.statusCode).toBe(200);
    });
});
