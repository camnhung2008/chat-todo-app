"use client";

import Link from "next/link";
import MessageIcon from "./icons/MessageIcon";
import NotificationIcon from "./icons/NotificationIcon";
import TodoIcon from "./icons/TodoIcon";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Tooltip from "./ui/Tooltip";
import AppIcon from "./icons/AppIcon";
import Popover from "./ui/Popover";

const SideBar = () => {
    const pathname = usePathname();

    const NotificationContent = () => (
        <div>
            Notifications
            <div>noti1</div>
            <div>noti1</div>
            <div>noti1</div>
            <div>noti1</div>
        </div>
    );

    return (
        <div className="bg-darkest w-16 text-light flex flex-col items-center select-none">
            <Link href="/" className="mt-3 cursor-pointer">
                <AppIcon />
            </Link>
            <div className="flex flex-col items-center gap-y-2 pb-4 pt-20">
                <Popover trigger="click" content={<NotificationContent />}>
                    <div className="cursor-pointer flex items-center justify-center rounded-full p-0 w-12 h-12 bg-transparent hover:bg-dark">
                        <NotificationIcon />
                    </div>
                </Popover>
            </div>
            <div
                className="flex flex-col items-center gap-y-2 pt-4"
                style={{ borderTop: "1px solid #2A2D35" }}
            >
                <Tooltip text="Messages">
                    <Link
                        href="/messages"
                        className={clsx(
                            "flex items-center justify-center rounded-xl p-0 w-12 h-12",
                            pathname?.includes("/messages")
                                ? "bg-blue"
                                : "hover:bg-dark"
                        )}
                    >
                        <MessageIcon />
                    </Link>
                </Tooltip>
                <Tooltip text="Todos">
                    <Link
                        href="/todos"
                        className={clsx(
                            "flex items-center justify-center rounded-xl p-0 w-12 h-12",
                            pathname?.includes("/todos")
                                ? "bg-blue"
                                : "hover:bg-dark"
                        )}
                    >
                        <TodoIcon />
                    </Link>
                </Tooltip>
            </div>
        </div>
    );
};

export default SideBar;
