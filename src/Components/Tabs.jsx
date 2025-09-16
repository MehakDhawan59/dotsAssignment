import React from "react";
import { CiSettings } from "react-icons/ci";

const Tabs = ({
  selectedTab,
  setSelectedTab,
  tabs,
  setTabs,
  openSettings,
  setOpenSettings,
  data,
}) => {

  const handleChangeTab = (value) => {
    setSelectedTab(value);
  };

  return (
    <header className="border-none">
      {/* tabs */}
      <div className=" items-center gap-1 hidden md:flex">
        {tabs
          .filter((each) => each.enabled)
          .map((tab) => {
            return (
              <button
                key={tab.id}
                className={` p-2 m-0 cursor-pointer rounded-t-md border-b-2 flex items-center ${
                  selectedTab === tab.value
                    ? "  border-blue-600 text-blue-600 transition-all duration-300 ease-in-out"
                    : "hover:bg-gray-100 border-white"
                }`}
                onClick={() => handleChangeTab(tab.value)}
              >
                <span className="text-sm flex items-center gap-2">
                  {tab.icon ? tab.icon : null} {tab.name}
                </span>
                <span className="ml-1 text-xs text-gray-400 bg-gray-100 rounded-full px-1">
                  {tab.value === "all"
                    ? data.length
                    : data.filter((each) => each.tabType === tab.value).length}
                </span>
              </button>
            );
          })}
      </div>

      {/* mobile tabs */}
      <div className="md:hidden flex relative mt-2 overflow-y-auto">
        <div className="flex flex-col gap-2 min-w-[80px]">
          {tabs
            .filter((each) => each.enabled)
            .map((tab) => {
              return (
                <button
                  key={tab.id}
                  className={` p-1 m-0 cursor-pointer rounded-t-md border-b-2 flex items-center ${
                    selectedTab === tab.value
                      ? "  border-blue-600 text-blue-600 transition-all duration-300 ease-in-out"
                      : "hover:bg-gray-100 border-white"
                  }`}
                  onClick={() => handleChangeTab(tab.value)}
                >
                  <span className="text-sm flex items-center gap-2">
                    {tab.icon ? tab.icon : null} {tab.name}
                  </span>
                  <span className="ml-1 text-sm text-gray-400 bg-gray-100 rounded-full px-1">
                    {tab.value === "all"
                      ? data.length
                      : data.filter((each) => each.tabType === tab.value)
                          .length}
                  </span>
                </button>
              );
            })}
          <div className="md:hidden flex mt-4 cursor-pointer absolute bottom-18 left-0">
            <button
              onClick={() => setOpenSettings(!openSettings)}
              className="flex gap-1 text-sm cursor-pointer items-center"
            >
              Settings <CiSettings className="w-4 h-4" />
            </button>
            <div
              className={`bg-gray-100 rounded-md absolute top-6 left-0 p-2 flex flex-col gap-2 transition-all duration-300 ease-in-out transform ${
                openSettings
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
              }`}
            >
              {["files", "people", "chats", "lists"].map((each) => (
                <div
                  key={each}
                  className="flex items-center gap-2 justify-between"
                >
                  <p
                    className={`flex items-center gap-2 text-xs ${
                      tabs.find((tab) => tab.value === each).enabled
                        ? "text-gray-600"
                        : "text-gray-400"
                    }`}
                  >
                    {tabs.find((tab) => tab.value === each).icon}{" "}
                    {tabs.find((tab) => tab.value === each).name}
                  </p>
                  <button
                    className={`w-[20px] h-[10px] rounded-full border transition-colors duration-200 flex items-center ${
                      tabs.find((tab) => tab.value === each).enabled
                        ? "bg-green-500 justify-end"
                        : "bg-gray-300 justify-start"
                    }`}
                    onClick={() => {
                      setTabs((prev) => {
                        return prev.map((tab) => {
                          if (tab.value === each) {
                            if (tab.value === selectedTab) {
                              setSelectedTab("all");
                            }
                            return { ...tab, enabled: !tab.enabled };
                          } else {
                            return tab;
                          }
                        });
                      });
                    }}
                  >
                    <div
                      className={`w-[8px] h-[8px] rounded-full transition-transform duration-200 mx-[2px] bg-white`}
                    ></div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        <hr className="ml-2 min-h-72 w-[1px] bg-gray-300" />
      </div>
    </header>
  );
};

export default Tabs;
