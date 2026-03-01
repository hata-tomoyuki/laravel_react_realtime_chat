import { UserConversation } from "@/types"
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from "@headlessui/react"
import { EllipsisVerticalIcon, LockClosedIcon, LockOpenIcon, ShieldCheckIcon, UserIcon } from "@heroicons/react/24/outline"
import axios from "axios"
import { Fragment } from "react"

const UserOptionsDropdown = ({ conversation }: { conversation: UserConversation }) => {
    const changeUserRole = () => {
        console.log('Change user role');
        if(!conversation.is_user) {
            return;
        }

        axios.post(route('user.changeRole', conversation.id))
            .then((response) => {
                console.log(response.data);
                // Handle success, e.g., show a notification or update the UI
            })
            .catch((error) => {
                console.error(error);
                // Handle error, e.g., show an error message
            });
    }

    const onBlockUser = () => {
        console.log('Block/unblock user');
        if(!conversation.is_user) {
            return;
        }

        axios.post(route('user.toggleBlock', conversation.id))
            .then((response) => {
                console.log(response.data);
                // Handle success, e.g., show a notification or update the UI
            })
            .catch((error) => {
                console.error(error);
                // Handle error, e.g., show an error message
            });
    }

    return (
        <div>
            <Menu as="div" className="relative inline-block text-left">
                <div>
                    <MenuButton className="flex justify-center items-center w-8 h-8 rounded-full hover:bg-black/40">
                        <EllipsisVerticalIcon className="w-5 h-5" />
                    </MenuButton>
                </div>
                <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                >
                    <MenuItems className="absolute right-0 mt-2 w-48 rounded-md bg-gray-800 shadow-lg z-50">
                        <div className="px-1 py-1">
                            <MenuItem>
                                <button
                                    onClick={onBlockUser}
                                    className="data-[focus]:bg-black/30 data-[focus]:text-white text-gray-100 group flex w-full items-center px-2 py-2 text-sm"
                                >
                                    {conversation.blocked_at && (
                                        <>
                                            <LockOpenIcon className="w-4 h-4 mr-2" />
                                            Unblock User
                                        </>
                                    )}
                                    {!conversation.blocked_at && (
                                        <>
                                            <LockClosedIcon className="w-4 h-4 mr-2" />
                                            Block User
                                        </>
                                    )}
                                </button>
                            </MenuItem>
                        </div>
                        <div className="px-1 py-1">
                            <MenuItem>
                                <button
                                    onClick={changeUserRole}
                                    className="data-[focus]:bg-black/30 data-[focus]:text-white text-gray-100 group flex w-full items-center px-2 py-2 text-sm"
                                >
                                    {conversation.is_admin && (
                                        <>
                                            <UserIcon className="w-4 h-4 mr-2" />
                                            Make User Regular
                                        </>
                                    )}
                                    {!conversation.is_admin && (
                                        <>
                                            <ShieldCheckIcon className="w-4 h-4 mr-2" />
                                            Make User Admin
                                        </>
                                    )}
                                </button>
                            </MenuItem>
                        </div>
                    </MenuItems>
                </Transition>
            </Menu>
        </div>
    )
}

export default UserOptionsDropdown;
