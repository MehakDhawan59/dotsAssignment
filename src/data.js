export const data = [
  // Files
  {
    id: "f1",
    name: "final_dribbble_presentation.jpg",
    type: "image",
    category: "Presentations",
    lastEdited: "2024-09-09T10:30:00Z",
    editedBy: "John Doe",
    size: "2.4 MB",
    icon: "image",
    tabType: "files",
  },
  {
    id: "f2",
    name: "dribbble_animation.avi",
    type: "video",
    category: "Videos",
    dateAdded: "2024-09-08T14:20:00Z",
    addedBy: "Sarah Wilson",
    size: "45.7 MB",
    icon: "video",
    tabType: "files",
  },
  {
    id: "f3",
    name: "Dribbble Folder",
    type: "folder",
    category: "Projects",
    fileCount: 12,
    lastEdited: "2024-09-08T16:45:00Z",
    size: "156 MB",
    icon: "folder",
    tabType: "files",
  },
  {
    id: "f4",
    name: "dribbble_mockups.psd",
    type: "design",
    category: "Designs",
    lastEdited: "2024-09-07T09:15:00Z",
    editedBy: "Mike Chen",
    size: "78.3 MB",
    icon: "design",
    tabType: "files",
  },
  {
    id: "f5",
    name: "dribbble_shots_collection.pdf",
    type: "document",
    category: "Documents",
    lastEdited: "2024-09-06T11:20:00Z",
    editedBy: "Emma Taylor",
    size: "5.2 MB",
    icon: "document",
    tabType: "files",
  },
  {
    id: "f6",
    name: "dribbble_brand_guidelines.sketch",
    type: "design",
    category: "Brand",
    lastEdited: "2024-09-05T15:30:00Z",
    editedBy: "Alex Rodriguez",
    size: "23.1 MB",
    icon: "design",
    tabType: "files",
  },

  // People
  {
    id: "p1",
    name: "Caroline Dribsson",
    email: "caroline.dribsson@company.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b9c77ebb?w=150",
    status: "unactivated",
    role: "Designer",
    department: "Creative",
    lastSeen: null,
    isOnline: false,
    tabType: "people",
  },
  {
    id: "p2",
    name: "Adam Cadribean",
    email: "adam.cadribean@company.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    status: "active",
    role: "Frontend Developer",
    department: "Engineering",
    lastSeen: "2024-09-09T10:45:00Z",
    isOnline: true,
    tabType: "people",
  },
  {
    id: "p3",
    name: "Margareth Cendribgssen",
    email: "margareth.cendribgssen@company.com",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    status: "active",
    role: "Product Manager",
    department: "Product",
    lastSeen: "2024-09-09T11:20:00Z",
    isOnline: true,
    tabType: "people",
  },
  {
    id: "p4",
    name: "Sarah Dribble",
    email: "sarah.dribble@company.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    status: "active",
    role: "UX Researcher",
    department: "Design",
    lastSeen: "2024-09-08T16:30:00Z",
    isOnline: false,
    tabType: "people",
  },
  {
    id: "p5",
    name: "Michael Dribbleton",
    email: "michael.dribbleton@company.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    status: "active",
    role: "Art Director",
    department: "Creative",
    lastSeen: "2024-09-09T08:15:00Z",
    isOnline: true,
    tabType: "people",
  },

  // Chats
  {
    id: "c1",
    name: "Dribbble Project Discussion",
    type: "group",
    participants: [
      { id: "p1", name: "Caroline Dribsson", avatar: "https://images.unsplash.com/photo-1494790108755-2616b9c77ebb?w=150" },
      { id: "p2", name: "Adam Cadribean", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
      { id: "p3", name: "Margareth Cendribgssen", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" },
    ],
    lastMessage: {
      text: "The dribbble animation looks great! Can we adjust the timing?",
      sender: "Adam Cadribean",
      timestamp: "2024-09-09T11:45:00Z",
    },
    unreadCount: 3,
    isActive: true,
    tabType: "chats",
  },
  {
    id: "c2",
    name: "Caroline Dribsson",
    type: "direct",
    participants: [
      { id: "p1", name: "Caroline Dribsson", avatar: "https://images.unsplash.com/photo-1494790108755-2616b9c77ebb?w=150" },
    ],
    lastMessage: {
      text: "Hey, can you review the dribbble presentation before the meeting?",
      sender: "Caroline Dribsson",
      timestamp: "2024-09-09T09:30:00Z",
    },
    unreadCount: 1,
    isActive: true,
    tabType: "chats",
  },
  {
    id: "c3",
    name: "Dribbble Design Team",
    type: "group",
    participants: [
      { id: "p1", name: "Caroline Dribsson", avatar: "https://images.unsplash.com/photo-1494790108755-2616b9c77ebb?w=150" },
      { id: "p4", name: "Sarah Dribble", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" },
      { id: "p5", name: "Michael Dribbleton", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" },
    ],
    lastMessage: {
      text: "Updated the dribbble brand guidelines. Please check them out!",
      sender: "Michael Dribbleton",
      timestamp: "2024-09-08T17:20:00Z",
    },
    unreadCount: 0,
    isActive: false,
    tabType: "chats",
  },
  {
    id: "c4",
    name: "Dribbble Feedback Thread",
    type: "channel",
    participants: [
      { id: "p1", name: "Caroline Dribsson", avatar: "https://images.unsplash.com/photo-1494790108755-2616b9c77ebb?w=150" },
      { id: "p2", name: "Adam Cadribean", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
      { id: "p3", name: "Margareth Cendribgssen", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" },
      { id: "p4", name: "Sarah Dribble", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" },
    ],
    lastMessage: {
      text: "Great work on the dribbble shots! The color palette is perfect.",
      sender: "Sarah Dribble",
      timestamp: "2024-09-07T14:10:00Z",
    },
    unreadCount: 2,
    isActive: true,
    tabType: "chats",
  },

  // Lists
  {
    id: "l1",
    name: "Dribbble Project Tasks",
    type: "todo",
    itemCount: 12,
    completedCount: 8,
    createdBy: "Caroline Dribsson",
    lastUpdated: "2024-09-09T10:15:00Z",
    priority: "high",
    dueDate: "2024-09-15T00:00:00Z",
    tags: ["design", "urgent", "client-work"],
    tabType: "lists",
  },
  {
    id: "l2",
    name: "Dribbble Shot Ideas",
    type: "ideas",
    itemCount: 25,
    completedCount: 0,
    createdBy: "Sarah Dribble",
    lastUpdated: "2024-09-08T16:45:00Z",
    priority: "medium",
    dueDate: null,
    tags: ["creative", "inspiration", "dribbble"],
    tabType: "lists",
  },
  {
    id: "l3",
    name: "Dribbble Animation Checklist",
    type: "checklist",
    itemCount: 8,
    completedCount: 6,
    createdBy: "Adam Cadribean",
    lastUpdated: "2024-09-09T11:30:00Z",
    priority: "high",
    dueDate: "2024-09-12T00:00:00Z",
    tags: ["animation", "technical", "review"],
    tabType: "lists",
  },
  {
    id: "l4",
    name: "Dribbble Brand Assets",
    type: "resources",
    itemCount: 15,
    completedCount: 15,
    createdBy: "Michael Dribbleton",
    lastUpdated: "2024-09-07T13:20:00Z",
    priority: "low",
    dueDate: null,
    tags: ["brand", "assets", "reference"],
    tabType: "lists",
  },
  {
    id: "l5",
    name: "Dribbble Client Feedback",
    type: "feedback",
    itemCount: 6,
    completedCount: 3,
    createdBy: "Margareth Cendribgssen",
    lastUpdated: "2024-09-08T09:45:00Z",
    priority: "medium",
    dueDate: "2024-09-14T00:00:00Z",
    tags: ["client", "feedback", "revisions"],
    tabType: "lists",
  },
];


//   "searchConfig": {
//     "categories": {
//       "all": {
//         "label": "All",
//         "count": 9,
//         "includes": ["files", "people", "chats", "lists"]
//       },
//       "files": {
//         "label": "Files",
//         "count": 6,
//         "includes": ["files"]
//       },
//       "people": {
//         "label": "People",
//         "count": 3,
//         "includes": ["people"]
//       },
//       "chats": {
//         "label": "Chats",
//         "count": 0,
//         "includes": ["chats"]
//       },
//       "lists": {
//         "label": "Lists",
//         "count": 0,
//         "includes": ["lists"]
//       }
//     },
//     "filters": {
//       "files": {
//         "enabled": true,
//         "icon": "file"
//       },
//       "people": {
//         "enabled": true,
//         "icon": "user"
//       },
//       "chats": {
//         "enabled": false,
//         "icon": "message"
//       },
//       "lists": {
//         "enabled": false,
//         "icon": "list"
//       }
//     }
//   }
