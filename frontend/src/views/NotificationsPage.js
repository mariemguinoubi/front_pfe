import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Navbar, Nav, NavItem, NavLink, Badge, Popover, PopoverHeader, PopoverBody, ListGroup, ListGroupItem } from 'reactstrap';
import { FaBell } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'; // Import useNavigate

const NotificationPage = () => {
    const [popoverOpen, setPopoverOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [userNames, setUserNames] = useState({}); // Store user names by their IDs
    const navigate = useNavigate(); // Initialize navigate

    useEffect(() => {
        const fetchNotifications = async () => {
            const storedUser = JSON.parse(localStorage.getItem('user'));
            const userId = storedUser._id; // Retrieve user ID from local storage
            if (userId) {
                try {
                    const response = await axios.get(`http://localhost:5000/messages/notif/${userId}`);
                    const notificationsData = response.data;
                    setNotifications(notificationsData);
                    console.log("Fetched notifications:", notificationsData); // Log the notifications

                    // Extract user IDs from notifications
                    const userIds = [...new Set(notificationsData.map(notif => notif.senderId))];
                    console.log("User IDs for fetching names:", userIds);

                    // Fetch user names
                    const userNamesData = await fetchUserNames(userIds);
                    setUserNames(userNamesData);
                    console.log("Fetched user names:", userNamesData); // Log the user names
                } catch (error) {
                    console.error("Error fetching notifications:", error);
                }
            }
        };

        fetchNotifications();
    }, []);

    useEffect(() => {
        // Calculate the number of unread notifications
        setUnreadCount(notifications.filter(notif => !notif.isRead).length);
    }, [notifications]);

    const togglePopover = () => setPopoverOpen(!popoverOpen); // Toggle popover visibility

    const handleNotificationClick = (notification) => {
        console.log("Notification clicked:", notification);

        setNotifications(prevNotifications => {
            const updatedNotifications = prevNotifications.map(notif =>
                notif._id === notification._id ? { ...notif, isRead: true } : notif
            );
            setUnreadCount(updatedNotifications.filter(notif => !notif.isRead).length);
            return updatedNotifications;
        });

        // axios.post(`http://localhost:5000/notifications/markRead/${notification._id}`)
        //     .catch(error => console.error("Error marking notification as read:", error));
        
        // Navigate to ChatPage with conversation ID
        navigate(`/chat/${notification.recipientId}/${notification.senderId}`); // Adjust the route to match your app's routing setup
    };

    // Function to fetch user names by their IDs
    const fetchUserNames = async (userIds) => {
        try {
            const responses = await Promise.all(
                userIds.map(async (userId) => {
                    const response = await axios.post('http://localhost:5000/user/consulter', { UserID: userId });
                    console.log(`User data for ID ${userId}:`, response.data.response); // Log user data for each userId
                    return { userId, userData: response.data.response };
                })
            );

            // Map user IDs to names
            return responses.reduce((acc, { userId, userData }) => {
                if (userData && userData.name) {
                    acc[userId] = userData.name;
                }
                return acc;
            }, {});
        } catch (error) {
            console.error('Error fetching user names:', error);
            return {};
        }
    };

    return (
        <Navbar expand="md">
            <Nav className="ml-auto" navbar>
                <NavItem className="position-relative">
                    <NavLink id="notificationPopover" onClick={togglePopover}>
                        <FaBell size={24} className="text-dark" />
                        {unreadCount > 0 && (
                            <Badge color="danger" pill className="position-absolute top-0 start-100 translate-middle">
                                {unreadCount}
                            </Badge>
                        )}
                    </NavLink>
                    <Popover
                        placement="bottom"
                        isOpen={popoverOpen}
                        target="notificationPopover"
                        toggle={togglePopover}
                    >
                        <PopoverHeader>Notifications</PopoverHeader>
                        <PopoverBody>
                            <ListGroup flush>
                                {notifications.length > 0 ? (
                                    notifications.map((notif) => (
                                        <ListGroupItem
                                            key={notif._id}
                                            className="d-flex justify-content-between align-items-center"
                                            onClick={() => handleNotificationClick(notif)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <div>New message from {userNames[notif.senderId] || 'Unknown Sender'}</div>
                                            <div>{new Date(notif.date).toLocaleString()}</div>
                                        </ListGroupItem>
                                    ))
                                ) : (
                                    <ListGroupItem>No notifications</ListGroupItem>
                                )}
                            </ListGroup>
                        </PopoverBody>
                    </Popover>
                </NavItem>
            </Nav>
        </Navbar>
    );
};

export default NotificationPage;
