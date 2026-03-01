const UserAvatar = ({
    user,
    online = null,
    profile = false
}:
    {
        user: { name: string; avatar_url?: string };
        online?: boolean | null;
        profile?: boolean;
    }) => {
    let onlineClass = online === true ? "avatar-online" : online === false ? "avatar-offline" : "";
    const sizeClass = profile ? "w-40" : "w-8";

    return (
        <>
            {user.avatar_url && (
                <div className={`chat-image avatar ${onlineClass}`}>
                    <div className={`rounded-full ${sizeClass}`}>
                        <img src={user.avatar_url} alt={user.name} />
                    </div>
                </div>
            )}
            {!user.avatar_url && (
                <div className={`chat-image avatar placeholder ${onlineClass}`}>
                    <div className={`bg-gray-400 text-gray-800 rounded-full text-center ${sizeClass}`}>
                        <span className="text-xl">{user.name.substring(0, 1)}</span>
                    </div>
                </div>
            )}
        </>
    )
}

export default UserAvatar;
