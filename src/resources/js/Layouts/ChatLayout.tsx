import { User } from '@/types/user';
import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';

const ChatLayout = ({ children }: { children: React.ReactNode }) => {
    const page = usePage();
    const conversations = page.props.conversations;
    const selectedConversation = page.props.selectedConversation;

    console.log(conversations);
    console.log(selectedConversation);

    useEffect(() => {
        window.Echo.join('online')
            .here((users: User[]) => {
                console.log('Online users:', users);
            })
            .joining((user: User) => {
                console.log('User joined:', user);
            })
            .leaving((user: User) => {
                console.log('User left:', user);
            })
            .error((error: User) => {
                console.error('Error:', error);
            })
    }, []);

    return (
        <>
            ChatLayout
            <div>{children}</div>
        </>
    )

}

export default ChatLayout;
