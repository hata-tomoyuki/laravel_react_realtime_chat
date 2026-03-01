import { UsersIcon } from "@heroicons/react/24/outline";

const GroupAvatar = () => {
    return (
        <>
        <div className="{`avatar placeholder">
            <div className={`bg-gray-400 text-gray-800 rounded-full w-8 h-8 flex items-center flex-col justify-center`}>
                <span className="text-xl">
                    <UsersIcon className="w-4 m-auto" />
                </span>
            </div>
        </div>
        </>
    )
}

export default GroupAvatar;
