"use client";

import GoogleIcon from "@/components/icons/GoogleIcon";
import Button from "@/components/ui/Button";
import { FC, useState } from "react";
import { signIn } from "next-auth/react";
import { toast } from "react-hot-toast";

interface pageProps {}

const page: FC<pageProps> = ({}) => {
    const [isLoading, setLoading] = useState<boolean>(false);

    async function loginWithGoogle() {
        setLoading(true);
        try {
            await signIn("google");
        } catch (error) {
            toast.error("Something went wrong with your login.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="h-screen w-screen fixed top-0 left-0">
            <div className="flex min-h-full items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-darker">
                <div className="w-full flex flex-col items-center max-w-md space-y-8 bg-dark p-8 rounded-xl">
                    <div className="flex flex-col items-center gap-8 text-light select-none">
                        logo
                        <h2 className="mt-6 text-center texl-3xl font-bold tracking-tight text-gray-900">
                            Sign in to your account
                        </h2>
                    </div>
                    <Button
                        type="button"
                        isLoading={isLoading}
                        className="max-w-sm mx-auto w-full"
                        onClick={loginWithGoogle}
                    >
                        {isLoading ? null : <GoogleIcon />}
                        Google
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default page;
