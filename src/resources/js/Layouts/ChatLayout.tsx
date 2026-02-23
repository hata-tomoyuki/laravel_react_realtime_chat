import { usePage } from '@inertiajs/react';

const ChatLayout = ({ children }: { children: React.ReactNode }) => {
    const page = usePage();
    const conversations = page.props.conversations;
    const selectedConversation = page.props.selectedConversation;

    console.log(conversations);
    console.log(selectedConversation);

    return (
        <>
            ChatLayout
            <div>{children}</div>
        </>
    )

}

export default ChatLayout;
