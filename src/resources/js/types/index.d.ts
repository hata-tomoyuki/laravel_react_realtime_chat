export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    is_admin: boolean;
    avatar_url?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
};

type ConversationBase = {
    id: number;
    name: string;
    last_message: string | null;
    last_message_date: string | null;
    blocked_at?: string | null;
    created_at: string;
    updated_at: string;
};

export type UserConversation = ConversationBase & {
    is_group: false;
    is_user: true;
    is_admin: boolean;
    blocked_at: string | null;
};

export type GroupConversation = ConversationBase & {
    is_group: true;
    is_user: false;
    description: string | null;
    owner_id: number;
    users: User[];
    user_ids: number[];
};

export type Conversation = UserConversation | GroupConversation;
