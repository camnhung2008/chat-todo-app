import clsx from "clsx";
import { ReactNode, useEffect, useRef, useState } from "react";

declare const PopoverPositions: ["top", "bottom", "left", "right", undefined];

declare type PopoverPosition = typeof PopoverPositions[number];

interface PopoverProps {
    content: ReactNode;
    children: ReactNode;
    position?: PopoverPosition;
    trigger?: "hover" | "click";
}

const Popover = ({
    content,
    children,
    position,
    trigger = "hover",
}: PopoverProps) => {
    const [show, setShow] = useState(false);

    const popupRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (trigger === "click") {
            // add event listener on mount to detect clicks outside of the component
            document.addEventListener("mousedown", handleClickOutside);
        }

        // cleanup function to remove event listener on unmount
        return () => {
            if (trigger === "click") {
                document.removeEventListener("mousedown", handleClickOutside);
            }
        };
    }, [trigger]);

    // ts-ignore
    const handleClickOutside = (event: any) => {
        console.log("asdjksajksdajk");
        if (popupRef.current && !popupRef.current.contains(event.target)) {
            setShow(false);
        }
    };
    const handleMouseEnter = () => {
        if (trigger === "hover") {
            setShow(true);
        }
    };

    const handleMouseLeave = () => {
        if (trigger === "hover") {
            setShow(false);
        }
    };

    const handleClick = () => {
        if (trigger === "click") {
            setShow((prevShow) => !prevShow);
        }
    };

    return (
        <div ref={popupRef} className="relative flex">
            <div
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
            >
                {children}
            </div>
            {show && (
                <div
                    className={clsx(
                        "absolute z-50 p-4 text-base text-light bg-dark rounded-md whitespace-nowrap font-medium select-none",
                        (position === "right" || position === undefined) &&
                            "left-full ml-2",
                        position === "left" && "right-full mr-2",
                        position === "top" && "bottom-full mb-2",
                        position === "bottom" && "top-full mt-2"
                    )}
                >
                    {content}
                </div>
            )}
        </div>
    );
};

export default Popover;
