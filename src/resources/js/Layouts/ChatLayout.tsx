import { User, Conversation } from '@/types';
import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { PencilSquareIcon } from '@heroicons/react/24/outline';
import TextInput from '@/Components/TextInput';
import ConversationItem from '@/Components/App/ConversationItem';

const ChatLayout = ({ children }: { children: React.ReactNode }) => {
    const page = usePage();
    const conversations = page.props.conversations as Conversation[];
    const selectedConversation = page.props.selectedConversation as Conversation | null;
    const [localConversations, setLocalConversations] = useState<Conversation[]>([]);
    const [sortedConversations, setSortedConversations] = useState<Conversation[]>([]);
    const [onlineUsers, setOnlineUsers] = useState<Record<number, User>>({});

    const isUserOnline = (userId: number) => {
        return onlineUsers[userId];
    }

    console.log(conversations);
    console.log(selectedConversation);

    useEffect(() => {
        setSortedConversations(
            [...localConversations].sort((a, b) => {
                const aBlocked = a.blocked_at ?? null;
                const bBlocked = b.blocked_at ?? null;
                if(aBlocked && bBlocked) {
                    return aBlocked > bBlocked ? 1 : -1;
                } else if(aBlocked) {
                    return 1;
                } else if(bBlocked) {
                    return -1;
                }

                if (a.last_message_date && b.last_message_date) {
                    return b.last_message_date.localeCompare(
                        a.last_message_date
                    )
                } else if (a.last_message_date) {
                    return -1;
                } else if (b.last_message_date) {
                    return 1;
                } else {
                    return 0;
                }
            })
        )
    }, [localConversations]);

    useEffect(() => {
        setLocalConversations(conversations ?? []);
    }, [conversations]);

    useEffect(() => {
        window.Echo.join('online')
            .here((users: User[]) => {
                const onlineUsersObj = Object.fromEntries(users.map((user) => [user.id, user]));
                setOnlineUsers((prevOnlineUsers) => ({ ...prevOnlineUsers, ...onlineUsersObj }));
            })
            .joining((user: User) => {
                setOnlineUsers((prevOnlineUsers) => {
                    const updatedUsers = { ...prevOnlineUsers }
                    updatedUsers[user.id] = user;
                    return updatedUsers;
                });
            })
            .leaving((user: User) => {
                setOnlineUsers((prevOnlineUsers) => {
                    const updatedUsers = { ...prevOnlineUsers }
                    delete updatedUsers[user.id];
                    return updatedUsers;
                });
            })
            .error((error: User) => {
                console.error('Error:', error);
            })
        return () => {
            window.Echo.leave('online');
        }
    }, []);

    const onSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
        const search = (e.target as HTMLInputElement).value.toLowerCase();
        setLocalConversations(
            conversations.filter((conversation) => {
                return conversation.name.toLowerCase().includes(search);
            })
        )
    }

    return (
        <>
            <div className='flex-1 w-full flex overflow-hidden'>
                <div className={`transition-all w-full sm:w-[220px] md:w-[300px] bg-slate-200 flex flex-col overflow-hidden ${selectedConversation ? '-ml-[100%] sm:ml-0' : ''}`}>
                    <div className='flex items-center justify-between py-2 px-3 text-xl font-medium text-gray-800'>
                        My Conversations
                        <div className='tooltip tooltip-left' data-tip='Create new Group'>
                            <button className='text-gray-900 hover:text-gray-400'>
                                <PencilSquareIcon className='w-4 h-4 inline-block ml-2' />
                            </button>
                        </div>
                    </div>
                    <div className="p-3">
                        <TextInput onKeyUp={onSearch} placeholder='Filter Users and Groups' className='w-full' />
                    </div>
                    <div className="flex-1 overflow-auto">
                        {sortedConversations &&
                            sortedConversations.map((conversation) => (
                                <ConversationItem
                                    key={`${conversation.is_group ? 'group' : 'user'}_${conversation.id}`}
                                    conversation={conversation}
                                    online={!!isUserOnline(conversation.id)}
                                    selectedConversation={selectedConversation}
                                />
                            ))
                        }
                    </div>
                </div>
                <div className='flex-1 flex flex-col overflow-hidden'>
                    {children}
                </div>
            </div>
        </>
    )

}

export default ChatLayout;
