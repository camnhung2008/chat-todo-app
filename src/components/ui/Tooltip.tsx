import clsx from "clsx";
import { ReactNode, useState } from "react";

declare const TooltipPositions: ["top", "bottom", "left", "right", undefined];

declare type TooltipPosition = typeof TooltipPositions[number];

interface TooltipProps {
    text: string;
    children: ReactNode;
    position?: TooltipPosition;
}

const Tooltip = ({ text, children, position }: TooltipProps) => {
    const [show, setShow] = useState(false);

    return (
        <div
            className="relative flex items-center"
            onMouseEnter={() => setShow(true)}
            onMouseLeave={() => setShow(false)}
        >
            {children}

            {show && (
                <div
                    className={clsx(
                        "absolute z-50 px-4 py-2 text-base text-light bg-dark rounded-md whitespace-nowrap font-medium select-none",
                        (position === "right" || position === undefined) &&
                            " left-full ml-2",
                        position === "left" && " right-full mr-2",
                        position === "top" && " bottom-full mb-2",
                        position === "bottom" && " top-full mt-2"
                    )}
                >
                    {text}
                </div>
            )}
        </div>
    );
};

export default Tooltip;
