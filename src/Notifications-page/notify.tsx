//Notifications-Page-Main//

import { useState, useEffect } from "react";
import firstImage from "./images/avatar-mark-webber.webp";
import secondImage from "./images/avatar-angela-gray.webp";
import thirdImage from "./images/avatar-jacob-thompson.webp";
import fourthImage from "./images/avatar-rizky-hasanuddin.webp";
import fifthImage from "./images/avatar-kimberly-smith.webp";
import sixthImage from "./images/avatar-nathan-peterson.webp";
import seventhImage from "./images/avatar-anna-kim.webp";

import { FaCircle } from "react-icons/fa6";

const Notify = () => {
  const [currentTime, setCurrentTime] = useState(Date.now());

  const [notifications, setNotifications] = useState(() => {
    const now = Date.now();

    return [
      { id: 1, name: "Mark Webber", message: "reacted to your recent post", post: "my first tournament today!", image: firstImage, unread: true, time: now - 1000 * 60 * 1 },

      { id: 2, name: "Angela Gray", message: "followed you", image: secondImage, unread: true, time: now - 1000 * 60 * 5 },

      { id: 3, name: "Jacob Thompson", message: "has joined your group", post: "Chess Club", image: thirdImage, unread: true, time: now - 1000 * 60 * 60 * 2 },

      { id: 4, name: "Rizky Hasanuddin", message: "sent you a private message", image: fourthImage, unread: false, time: now - 1000 * 60 * 60 * 24 * 2, readMessage: "Hello thanks for setting up the chess club, I've been a member for a few weeks now and am already having lots of fun and improving my game." },

      { id: 5, name: "Kimberly Smith", message: "commented on your picture", image: fifthImage, unread: false, time: now - 1000 * 60 * 60 * 24 * 7 },

      { id: 6, name: "Nathan Peterson", message: "reacted to your recent post", post: "5 end-game strategies to increase your win rate.", image: sixthImage, unread: false, time: now - 1000 * 60 * 60 * 24 * 14 },

      { id: 7, name: "Anna Kim", message: "left the group", post: "Chess Club", image: seventhImage, unread: false, time: now - 1000 * 60 * 60 * 24 * 21 }
    ];
  });

  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const notifyCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const markAsRead = (id:number) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, unread: false } : n
    ));
  };

  const formatTime = (time:number) => {
    const diff = currentTime - time;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (seconds < 60) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return `${Math.floor(days / 7)}w ago`;
  };

  return (
    <div >
      <ul className="flex space-x-4">
        <li className="font-bold text-lg mt-3 ml-5">Notifications</li>

        <li className="text-xl bg-blue-600 w-8 h-8 flex items-center justify-center text-white mt-3 rounded-2xl">
          {notifyCount}
        </li>

        <li
          className="mt-4 ml-auto cursor-pointer mr-10 text-gray-500 hover:text-black"
          onClick={markAllRead}
        >
          Mark all as read
        </li>
      </ul>

      <section className="m-8">
        {notifications.map((notis) => (
          <div
            key={notis.id}
            onClick={() => markAsRead(notis.id)}
            className={`cursor-pointer w-full p-3 mb-4 flex items-start gap-3 rounded-lg ${
              notis.unread ? "bg-blue-50 " : ""
            }`}
          >
            <img
              src={notis.image}
              alt={notis.name}
              className="w-10 h-10 rounded-full"
            />

            <div className="flex-1">
              <p>
                <span className="font-bold">{notis.name}</span>{" "}
                {notis.message}{" "}
                {notis.post && (
                  <span className="font-bold">{notis.post}</span>
                )}

                {notis.unread && (
                  <FaCircle className="inline ml-2 text-red-500 text-xs" />
                )}
              </p>

              <p className="text-gray-400 text-sm mt-1">
                {formatTime(notis.time)}
              </p>

              {notis.readMessage && (
                <p className="mt-2 p-2 border rounded bg-gray-50">
                  {notis.readMessage}
                </p>
              )}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Notify;