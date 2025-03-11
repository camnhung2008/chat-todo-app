"use client";

import clsx from "clsx";
import { FC, ReactNode, useState } from "react";
import Button from "./Button";

interface TabPane {
    key: string;
    label: string;
    component: ReactNode;
    main?: boolean;
}

interface TabsProps {
    tabs: TabPane[];
}

const Tabs: FC<TabsProps> = ({ tabs }) => {
    const [activeTab, setActiveTab] = useState(tabs[0].key);

    const renderKey = (list: TabPane[]) => (
        <div
            style={{ borderBottom: "2px solid #15161A" }}
            className="text-sm h-10 flex items-center p-2 gap-x-2"
        >
            {list.map((item: TabPane) => (
                <Button
                    className={clsx(
                        "focus:ring-transparent focus:ring-offset-0 border-none py-[0.2rem] px-2 h-auto hover:bg-gray",
                        activeTab === item.key ? "bg-gray" : "bg-transparent",
                        item.main && "bg-green hover:bg-green"
                    )}
                    onClick={() => setActiveTab(item.key)}
                >
                    {item.label}
                </Button>
            ))}
        </div>
    );

    const renderContent = (active: string, list: TabPane[]) => (
        <div>
            {list.find((item: TabPane) => item.key === active)?.component}
        </div>
    );

    return (
        <div>
            <div>{renderKey(tabs)}</div>
            <div>{renderContent(activeTab, tabs)}</div>
        </div>
    );
};

export default Tabs;
