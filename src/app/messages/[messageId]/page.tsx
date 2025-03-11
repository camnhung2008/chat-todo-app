interface PageProps {
    params: {
        messageId: string;
    };
}

const MessageDetail = async ({ params }: PageProps) => {
    console.log(params);
    return <div>Conversation</div>;
};
export default MessageDetail;
