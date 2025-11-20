// TODO: This is only a temporary DTO. In a later iteration, we should either:
// - Move UserInput to the application layer as a DTO or
// - Build new domain models (Session, User, ChatMessage, etc.)

type UserInput = {
    content: string;
    config?: object;
    context?: object;
};

export { type UserInput };

