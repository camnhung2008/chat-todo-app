import MessageSider from "@/components/messages-components/MessageSider";
import { ReactNode } from "react";

interface LayoutProps {
    children: ReactNode;
}

const Layout = async ({ children }: LayoutProps) => {
    return (
        <div className="flex h-screen">
            <MessageSider />
            <div className="flex-grow bg-dark">{children}</div>
        </div>
    );
};

export default Layout;
