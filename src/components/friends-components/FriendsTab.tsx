import Tabs from "../ui/Tabs";
import ActiveFriends from "./ActiveFriends";
import AddFriend from "./AddFriend";
import FriendRequests from "./FriendRequest";

const FriendsTab = () => {
    const tabs = [
        { key: "1", label: "Active", component: <ActiveFriends /> },
        { key: "2", label: "Request", component: <FriendRequests /> },
        {
            key: "3",
            label: "Add Friend",
            component: <AddFriend />,
            main: true,
        },
    ];
    return (
        <div>
            <Tabs tabs={tabs} />
        </div>
    );
};

export default FriendsTab;
