import { useMemo, useState, useRef } from "react";

// constants
//css
import "./App.css";
import { data } from "./data";
import Tabs from "./Components/Tabs";

//mui
import { CiSearch } from "react-icons/ci";
// icons
import { CiFileOn } from "react-icons/ci";
import { GoPeople } from "react-icons/go";
import { CiChat2 } from "react-icons/ci";
import { CiCircleList } from "react-icons/ci";
import { CiSettings } from "react-icons/ci";
import ListView from "./Components/ListView";

function App() {
  // states
  const [searchText, setSearchText] = useState("");
  const [selectedTab, setSelectedTab] = useState("all");
  const [openSettings, setOpenSettings] = useState(false);
  const [loading, setLoading] = useState(false);
  const timeoutRef = useRef(null);
  const [tabs, setTabs] = useState([
    {
      name: "All",
      id: "all",
      value: "all",
      icon: null,
      enabled: true,
    },
    {
      name: "Files",
      id: "files",
      value: "files",
      icon: <CiFileOn />,
      enabled: true,
    },
    {
      name: "People",
      id: "people",
      value: "people",
      icon: <GoPeople />,
      enabled: true,
    },
    {
      name: "Chats",
      id: "chats",
      value: "chats",
      icon: <CiChat2 />,
      enabled: true,
    },
    {
      name: "Lists",
      id: "lists",
      value: "lists",
      icon: <CiCircleList />,
      enabled: true,
    },
  ]);

  // functions

  // function to change the search text
  const handleSearchText = (e) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    const value = e.target.value;
    setLoading(true);
    setSearchText(value);
    setSelectedTab("all");
    timeoutRef.current = setTimeout(() => {
      setLoading(false);
    }, 3000);
  };

  const filteredResults = useMemo(() => {
    if (searchText.length === 0) return data;
    if (loading) return [];
    const lowerSearch = searchText.toLowerCase();

    return data.filter((each) => {
      return each.name.toLowerCase().includes(lowerSearch);
    });
  }, [searchText, selectedTab, loading]);

  // skeleton
  const showLoadingSkeleton = () => {
    return (
      <div className="flex gap-4 mt-6 flex-col w-full ">
        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={index}
            className="md:w-100 min-w-48 h-5 flex items-center  bg-gray-200 rounded-md animate-pulse"
          ></div>
        ))}
      </div>
    );
  };

  return (
    <>
      {/* main body container */}
      <div className="h-[100dvh] w-[100dvw] flex justify-center items-center bg-gray-200">
        {/* Search container */}
        <section
          className={` p-4  w-[70dvw] bg-white rounded-2xl transition-all duration-1000 ease-in-out overflow-hidden
       ${
         searchText.length > 0
           ? `max-h-[60dvh] `
           : "max-h-[9dvh]"
       } 
        `}
        >
          {/* top search section */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            {/* search bar */}
            <div className="flex items-center gap-1">
              <CiSearch className="w-5 h-5" />
              <input
                type="text"
                value={searchText}
                onChange={handleSearchText}
                placeholder="Search is easier..."
                className="p-1 outline-none text-sm min-w-[200px] md:min-w-[400px]"
              />
            </div>

            {/* clear button */}
            <div className="">
              {searchText.length > 0 && (
                <button
                  className="cursor-pointer underline border-none p-0 text-sm"
                  onClick={() => {
                    setSearchText("");
                    setSelectedTab("all");
                  }}
                >
                  Clear
                </button>
              )}
              {searchText.length === 0 && (
                <p className="text-sm text-gray-400">Quick access</p>
              )}
            </div>
          </div>

          {/* search results */}
          {searchText.length > 0 ? (
            <>
              <div className="mt-2 flex items-start md:justify-between md:border-none border-t border-gray-200">
                <Tabs
                  selectedTab={selectedTab}
                  setSelectedTab={setSelectedTab}
                  tabs={tabs}
                  setTabs={setTabs}
                  openSettings={openSettings}
                  setOpenSettings={setOpenSettings}
                  data={filteredResults}
                />
                <div className="md:hidden flex">
                  {loading ? (
                    showLoadingSkeleton()
                  ) : (
                    <ListView
                      data={filteredResults}
                      selectedTab={selectedTab}
                    />
                  )}
                </div>

                {/* settings */}
                <div className="hidden md:flex cursor-pointer relative">
                  <button
                    onClick={() => setOpenSettings(!openSettings)}
                    className="cursor-pointer"
                  >
                    <CiSettings className="w-5 h-5" />
                  </button>

                  <div
                    className={`bg-gray-100 rounded-md absolute top-8 right-0 p-2 flex flex-col gap-4 transition-all duration-300 ease-in-out transform ${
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
                          className={`flex items-center gap-2 text-sm ${
                            tabs.find((tab) => tab.value === each).enabled
                              ? "text-gray-600"
                              : "text-gray-400"
                          }`}
                        >
                          {tabs.find((tab) => tab.value === each).icon}{" "}
                          {tabs.find((tab) => tab.value === each).name}
                        </p>
                        <button
                          className={`w-[40px] h-[20px] rounded-full border transition-colors duration-200 flex items-center ${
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
                            className={`w-[16px] h-[16px] rounded-full transition-transform duration-200 mx-[2px] bg-white`}
                          ></div>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <hr className="w-full h-[1px] hidden md:flex  bg-gray-300" />
              <div className="hidden md:flex">
                {loading ? (
                  showLoadingSkeleton()
                ) : (
                  <ListView data={filteredResults} selectedTab={selectedTab} />
                )}
              </div>
            </>
          ) : null}
        </section>
      </div>
    </>
  );
}

export default App;
