"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import PeopleIcon from "../icons/PeopleIcon";

const MessageSider = () => {
    const pathname = usePathname();
    return (
        <div className="w-60 bg-darker text-light select-none">
            <div
                style={{ borderBottom: "2px solid #15161A" }}
                className="text-sm h-10 flex items-center p-2"
            >
                <input
                    className="bg-dark w-full h-full rounded p-1"
                    placeholder="Find a conversation"
                />
            </div>
            <div className=" p-2">
                <Link
                    className={clsx(
                        "text-md font-medium h-12 flex items-center p-4 rounded-lg gap-x-2",
                        !pathname?.includes("/messages/friends")
                            ? " hover:bg-dark"
                            : " bg-dark"
                    )}
                    href="/messages/friends"
                >
                    <PeopleIcon />
                    Friends
                </Link>
                <div className="flex flex-col gap-y-1 mt-4">
                    <div className="text-sm font-semibold ml-2">Messages</div>
                    <Link
                        href="/messages/13-vo va vo van"
                        className={clsx(
                            "text-md font-medium h-12 flex items-center px-2 rounded-lg gap-x-2 hover:bg-dark"
                        )}
                    >
                        <div className="bg-blue h-8 w-8 rounded-full" />
                        Person 13
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default MessageSider;
