import React , {useState} from "react";
import { FiLink } from "react-icons/fi";

const ListView = ({ data, selectedTab }) => {

  const [hoveredId, setHoveredId] = useState(null);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Link copied!");
  };
  const renderIcon = (item) => {
    switch (item.tabType) {
      case "people":
        return (
          <img
            src={item.avatar}
            alt={item.name}
            className="w-4 h-4 rounded-full object-cover"
          />
        );
      case "files":
        return (
          <div className="w-4 h-4 flex items-center  bg-gray-200 rounded-md text-gray-600">
            {item.type === "image" && "🖼️"}
            {item.type === "video" && "🎬"}
            {item.type === "folder" && "📁"}
            {item.type === "document" && "📄"}
            {item.type === "design" && "🎨"}
            {!["image", "video", "folder", "document", "design"].includes(
              item.type
            ) && "📦"}
          </div>
        );
      case "chats":
        return (
          <div className="w-4 h-4 flex items-center  bg-blue-100 rounded-full text-blue-600">
            💬
          </div>
        );
      case "lists":
        return (
          <div className="w-4 h-4 flex items-center  bg-green-100 rounded-md text-green-600">
            ✅
          </div>
        );
      default:
        return (
          <div className="w-4 h-4 flex items-center  bg-gray-200 rounded-md">
            ❓
          </div>
        );
    }
  };

  const renderSubtext = (item) => {
    switch (item.tabType) {
      case "people":
        return (
          <span className="text-xs text-gray-500">
            {item.status === "active"
              ? `Active ${
                  item.lastSeen
                    ? "· " + new Date(item.lastSeen).toLocaleDateString()
                    : ""
                }`
              : "Unactivated"}
          </span>
        );
      case "files":
        return (
          <span className="text-xs text-gray-500">
            {item.category} ·{" "}
            {item.lastEdited
              ? `Edited ${new Date(item.lastEdited).toLocaleDateString()}`
              : ""}
          </span>
        );
      case "chats":
        return (
          <span className="text-xs text-gray-500 truncate max-w-[200px]">
            {item.lastMessage?.sender}: {item.lastMessage?.text}
          </span>
        );
      case "lists":
        return (
          <span className="text-xs text-gray-500">
            {item.itemCount} items · {item.completedCount} done
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="mt-2 overflow-y-auto h-72 w-full">
      {data
        .filter((e) =>
          selectedTab === "all" ? true : e.tabType === selectedTab
        )
        .map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-2 hover:bg-gray-100 rounded-md transition-colors duration-200 cursor-pointer"
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Left side */}
            <div className="flex items-center gap-3 overflow-hidden">
              {renderIcon(item)}
              <div className="flex flex-col items-start overflow-hidden">
                <span className="text-sm font-semibold truncate">
                  {item.name}
                </span>
                {renderSubtext(item)}
              </div>
            </div>

            {hoveredId === item.id && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  copyToClipboard(item.link); // assuming each item has a "link"
                }}
                className="p-1 rounded-full hover:bg-gray-200 transition"
              >
                <FiLink className="w-4 h-4 text-gray-600" />
              </button>
            )}
          </div>
        ))}

      {data.filter((e) =>
        selectedTab === "all" ? true : e.tabType === selectedTab
      ).length === 0 && (
        <div className="text-center text-gray-500 mt-4">
          No items found in the {selectedTab} tab.
        </div>
      )}
    </div>
  );
};

export default ListView;
