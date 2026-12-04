// Auto-verified YouTube playlist catalog retrieved from live YouTube playlist data
export interface VerifiedPlaylistVideo {
  videoId: string;
  index: number;
  title: string;
  url: string;
  duration: string;
  durationMinutes: number;
  channelName: string;
}

export interface VerifiedPlaylistEntry {
  playlistId: string;
  playlistUrl: string;
  playlistTitle: string;
  channelName: string;
  totalVideos: number;
  videos: VerifiedPlaylistVideo[];
}

export const VERIFIED_YOUTUBE_PLAYLISTS: Record<string, VerifiedPlaylistEntry> = {
  "prompt_engineering": {
    "playlistId": "PL6gx4Cwl9DGDv5eyBLEd9l3ZZzVoroxIZ",
    "playlistUrl": "https://www.youtube.com/playlist?list=PL6gx4Cwl9DGDv5eyBLEd9l3ZZzVoroxIZ",
    "playlistTitle": "Prompt Engineering for Beginners Tutorials",
    "channelName": "thenewboston",
    "totalVideos": 19,
    "videos": [
      {
        "videoId": "GrX4WfT5FI4",
        "title": "Prompt Engineering for Beginners - Tutorial 1 - Introduction to OpenAI API",
        "url": "https://www.youtube.com/watch?v=GrX4WfT5FI4",
        "duration": "25:44",
        "durationMinutes": 26,
        "channelName": "thenewboston",
        "index": 1
      },
      {
        "videoId": "Lk2cefL1dyw",
        "title": "Prompt Engineering for Beginners - Tutorial 2 - Accepting User Input with Granny",
        "url": "https://www.youtube.com/watch?v=Lk2cefL1dyw",
        "duration": "15:25",
        "durationMinutes": 15,
        "channelName": "thenewboston",
        "index": 2
      },
      {
        "videoId": "4fW5AI7UGS4",
        "title": "Prompt Engineering for Beginners - Tutorial 3 - Having a Continuous Conversation",
        "url": "https://www.youtube.com/watch?v=4fW5AI7UGS4",
        "duration": "8:27",
        "durationMinutes": 8,
        "channelName": "thenewboston",
        "index": 3
      },
      {
        "videoId": "mzliUdPTKxc",
        "title": "Prompt Engineering for Beginners - Tutorial 4 - Creating a Code Review Assistant",
        "url": "https://www.youtube.com/watch?v=mzliUdPTKxc",
        "duration": "9:06",
        "durationMinutes": 9,
        "channelName": "thenewboston",
        "index": 4
      },
      {
        "videoId": "zgnFyw19neg",
        "title": "Prompt Engineering for Beginners - Tutorial 5 - Function Calling",
        "url": "https://www.youtube.com/watch?v=zgnFyw19neg",
        "duration": "22:05",
        "durationMinutes": 22,
        "channelName": "thenewboston",
        "index": 5
      },
      {
        "videoId": "B5usn2_XQVE",
        "title": "Prompt Engineering for Beginners - Tutorial 6 - PromptLayer",
        "url": "https://www.youtube.com/watch?v=B5usn2_XQVE",
        "duration": "11:05",
        "durationMinutes": 11,
        "channelName": "thenewboston",
        "index": 6
      },
      {
        "videoId": "ZVllQ9BEt2U",
        "title": "Prompt Engineering for Beginners - Tutorial 7 - New OpenAI Updates",
        "url": "https://www.youtube.com/watch?v=ZVllQ9BEt2U",
        "duration": "4:50",
        "durationMinutes": 5,
        "channelName": "thenewboston",
        "index": 7
      },
      {
        "videoId": "jnXoWCJIlUQ",
        "title": "Prompt Engineering for Beginners - Tutorial 8 - Prompt Templates",
        "url": "https://www.youtube.com/watch?v=jnXoWCJIlUQ",
        "duration": "20:52",
        "durationMinutes": 21,
        "channelName": "thenewboston",
        "index": 8
      },
      {
        "videoId": "He4V-qn188k",
        "title": "Prompt Engineering for Beginners - Tutorial 9 - Scoring",
        "url": "https://www.youtube.com/watch?v=He4V-qn188k",
        "duration": "7:31",
        "durationMinutes": 8,
        "channelName": "thenewboston",
        "index": 9
      },
      {
        "videoId": "LMtUAg6K2_E",
        "title": "Prompt Engineering for Beginners - Tutorial 10 - Image Generation",
        "url": "https://www.youtube.com/watch?v=LMtUAg6K2_E",
        "duration": "7:05",
        "durationMinutes": 7,
        "channelName": "thenewboston",
        "index": 10
      },
      {
        "videoId": "2BPDwDoiw3E",
        "title": "Prompt Engineering for Beginners - Tutorial 11 - Image Variation",
        "url": "https://www.youtube.com/watch?v=2BPDwDoiw3E",
        "duration": "4:13",
        "durationMinutes": 4,
        "channelName": "thenewboston",
        "index": 11
      },
      {
        "videoId": "ROCEdC_lN9Y",
        "title": "Prompt Engineering for Beginners - Tutorial 12 - Large Text Summarizer",
        "url": "https://www.youtube.com/watch?v=ROCEdC_lN9Y",
        "duration": "16:52",
        "durationMinutes": 17,
        "channelName": "thenewboston",
        "index": 12
      },
      {
        "videoId": "g14Rkur1SCw",
        "title": "Prompt Engineering for Beginners - Tutorial 13 - Embeddings",
        "url": "https://www.youtube.com/watch?v=g14Rkur1SCw",
        "duration": "10:29",
        "durationMinutes": 10,
        "channelName": "thenewboston",
        "index": 13
      },
      {
        "videoId": "jSVVsD3H7zs",
        "title": "Prompt Engineering for Beginners - Tutorial 14 - Creating Prompt Templates",
        "url": "https://www.youtube.com/watch?v=jSVVsD3H7zs",
        "duration": "12:51",
        "durationMinutes": 13,
        "channelName": "thenewboston",
        "index": 14
      },
      {
        "videoId": "8hW-OjwpwMk",
        "title": "Prompt Engineering for Beginners - Tutorial 15 - Evaluation Pipeline",
        "url": "https://www.youtube.com/watch?v=8hW-OjwpwMk",
        "duration": "10:13",
        "durationMinutes": 10,
        "channelName": "thenewboston",
        "index": 15
      },
      {
        "videoId": "t8QuD3s9GsI",
        "title": "Prompt Engineering for Beginners - Tutorial 16 - Anthropic",
        "url": "https://www.youtube.com/watch?v=t8QuD3s9GsI",
        "duration": "8:27",
        "durationMinutes": 8,
        "channelName": "thenewboston",
        "index": 16
      },
      {
        "videoId": "_7zmngXU3vE",
        "title": "Prompt Engineering for Beginners - Tutorial 17 - Anthropic Claude 3",
        "url": "https://www.youtube.com/watch?v=_7zmngXU3vE",
        "duration": "14:26",
        "durationMinutes": 14,
        "channelName": "thenewboston",
        "index": 17
      },
      {
        "videoId": "Reujw-HcTps",
        "title": "Prompt Engineering for Beginners - Tutorial 18 - Building Your Own ChatGPT (part 1)",
        "url": "https://www.youtube.com/watch?v=Reujw-HcTps",
        "duration": "31:13",
        "durationMinutes": 31,
        "channelName": "thenewboston",
        "index": 18
      },
      {
        "videoId": "C2_nVCUegKw",
        "title": "Prompt Engineering for Beginners - Tutorial 19 - Building Your Own ChatGPT (part 2)",
        "url": "https://www.youtube.com/watch?v=C2_nVCUegKw",
        "duration": "7:26",
        "durationMinutes": 7,
        "channelName": "thenewboston",
        "index": 19
      }
    ]
  },
  "excel_basics": {
    "playlistId": "PLH3GdvhvIjdYW35NQRRwIJzWKpzFwatuK",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLH3GdvhvIjdYW35NQRRwIJzWKpzFwatuK",
    "playlistTitle": "Microsoft Excel Complete Course",
    "channelName": "The Coding Box",
    "totalVideos": 49,
    "videos": [
      {
        "videoId": "uFAPsuptpVY",
        "title": "Introduction to Microsoft Excel in Hindi | Learn Excel Basics Step by Step",
        "url": "https://www.youtube.com/watch?v=uFAPsuptpVY",
        "duration": "15:48",
        "durationMinutes": 16,
        "channelName": "The Coding Box",
        "index": 1
      },
      {
        "videoId": "-91GdU2n-M8",
        "title": "Excel Paste Special Explained in Hindi | Step by Step Guide",
        "url": "https://www.youtube.com/watch?v=-91GdU2n-M8",
        "duration": "18:07",
        "durationMinutes": 18,
        "channelName": "The Coding Box",
        "index": 2
      },
      {
        "videoId": "uyy9-t0CMHs",
        "title": "Excel Home Tab Explained Step‑by‑Step in Hindi | Formatting, Clipboard, Styles & More",
        "url": "https://www.youtube.com/watch?v=uyy9-t0CMHs",
        "duration": "23:05",
        "durationMinutes": 23,
        "channelName": "The Coding Box",
        "index": 3
      },
      {
        "videoId": "i8kFP2cpm2I",
        "title": "MS Excel Conditional Formatting Explained in Hindi | Rules, Colours & Formulas | Step by Step Guide",
        "url": "https://www.youtube.com/watch?v=i8kFP2cpm2I",
        "duration": "18:26",
        "durationMinutes": 18,
        "channelName": "The Coding Box",
        "index": 4
      },
      {
        "videoId": "imb8wMgVvmM",
        "title": "Excel Sorting Tutorial | Sort Data Quickly & Easily in Hindi",
        "url": "https://www.youtube.com/watch?v=imb8wMgVvmM",
        "duration": "11:15",
        "durationMinutes": 11,
        "channelName": "The Coding Box",
        "index": 5
      },
      {
        "videoId": "6JZIwubPvtE",
        "title": "MS Excel Filter Explained in Hindi | Step by Step Guide for Beginners",
        "url": "https://www.youtube.com/watch?v=6JZIwubPvtE",
        "duration": "12:52",
        "durationMinutes": 13,
        "channelName": "The Coding Box",
        "index": 6
      },
      {
        "videoId": "KHbREULwlSs",
        "title": "MS Excel Advanced Filter Explained in Hindi | Step by Step Guide",
        "url": "https://www.youtube.com/watch?v=KHbREULwlSs",
        "duration": "20:54",
        "durationMinutes": 21,
        "channelName": "The Coding Box",
        "index": 7
      },
      {
        "videoId": "vfTm5zsXRlY",
        "title": "Excel Reporting Tips & Tricks 2026 | Make Reports Fast & Accurate",
        "url": "https://www.youtube.com/watch?v=vfTm5zsXRlY",
        "duration": "14:53",
        "durationMinutes": 15,
        "channelName": "The Coding Box",
        "index": 8
      },
      {
        "videoId": "_Bp04M0VAtA",
        "title": "Excel Reporting Tips & Tricks 2026 Part-2 | Make Reports Fast & Accurate",
        "url": "https://www.youtube.com/watch?v=_Bp04M0VAtA",
        "duration": "12:04",
        "durationMinutes": 12,
        "channelName": "The Coding Box",
        "index": 9
      },
      {
        "videoId": "6IFJK5g0Nqc",
        "title": "Excel Slicer and Naming Range Tutorial in Hindi | Step-by-Step with Examples",
        "url": "https://www.youtube.com/watch?v=6IFJK5g0Nqc",
        "duration": "13:42",
        "durationMinutes": 14,
        "channelName": "The Coding Box",
        "index": 10
      },
      {
        "videoId": "10V0Iq4b_w8",
        "title": "Excel Functions & Formulas for Beginners | Complete Excel Guide in Hindi",
        "url": "https://www.youtube.com/watch?v=10V0Iq4b_w8",
        "duration": "12:19",
        "durationMinutes": 12,
        "channelName": "The Coding Box",
        "index": 11
      },
      {
        "videoId": "3f3Nn7kB2tM",
        "title": "Excel COUNTIF Function Full Tutorial in Hindi | COUNTIF Formula with Examples | Excel Formulas Class",
        "url": "https://www.youtube.com/watch?v=3f3Nn7kB2tM",
        "duration": "17:43",
        "durationMinutes": 18,
        "channelName": "The Coding Box",
        "index": 12
      },
      {
        "videoId": "l6ApvS1VirE",
        "title": "Cell Reference in Excel | Relative, Absolute & Mixed Reference Explained (Hindi)",
        "url": "https://www.youtube.com/watch?v=l6ApvS1VirE",
        "duration": "10:25",
        "durationMinutes": 10,
        "channelName": "The Coding Box",
        "index": 13
      },
      {
        "videoId": "Q1v_Ct41VPg",
        "title": "Excel COUNTIFS Function Full Tutorial in Hindi | COUNTIFS Formula with Examples",
        "url": "https://www.youtube.com/watch?v=Q1v_Ct41VPg",
        "duration": "14:42",
        "durationMinutes": 15,
        "channelName": "The Coding Box",
        "index": 14
      },
      {
        "videoId": "hP5n9nMSSbM",
        "title": "Excel SUM Function Full Tutorial in Hindi | SUM Formula with Examples | The Coding Box",
        "url": "https://www.youtube.com/watch?v=hP5n9nMSSbM",
        "duration": "12:54",
        "durationMinutes": 13,
        "channelName": "The Coding Box",
        "index": 15
      },
      {
        "videoId": "ZKqs79RgsNg",
        "title": "Excel SUMIF & SUMIFS Function Full Tutorial in Hindi | Step by Step with Practical Examples",
        "url": "https://www.youtube.com/watch?v=ZKqs79RgsNg",
        "duration": "15:47",
        "durationMinutes": 16,
        "channelName": "The Coding Box",
        "index": 16
      },
      {
        "videoId": "fUpJbp910CI",
        "title": "Excel SUMPRODUCT Formula Explained in Hindi | From Basic to Advanced with Practical Examples",
        "url": "https://www.youtube.com/watch?v=fUpJbp910CI",
        "duration": "18:54",
        "durationMinutes": 19,
        "channelName": "The Coding Box",
        "index": 17
      },
      {
        "videoId": "Q8toUPkNmvc",
        "title": "Excel Reporting Functions Full Tutorial in Hindi | Beginner to Advanced with Examples",
        "url": "https://www.youtube.com/watch?v=Q8toUPkNmvc",
        "duration": "12:00",
        "durationMinutes": 12,
        "channelName": "The Coding Box",
        "index": 18
      },
      {
        "videoId": "7M3FgxgRH5M",
        "title": "Excel Reporting Functions Part-2 Full Tutorial in Hindi | Beginner to Advanced with Examples",
        "url": "https://www.youtube.com/watch?v=7M3FgxgRH5M",
        "duration": "15:02",
        "durationMinutes": 15,
        "channelName": "The Coding Box",
        "index": 19
      },
      {
        "videoId": "cMeqzXicqNY",
        "title": "Excel Logical Functions Full Tutorial in Hindi | IF, AND, OR, NOT Formula with Practical Examples",
        "url": "https://www.youtube.com/watch?v=cMeqzXicqNY",
        "duration": "20:37",
        "durationMinutes": 21,
        "channelName": "The Coding Box",
        "index": 20
      },
      {
        "videoId": "Pk14LSUEYtE",
        "title": "Excel Logical Functions Full Tutorial Part-2 in Hindi | IF, AND, OR, NOT Formula with Examples",
        "url": "https://www.youtube.com/watch?v=Pk14LSUEYtE",
        "duration": "18:22",
        "durationMinutes": 18,
        "channelName": "The Coding Box",
        "index": 21
      },
      {
        "videoId": "F1DeTeL7jl8",
        "title": "Excel Advanced Conditional Formatting | Formula Based Highlighting (Hindi)",
        "url": "https://www.youtube.com/watch?v=F1DeTeL7jl8",
        "duration": "14:46",
        "durationMinutes": 15,
        "channelName": "The Coding Box",
        "index": 22
      },
      {
        "videoId": "nuVKZ5N1eoA",
        "title": "Excel Text Functions Tutorial | Data Cleaning & Text Analysis in Excel (Hindi)",
        "url": "https://www.youtube.com/watch?v=nuVKZ5N1eoA",
        "duration": "14:46",
        "durationMinutes": 15,
        "channelName": "The Coding Box",
        "index": 23
      },
      {
        "videoId": "s-wNmjvzgLQ",
        "title": "Advanced Text Functions in Excel | TEXT, LEFT, RIGHT, MID, LEN, TRIM, CLEAN (Full Tutorial)",
        "url": "https://www.youtube.com/watch?v=s-wNmjvzgLQ",
        "duration": "15:08",
        "durationMinutes": 15,
        "channelName": "The Coding Box",
        "index": 24
      },
      {
        "videoId": "agQMap4vbCU",
        "title": "Excel Date & Time Functions Full Tutorial in Hindi | TODAY, NOW, DATEDIF, WORKDAY, WEEKDAY",
        "url": "https://www.youtube.com/watch?v=agQMap4vbCU",
        "duration": "15:58",
        "durationMinutes": 16,
        "channelName": "The Coding Box",
        "index": 25
      },
      {
        "videoId": "WROqwvK6J1M",
        "title": "Excel Data Validation Complete Guide 🔥 | Dropdown List, Input Rule & Error Alert (Hindi)",
        "url": "https://www.youtube.com/watch?v=WROqwvK6J1M",
        "duration": "10:51",
        "durationMinutes": 11,
        "channelName": "The Coding Box",
        "index": 26
      },
      {
        "videoId": "2kOR5Af3rIU",
        "title": "Excel Errors Explained 🔥 | #DIV/0!, #VALUE!, #REF!, #NAME?, #N/A Fix in Hindi",
        "url": "https://www.youtube.com/watch?v=2kOR5Af3rIU",
        "duration": "9:41",
        "durationMinutes": 10,
        "channelName": "The Coding Box",
        "index": 27
      },
      {
        "videoId": "p3FaENPFDEc",
        "title": "VLOOKUP Formula Explained with Real Examples 🔥 (Hindi) | The Coding Box",
        "url": "https://www.youtube.com/watch?v=p3FaENPFDEc",
        "duration": "14:48",
        "durationMinutes": 15,
        "channelName": "The Coding Box",
        "index": 28
      },
      {
        "videoId": "VWthFeMDhcA",
        "title": "Excel VLOOKUP Part 2 in Hindi🔥| Real Life Examples + Advanced Use | The Coding Box",
        "url": "https://www.youtube.com/watch?v=VWthFeMDhcA",
        "duration": "11:59",
        "durationMinutes": 12,
        "channelName": "The Coding Box",
        "index": 29
      },
      {
        "videoId": "NTuqDWbUecg",
        "title": "XLOOKUP Function Explained | Learn in 10 Minutes ⚡| The Coding Box",
        "url": "https://www.youtube.com/watch?v=NTuqDWbUecg",
        "duration": "11:57",
        "durationMinutes": 12,
        "channelName": "The Coding Box",
        "index": 30
      },
      {
        "videoId": "oH5JAjgAvm4",
        "title": "MATCH Function + CHOOSE Function Explained | Excel Tutorial Hindi | The Coding Box",
        "url": "https://www.youtube.com/watch?v=oH5JAjgAvm4",
        "duration": "14:42",
        "durationMinutes": 15,
        "channelName": "The Coding Box",
        "index": 31
      },
      {
        "videoId": "twqAaIPf4Xk",
        "title": "Excel INDEX Function Explained 🔥 | Step by Step (Hindi) | The coding Box 🔥",
        "url": "https://www.youtube.com/watch?v=twqAaIPf4Xk",
        "duration": "12:50",
        "durationMinutes": 13,
        "channelName": "The Coding Box",
        "index": 32
      },
      {
        "videoId": "qpV1DjQksVU",
        "title": "Excel OFFSET Function Explained in Hindi  | Step by Step Guide 🔥| The Coding Box",
        "url": "https://www.youtube.com/watch?v=qpV1DjQksVU",
        "duration": "12:03",
        "durationMinutes": 12,
        "channelName": "The Coding Box",
        "index": 33
      },
      {
        "videoId": "liYYL6vVKBw",
        "title": "ChatGPT + Excel | Work 10x Faster (Easy Tricks)  Hindi ⚡| The Coding Box",
        "url": "https://www.youtube.com/watch?v=liYYL6vVKBw",
        "duration": "8:24",
        "durationMinutes": 8,
        "channelName": "The Coding Box",
        "index": 34
      },
      {
        "videoId": "j1b9PJrZ-HM",
        "title": "Excel AI Formula Explained in Hindi | Complete Guide (Hindi)🔥| The Coding Box",
        "url": "https://www.youtube.com/watch?v=j1b9PJrZ-HM",
        "duration": "9:48",
        "durationMinutes": 10,
        "channelName": "The Coding Box",
        "index": 35
      },
      {
        "videoId": "2wmdptM1m0U",
        "title": "Flash Fill & Auto Series Excel | Learn in 10 Minutes 🔥 Hindi | The Coding Box",
        "url": "https://www.youtube.com/watch?v=2wmdptM1m0U",
        "duration": "11:11",
        "durationMinutes": 11,
        "channelName": "The Coding Box",
        "index": 36
      },
      {
        "videoId": "giAZTZTJeEA",
        "title": "Excel Analysis Tools 🔥 | Consolidate | Scenario Manager | Data Table  in Hindi | The Coding Box",
        "url": "https://www.youtube.com/watch?v=giAZTZTJeEA",
        "duration": "12:02",
        "durationMinutes": 12,
        "channelName": "The Coding Box",
        "index": 37
      },
      {
        "videoId": "5InU1nvE-xI",
        "title": "Learn Excel Data Import in 10 Minutes | CSV, PDF, Notepad & Web Data ⬇️ The Coding Box",
        "url": "https://www.youtube.com/watch?v=5InU1nvE-xI",
        "duration": "7:37",
        "durationMinutes": 8,
        "channelName": "The Coding Box",
        "index": 38
      },
      {
        "videoId": "i-YPX5Md3JI",
        "title": "Excel Power Query for Beginners – Complete Practical Class | Import, Clean & Transform Data",
        "url": "https://www.youtube.com/watch?v=i-YPX5Md3JI",
        "duration": "9:00",
        "durationMinutes": 9,
        "channelName": "The Coding Box",
        "index": 39
      },
      {
        "videoId": "5JnDWKJHR50",
        "title": "Excel Tips & Tricks ⚡ Master Formulas, Shortcuts & More  | The Coding Box",
        "url": "https://www.youtube.com/watch?v=5JnDWKJHR50",
        "duration": "11:35",
        "durationMinutes": 12,
        "channelName": "The Coding Box",
        "index": 40
      },
      {
        "videoId": "ppd80hlSoMc",
        "title": "Excel Tips & Tricks Part-2⚡Master Formulas, Shortcuts & More  | The Coding Box",
        "url": "https://www.youtube.com/watch?v=ppd80hlSoMc",
        "duration": "10:53",
        "durationMinutes": 11,
        "channelName": "The Coding Box",
        "index": 41
      },
      {
        "videoId": "8vx1S4yS-Fw",
        "title": "Excel Pivot Table Tutorial for Beginners Fast & Easy | Excel Data Analysis | The Coding Box",
        "url": "https://www.youtube.com/watch?v=8vx1S4yS-Fw",
        "duration": "13:46",
        "durationMinutes": 14,
        "channelName": "The Coding Box",
        "index": 42
      },
      {
        "videoId": "Z3EExShReUQ",
        "title": "Excel Charts Complete Tutorial 🔥 | 0 to Advanced in 20 Minutes | The Coding Box",
        "url": "https://www.youtube.com/watch?v=Z3EExShReUQ",
        "duration": "9:15",
        "durationMinutes": 9,
        "channelName": "The Coding Box",
        "index": 43
      },
      {
        "videoId": "fOLF4qVKYxA",
        "title": "Excel Shortcut Keys 🔥 | Work 10x Faster in Just 15 Minutes | The Coding Box",
        "url": "https://www.youtube.com/watch?v=fOLF4qVKYxA",
        "duration": "10:04",
        "durationMinutes": 10,
        "channelName": "The Coding Box",
        "index": 44
      },
      {
        "videoId": "oAOW7ON8q1Q",
        "title": "Excel Macro Complete Tutorial | Work 10x Faster (Hindi) | The Coding Box",
        "url": "https://www.youtube.com/watch?v=oAOW7ON8q1Q",
        "duration": "9:51",
        "durationMinutes": 10,
        "channelName": "The Coding Box",
        "index": 45
      },
      {
        "videoId": "8KIpAWgrCNM",
        "title": "Excel Interview Complete Guide 🚀 | Beginner to Advanced | The Coding Box",
        "url": "https://www.youtube.com/watch?v=8KIpAWgrCNM",
        "duration": "12:17",
        "durationMinutes": 12,
        "channelName": "The Coding Box",
        "index": 46
      },
      {
        "videoId": "vk05jilOFjE",
        "title": "Excel Interview Complete Guide  Part-2  🚀 | Beginner to Advanced | The Coding Box",
        "url": "https://www.youtube.com/watch?v=vk05jilOFjE",
        "duration": "9:44",
        "durationMinutes": 10,
        "channelName": "The Coding Box",
        "index": 47
      },
      {
        "videoId": "vs5NiIe6rb4",
        "title": "Excel Interview Complete Guide  Part-3  🚀 | Beginner to Advanced | The Coding Box",
        "url": "https://www.youtube.com/watch?v=vs5NiIe6rb4",
        "duration": "11:59",
        "durationMinutes": 12,
        "channelName": "The Coding Box",
        "index": 48
      },
      {
        "videoId": "WZQDj3_8E60",
        "title": "Excel Interview Questions Part-4 | Top Questions with Answers (2026) | The Coding Box",
        "url": "https://www.youtube.com/watch?v=WZQDj3_8E60",
        "duration": "12:27",
        "durationMinutes": 12,
        "channelName": "The Coding Box",
        "index": 49
      }
    ]
  },
  "advanced_excel": {
    "playlistId": "PLzj7TwUeMQ3hhKEX9VBkzc8_bJ3Yjd6Pd",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLzj7TwUeMQ3hhKEX9VBkzc8_bJ3Yjd6Pd",
    "playlistTitle": "Advanced Pivot Tables in Excel Tutorial",
    "channelName": "Simon Sez IT",
    "totalVideos": 13,
    "videos": [
      {
        "videoId": "02-5BsJxqzU",
        "title": "Excel PivotTables (2026): Beginner to Advanced",
        "url": "https://www.youtube.com/watch?v=02-5BsJxqzU",
        "duration": "3:25:48",
        "durationMinutes": 206,
        "channelName": "Simon Sez IT",
        "index": 1
      },
      {
        "videoId": "udQNjLv--Vs",
        "title": "Using the Data Model to Create Pivot Tables: 1-Hour Tutorial!",
        "url": "https://www.youtube.com/watch?v=udQNjLv--Vs",
        "duration": "42:47",
        "durationMinutes": 43,
        "channelName": "Simon Sez IT",
        "index": 2
      },
      {
        "videoId": "-CyKEJXrYTI",
        "title": "Advanced Pivot Tables Tutorial in Excel - 2.5 Hour Pivot Table Excel Course",
        "url": "https://www.youtube.com/watch?v=-CyKEJXrYTI",
        "duration": "2:43:53",
        "durationMinutes": 164,
        "channelName": "Simon Sez IT",
        "index": 3
      },
      {
        "videoId": "pSwGX1e8bvc",
        "title": "Pivot Tables in Excel: Using GETPIVOTDATA Formula",
        "url": "https://www.youtube.com/watch?v=pSwGX1e8bvc",
        "duration": "9:42",
        "durationMinutes": 10,
        "channelName": "Simon Sez IT",
        "index": 4
      },
      {
        "videoId": "nH5El4pusqo",
        "title": "Interactive Dashboard in Excel: Dynamic Pivot Charts in Excel with Slicers!",
        "url": "https://www.youtube.com/watch?v=nH5El4pusqo",
        "duration": "11:43",
        "durationMinutes": 12,
        "channelName": "Simon Sez IT",
        "index": 5
      },
      {
        "videoId": "JFkAiZipmP4",
        "title": "Advanced Pivot Tables in Excel: 1-hour Excel Pivot Tables Tutorial",
        "url": "https://www.youtube.com/watch?v=JFkAiZipmP4",
        "duration": "1:08:00",
        "durationMinutes": 68,
        "channelName": "Simon Sez IT",
        "index": 6
      },
      {
        "videoId": "336F0TIPkjc",
        "title": "Pivot Charts Tutorial: Microsoft Excel Tutorial",
        "url": "https://www.youtube.com/watch?v=336F0TIPkjc",
        "duration": "18:58",
        "durationMinutes": 19,
        "channelName": "Simon Sez IT",
        "index": 7
      },
      {
        "videoId": "80htpBa6OaM",
        "title": "Power Pivot Tutorial & Power Query in Excel - 1-Hour Class",
        "url": "https://www.youtube.com/watch?v=80htpBa6OaM",
        "duration": "1:02:30",
        "durationMinutes": 63,
        "channelName": "Simon Sez IT",
        "index": 8
      },
      {
        "videoId": "UrUhfQREzCg",
        "title": "How to Create a Stunning Interactive Dashboard in Excel! Sales Excel Dashboard - Crash Course",
        "url": "https://www.youtube.com/watch?v=UrUhfQREzCg",
        "duration": "1:54:00",
        "durationMinutes": 114,
        "channelName": "Simon Sez IT",
        "index": 9
      },
      {
        "videoId": "3qiHGXEWOe4",
        "title": "Creating an Interactive Dashboard in Excel Using Pivot Tables, Pivot Charts and Slicers",
        "url": "https://www.youtube.com/watch?v=3qiHGXEWOe4",
        "duration": "1:01:04",
        "durationMinutes": 61,
        "channelName": "Simon Sez IT",
        "index": 10
      },
      {
        "videoId": "_ruOr1iD3GU",
        "title": "PivotTables for Excel: A Quick 1-Hour Crash Course!",
        "url": "https://www.youtube.com/watch?v=_ruOr1iD3GU",
        "duration": "53:31",
        "durationMinutes": 54,
        "channelName": "Simon Sez IT",
        "index": 11
      },
      {
        "videoId": "p-qbJ9PwNu4",
        "title": "Create Microsoft Excel Pivot Charts and Map Charts!",
        "url": "https://www.youtube.com/watch?v=p-qbJ9PwNu4",
        "duration": "33:22",
        "durationMinutes": 33,
        "channelName": "Simon Sez IT",
        "index": 12
      },
      {
        "videoId": "q_WKkRpIE_k",
        "title": "Microsoft Excel PivotTables Explained",
        "url": "https://www.youtube.com/watch?v=q_WKkRpIE_k",
        "duration": "49:27",
        "durationMinutes": 49,
        "channelName": "Simon Sez IT",
        "index": 13
      }
    ]
  },
  "ai_literacy": {
    "playlistId": "PLlrxD0HtieHj2nfK54c62lcs3-YSTx3Je",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLlrxD0HtieHj2nfK54c62lcs3-YSTx3Je",
    "playlistTitle": "Generative AI for Beginners",
    "channelName": "Microsoft Developer",
    "totalVideos": 19,
    "videos": [
      {
        "videoId": "lFXQkBvEe0o",
        "title": "Introduction to Generative AI and LLMs [Pt 1] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=lFXQkBvEe0o",
        "duration": "10:42",
        "durationMinutes": 11,
        "channelName": "Microsoft Developer",
        "index": 1
      },
      {
        "videoId": "KIRUeDKscfI",
        "title": "Exploring and comparing different LLMs [Pt 2] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=KIRUeDKscfI",
        "duration": "21:09",
        "durationMinutes": 21,
        "channelName": "Microsoft Developer",
        "index": 2
      },
      {
        "videoId": "YOp-e1GjZdA",
        "title": "Using Generative AI Responsibly [Pt 3] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=YOp-e1GjZdA",
        "duration": "9:31",
        "durationMinutes": 10,
        "channelName": "Microsoft Developer",
        "index": 3
      },
      {
        "videoId": "GElCu2kUlRs",
        "title": "Understanding Prompt Engineering Fundamentals [Pt 4] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=GElCu2kUlRs",
        "duration": "23:24",
        "durationMinutes": 23,
        "channelName": "Microsoft Developer",
        "index": 4
      },
      {
        "videoId": "BAjzkaCdRok",
        "title": "Creating Advanced Prompts [Pt 5] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=BAjzkaCdRok",
        "duration": "17:08",
        "durationMinutes": 17,
        "channelName": "Microsoft Developer",
        "index": 5
      },
      {
        "videoId": "0Y5Luf5sRQA",
        "title": "Building Text Generation Applications [Pt 6] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=0Y5Luf5sRQA",
        "duration": "15:42",
        "durationMinutes": 16,
        "channelName": "Microsoft Developer",
        "index": 6
      },
      {
        "videoId": "R9V0ZY1BEQo",
        "title": "Building Chat Applications [Pt 7] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=R9V0ZY1BEQo",
        "duration": "13:43",
        "durationMinutes": 14,
        "channelName": "Microsoft Developer",
        "index": 7
      },
      {
        "videoId": "W0-nzXjOjr0",
        "title": "Building Search Apps Vector Databases [Pt 8] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=W0-nzXjOjr0",
        "duration": "18:08",
        "durationMinutes": 18,
        "channelName": "Microsoft Developer",
        "index": 8
      },
      {
        "videoId": "B5VP0_J7cs8",
        "title": "Building Image Generation Applications [Pt 9] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=B5VP0_J7cs8",
        "duration": "22:34",
        "durationMinutes": 23,
        "channelName": "Microsoft Developer",
        "index": 9
      },
      {
        "videoId": "1vzq3Nd8GBA",
        "title": "Building Low Code AI Applications [Pt 10] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=1vzq3Nd8GBA",
        "duration": "16:33",
        "durationMinutes": 17,
        "channelName": "Microsoft Developer",
        "index": 10
      },
      {
        "videoId": "DgUdCLX8qYQ",
        "title": "Integrating External Applications with Function Calling [Pt 11] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=DgUdCLX8qYQ",
        "duration": "9:21",
        "durationMinutes": 9,
        "channelName": "Microsoft Developer",
        "index": 11
      },
      {
        "videoId": "VKbCejSICA8",
        "title": "Designing UX for AI Applications [Pt 12] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=VKbCejSICA8",
        "duration": "12:42",
        "durationMinutes": 13,
        "channelName": "Microsoft Developer",
        "index": 12
      },
      {
        "videoId": "m0vXwsx5DNg",
        "title": "Securing Your Generative AI Applications [Pt 13] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=m0vXwsx5DNg",
        "duration": "8:21",
        "durationMinutes": 8,
        "channelName": "Microsoft Developer",
        "index": 13
      },
      {
        "videoId": "ewtQY_RJrzs",
        "title": "The Generative AI Application Lifecycle [Pt 14] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=ewtQY_RJrzs",
        "duration": "12:34",
        "durationMinutes": 13,
        "channelName": "Microsoft Developer",
        "index": 14
      },
      {
        "videoId": "4l8zhHUBeyI",
        "title": "Retrieval Augmented Generation (RAG) and Vector Databases [Pt 15] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=4l8zhHUBeyI",
        "duration": "11:01",
        "durationMinutes": 11,
        "channelName": "Microsoft Developer",
        "index": 15
      },
      {
        "videoId": "CuICgfuHFSg",
        "title": "Open Source Models and Hugging Face [Pt 16] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=CuICgfuHFSg",
        "duration": "11:39",
        "durationMinutes": 12,
        "channelName": "Microsoft Developer",
        "index": 16
      },
      {
        "videoId": "yAXVW-lUINc",
        "title": "AI Agents [Pt 17] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=yAXVW-lUINc",
        "duration": "8:04",
        "durationMinutes": 8,
        "channelName": "Microsoft Developer",
        "index": 17
      },
      {
        "videoId": "6UAwhL9Q-TQ",
        "title": "Fine-Tuning LLMs [Pt 18] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=6UAwhL9Q-TQ",
        "duration": "20:57",
        "durationMinutes": 21,
        "channelName": "Microsoft Developer",
        "index": 18
      },
      {
        "videoId": "k7HaeJs-N-o",
        "title": "Full Series [Part 1-18] | Generative AI for Beginners",
        "url": "https://www.youtube.com/watch?v=k7HaeJs-N-o",
        "duration": "4:20:18",
        "durationMinutes": 260,
        "channelName": "Microsoft Developer",
        "index": 19
      }
    ]
  },
  "power_bi": {
    "playlistId": "PLNcg_FV9n7qZge4KDGqGtqgiuVuhVZWzu",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLNcg_FV9n7qZge4KDGqGtqgiuVuhVZWzu",
    "playlistTitle": "Power BI Ultimate Course",
    "channelName": "Data with Baraa",
    "totalVideos": 33,
    "videos": [
      {
        "videoId": "PDXpM7IvXis",
        "title": "What Is Power BI? The Full Story Visually Explained | #PowerBI Course 1",
        "url": "https://www.youtube.com/watch?v=PDXpM7IvXis",
        "duration": "21:14",
        "durationMinutes": 21,
        "channelName": "Data with Baraa",
        "index": 1
      },
      {
        "videoId": "WdCltDhmRLo",
        "title": "Learn Power BI FAST – Full Beginner Crash Course (1 Hour)",
        "url": "https://www.youtube.com/watch?v=WdCltDhmRLo",
        "duration": "45:54",
        "durationMinutes": 46,
        "channelName": "Data with Baraa",
        "index": 2
      },
      {
        "videoId": "MQTBBguOOYM",
        "title": "Power BI Import Explained Simply (What Really Happens) | #PowerBI Course 3",
        "url": "https://www.youtube.com/watch?v=MQTBBguOOYM",
        "duration": "11:37",
        "durationMinutes": 12,
        "channelName": "Data with Baraa",
        "index": 3
      },
      {
        "videoId": "QR03oeguXF8",
        "title": "Power BI Direct Query (Explained Visually) | #PowerBI Course 4",
        "url": "https://www.youtube.com/watch?v=QR03oeguXF8",
        "duration": "16:11",
        "durationMinutes": 16,
        "channelName": "Data with Baraa",
        "index": 4
      },
      {
        "videoId": "qERiF30vW4g",
        "title": "Power BI DirectQuery vs Import (How to Choose Correctly) | #PowerBI Course 5",
        "url": "https://www.youtube.com/watch?v=qERiF30vW4g",
        "duration": "12:07",
        "durationMinutes": 12,
        "channelName": "Data with Baraa",
        "index": 5
      },
      {
        "videoId": "T8jfM5kAdwM",
        "title": "Power BI LIVE Connection (Explained Visually) | #PowerBI Course 6",
        "url": "https://www.youtube.com/watch?v=T8jfM5kAdwM",
        "duration": "14:12",
        "durationMinutes": 14,
        "channelName": "Data with Baraa",
        "index": 6
      },
      {
        "videoId": "ROLhrYkUQhc",
        "title": "How to Choose? Import vs DirectQuery vs Live Connection in Power BI | #PowerBI Course 7",
        "url": "https://www.youtube.com/watch?v=ROLhrYkUQhc",
        "duration": "3:17",
        "durationMinutes": 3,
        "channelName": "Data with Baraa",
        "index": 7
      },
      {
        "videoId": "MRDWuxXs_9Y",
        "title": "Power BI File Types Explained: PBIX vs PBIT (Explained Visually) | #Power BI Course 8",
        "url": "https://www.youtube.com/watch?v=MRDWuxXs_9Y",
        "duration": "17:53",
        "durationMinutes": 18,
        "channelName": "Data with Baraa",
        "index": 8
      },
      {
        "videoId": "NcPHZnBS4Bo",
        "title": "Power BI Projects: Why PBIP Files Change Everything (Explained Visually) | #Power BI Course 9",
        "url": "https://www.youtube.com/watch?v=NcPHZnBS4Bo",
        "duration": "17:53",
        "durationMinutes": 18,
        "channelName": "Data with Baraa",
        "index": 9
      },
      {
        "videoId": "T0D6fSdfkO8",
        "title": "Power Query Tutorial for Beginners (Step by Step) | #Power BI Course 10",
        "url": "https://www.youtube.com/watch?v=T0D6fSdfkO8",
        "duration": "41:08",
        "durationMinutes": 41,
        "channelName": "Data with Baraa",
        "index": 10
      },
      {
        "videoId": "li1DNt0MY5g",
        "title": "Handle Missing Values in Power Query (Visually Explained) | #Power BI Course 11",
        "url": "https://www.youtube.com/watch?v=li1DNt0MY5g",
        "duration": "21:02",
        "durationMinutes": 21,
        "channelName": "Data with Baraa",
        "index": 11
      },
      {
        "videoId": "SSSeRQPq_Xs",
        "title": "Merge vs Append Tables in Power Query (Visually Explained) | #Power BI Course 12",
        "url": "https://www.youtube.com/watch?v=SSSeRQPq_Xs",
        "duration": "31:44",
        "durationMinutes": 32,
        "channelName": "Data with Baraa",
        "index": 12
      },
      {
        "videoId": "xWan9LY0mYQ",
        "title": "Pivot vs Unpivot in Power Query (Visually Explained) | #Power BI Course 13",
        "url": "https://www.youtube.com/watch?v=xWan9LY0mYQ",
        "duration": "12:07",
        "durationMinutes": 12,
        "channelName": "Data with Baraa",
        "index": 13
      },
      {
        "videoId": "jova3i1u3xo",
        "title": "How to Organize Power Query (Reference vs Duplicate) | #Power BI Course 14",
        "url": "https://www.youtube.com/watch?v=jova3i1u3xo",
        "duration": "11:46",
        "durationMinutes": 12,
        "channelName": "Data with Baraa",
        "index": 14
      },
      {
        "videoId": "my3YXrqQbPI",
        "title": "Why Power BI Projects Fail Without Data Modeling | #Power BI Course 15",
        "url": "https://www.youtube.com/watch?v=my3YXrqQbPI",
        "duration": "12:10",
        "durationMinutes": 12,
        "channelName": "Data with Baraa",
        "index": 15
      },
      {
        "videoId": "TtxfKIe0HuQ",
        "title": "BI Data Modeling Explained: Star Schema, Snowflake & Galaxy | #Power BI Course 16",
        "url": "https://www.youtube.com/watch?v=TtxfKIe0HuQ",
        "duration": "15:10",
        "durationMinutes": 15,
        "channelName": "Data with Baraa",
        "index": 16
      },
      {
        "videoId": "-0GctLQhcjY",
        "title": "Power BI Relationships Explained (Cardinality, Filter Direction) | #Power BI Course 17",
        "url": "https://www.youtube.com/watch?v=-0GctLQhcjY",
        "duration": "11:10",
        "durationMinutes": 11,
        "channelName": "Data with Baraa",
        "index": 17
      },
      {
        "videoId": "Eazu28FSKEU",
        "title": "How to Build a Clean Star Schema in Power BI  | #Power BI Course 18",
        "url": "https://www.youtube.com/watch?v=Eazu28FSKEU",
        "duration": "18:05",
        "durationMinutes": 18,
        "channelName": "Data with Baraa",
        "index": 18
      },
      {
        "videoId": "XZoj-VCc3fM",
        "title": "Power BI Ambiguous Explained (Active vs Inactive Relationships) | #Power BI Course 19",
        "url": "https://www.youtube.com/watch?v=XZoj-VCc3fM",
        "duration": "6:33",
        "durationMinutes": 7,
        "channelName": "Data with Baraa",
        "index": 19
      },
      {
        "videoId": "FTYeKznXBpo",
        "title": "How to Handle One-to-One Dimensions? | #Power BI Course 20",
        "url": "https://www.youtube.com/watch?v=FTYeKznXBpo",
        "duration": "5:07",
        "durationMinutes": 5,
        "channelName": "Data with Baraa",
        "index": 20
      },
      {
        "videoId": "jUa2edBhGPA",
        "title": "Junk Dimension Explained (Clean Up Your Fact Table) | #Power BI Course 21",
        "url": "https://www.youtube.com/watch?v=jUa2edBhGPA",
        "duration": "12:23",
        "durationMinutes": 12,
        "channelName": "Data with Baraa",
        "index": 21
      },
      {
        "videoId": "FbMVYHYM-oE",
        "title": "Power BI Role-Playing Dimension (USERELATIONSHIP) | #Power BI Course 22",
        "url": "https://www.youtube.com/watch?v=FbMVYHYM-oE",
        "duration": "15:39",
        "durationMinutes": 16,
        "channelName": "Data with Baraa",
        "index": 22
      },
      {
        "videoId": "FvFvjUqu8Gs",
        "title": "Data Modeling  Grain Explained | #Power BI Course 23",
        "url": "https://www.youtube.com/watch?v=FvFvjUqu8Gs",
        "duration": "7:03",
        "durationMinutes": 7,
        "channelName": "Data with Baraa",
        "index": 23
      },
      {
        "videoId": "fqrLYhkF39A",
        "title": "How to Connect Two Fact Tables (Many-to-Many) | #Power BI Course 24",
        "url": "https://www.youtube.com/watch?v=fqrLYhkF39A",
        "duration": "27:34",
        "durationMinutes": 28,
        "channelName": "Data with Baraa",
        "index": 24
      },
      {
        "videoId": "9_vGzVUBQdY",
        "title": "Power BI Row Level Security (RLS) Made Easy | #Power BI Course 25",
        "url": "https://www.youtube.com/watch?v=9_vGzVUBQdY",
        "duration": "31:48",
        "durationMinutes": 32,
        "channelName": "Data with Baraa",
        "index": 25
      },
      {
        "videoId": "0A2k62YEbfI",
        "title": "Power BI Data Modeling Portfolio Project End-to-End (Nightmare Data Model)",
        "url": "https://www.youtube.com/watch?v=0A2k62YEbfI",
        "duration": "2:28:52",
        "durationMinutes": 149,
        "channelName": "Data with Baraa",
        "index": 26
      },
      {
        "videoId": "iFEabYvCCLc",
        "title": "Introduction to DAX: Visually Explained | Power BI Course 27",
        "url": "https://www.youtube.com/watch?v=iFEabYvCCLc",
        "duration": "46:18",
        "durationMinutes": 46,
        "channelName": "Data with Baraa",
        "index": 27
      },
      {
        "videoId": "NnSyWXLBW2U",
        "title": "Power BI DAX Context: Filter, Row & Context Transition | Power BI Course 28",
        "url": "https://www.youtube.com/watch?v=NnSyWXLBW2U",
        "duration": "32:24",
        "durationMinutes": 32,
        "channelName": "Data with Baraa",
        "index": 28
      },
      {
        "videoId": "8LZEk4wxAOQ",
        "title": "DAX Aggregation Functions Explained | Power BI Course 29",
        "url": "https://www.youtube.com/watch?v=8LZEk4wxAOQ",
        "duration": "20:39",
        "durationMinutes": 21,
        "channelName": "Data with Baraa",
        "index": 29
      },
      {
        "videoId": "IlG6z-e6rP8",
        "title": "DAX Iterator Functions Explained (SUMX, AVERAGEX, MAXX) | Power BI Course 30",
        "url": "https://www.youtube.com/watch?v=IlG6z-e6rP8",
        "duration": "13:07",
        "durationMinutes": 13,
        "channelName": "Data with Baraa",
        "index": 30
      },
      {
        "videoId": "E-SUMyLgsf4",
        "title": "DAX Visual Calculations Explained (Running Total, Month over Month) | Power BI Course 31",
        "url": "https://www.youtube.com/watch?v=E-SUMyLgsf4",
        "duration": "19:06",
        "durationMinutes": 19,
        "channelName": "Data with Baraa",
        "index": 31
      },
      {
        "videoId": "NBkwDSumv8w",
        "title": "DAX Calculated Tables Explained (SUMMARIZE, SUMMARIZECOLUMNS) | Power BI Course 32",
        "url": "https://www.youtube.com/watch?v=NBkwDSumv8w",
        "duration": "14:20",
        "durationMinutes": 14,
        "channelName": "Data with Baraa",
        "index": 32
      },
      {
        "videoId": "Jtdhew-qb14",
        "title": "DAX Filter Functions Explained (ALL, FILTER, KEEPFILTERS) | Power BI Course 33",
        "url": "https://www.youtube.com/watch?v=Jtdhew-qb14",
        "duration": "48:44",
        "durationMinutes": 49,
        "channelName": "Data with Baraa",
        "index": 33
      }
    ]
  },
  "tally_prime": {
    "playlistId": "PLzpW4xX3UIxNAZSbhYbnlQZo_1L6BZ380",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLzpW4xX3UIxNAZSbhYbnlQZo_1L6BZ380",
    "playlistTitle": "TallyPrime | Tally Learning Hub",
    "channelName": "Tally Solutions",
    "totalVideos": 31,
    "videos": [
      {
        "videoId": "wnISyo5r2Bg",
        "title": "How to Download, Install and Activate TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=wnISyo5r2Bg",
        "duration": "2:02",
        "durationMinutes": 2,
        "channelName": "Tally Solutions",
        "index": 1
      },
      {
        "videoId": "Ow6NXj3PzBo",
        "title": "How to Create a Company in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=Ow6NXj3PzBo",
        "duration": "2:35",
        "durationMinutes": 3,
        "channelName": "Tally Solutions",
        "index": 2
      },
      {
        "videoId": "leyl5w8GAmo",
        "title": "How to Create Ledgers in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=leyl5w8GAmo",
        "duration": "8:31",
        "durationMinutes": 9,
        "channelName": "Tally Solutions",
        "index": 3
      },
      {
        "videoId": "1MHWbYNDirc",
        "title": "How to Create Stock Groups & Items in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=1MHWbYNDirc",
        "duration": "5:21",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 4
      },
      {
        "videoId": "-xgd6H2Iqsc",
        "title": "How to Record Purchases and Sales in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=-xgd6H2Iqsc",
        "duration": "5:49",
        "durationMinutes": 6,
        "channelName": "Tally Solutions",
        "index": 5
      },
      {
        "videoId": "ZNQheFhTIfU",
        "title": "How to Record Payments and Receipts in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=ZNQheFhTIfU",
        "duration": "4:04",
        "durationMinutes": 4,
        "channelName": "Tally Solutions",
        "index": 6
      },
      {
        "videoId": "x6kpLBNkRxk",
        "title": "How to Set GST Details in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=x6kpLBNkRxk",
        "duration": "7:14",
        "durationMinutes": 7,
        "channelName": "Tally Solutions",
        "index": 7
      },
      {
        "videoId": "Ge-blA4as3Y",
        "title": "How to Set Kenya VAT Details in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=Ge-blA4as3Y",
        "duration": "4:52",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 8
      },
      {
        "videoId": "G_oZap-Hax4",
        "title": "How to View and Analyse Balance Sheet in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=G_oZap-Hax4",
        "duration": "5:01",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 9
      },
      {
        "videoId": "L8V63QY0rwg",
        "title": "How to View and Analyse Profit and Loss Account in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=L8V63QY0rwg",
        "duration": "4:56",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 10
      },
      {
        "videoId": "27DCHv_mQJw",
        "title": "How to View and Analyse Accounting Reports in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=27DCHv_mQJw",
        "duration": "6:42",
        "durationMinutes": 7,
        "channelName": "Tally Solutions",
        "index": 11
      },
      {
        "videoId": "47X6W26n1U0",
        "title": "How to Manage Day-to-Day Transactions using Day Book in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=47X6W26n1U0",
        "duration": "5:20",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 12
      },
      {
        "videoId": "duYQ3JL4ISs",
        "title": "How to View and Analyse Bills Outstanding Reports in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=duYQ3JL4ISs",
        "duration": "4:34",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 13
      },
      {
        "videoId": "w6ZxZLVeNGQ",
        "title": "How to Create and Manage Multiple Godowns in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=w6ZxZLVeNGQ",
        "duration": "5:33",
        "durationMinutes": 6,
        "channelName": "Tally Solutions",
        "index": 14
      },
      {
        "videoId": "C9WH9y9CDtM",
        "title": "How to Record Inter Godown Stock Transfer in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=C9WH9y9CDtM",
        "duration": "4:32",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 15
      },
      {
        "videoId": "TzjEQS0d4NE",
        "title": "How to Record Manufacturing of Finished Goods in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=TzjEQS0d4NE",
        "duration": "4:41",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 16
      },
      {
        "videoId": "rY9lMknoCWg",
        "title": "How to Create and use BoM for Manufacturing in TallyPrime |  Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=rY9lMknoCWg",
        "duration": "6:30",
        "durationMinutes": 7,
        "channelName": "Tally Solutions",
        "index": 17
      },
      {
        "videoId": "TWf87_b53tc",
        "title": "How to View and Analyse Inventory in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=TWf87_b53tc",
        "duration": "5:45",
        "durationMinutes": 6,
        "channelName": "Tally Solutions",
        "index": 18
      },
      {
        "videoId": "44sa7XhYd0g",
        "title": "How to Manage Sales & Purchase Order Processing in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=44sa7XhYd0g",
        "duration": "7:55",
        "durationMinutes": 8,
        "channelName": "Tally Solutions",
        "index": 19
      },
      {
        "videoId": "GQgO8BM7Qnw",
        "title": "How to Configure and Print Cheques in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=GQgO8BM7Qnw",
        "duration": "5:16",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 20
      },
      {
        "videoId": "2As_fEA0n3c",
        "title": "How to Manage Cheque Books in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=2As_fEA0n3c",
        "duration": "5:08",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 21
      },
      {
        "videoId": "a5GX0iiZGK0",
        "title": "How to Configure and Personalise Invoices in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=a5GX0iiZGK0",
        "duration": "5:11",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 22
      },
      {
        "videoId": "EgFdK20h77I",
        "title": "How to Multitask using TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=EgFdK20h77I",
        "duration": "3:20",
        "durationMinutes": 3,
        "channelName": "Tally Solutions",
        "index": 23
      },
      {
        "videoId": "lrFlqv5Jnk0",
        "title": "How to Manage Receivables and Payables using Billwise Details in TallyPrime  | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=lrFlqv5Jnk0",
        "duration": "6:26",
        "durationMinutes": 6,
        "channelName": "Tally Solutions",
        "index": 24
      },
      {
        "videoId": "6SDKZKxOV6o",
        "title": "How to Manage Cost Centres in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=6SDKZKxOV6o",
        "duration": "5:31",
        "durationMinutes": 6,
        "channelName": "Tally Solutions",
        "index": 25
      },
      {
        "videoId": "JpbEQXYNdWc",
        "title": "How to Use Cost Categories in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=JpbEQXYNdWc",
        "duration": "4:10",
        "durationMinutes": 4,
        "channelName": "Tally Solutions",
        "index": 26
      },
      {
        "videoId": "vqDFrbA67HU",
        "title": "How to Access Business Reports Online using TallyPrime |Tally Learning Hub #BusinessReports",
        "url": "https://www.youtube.com/watch?v=vqDFrbA67HU",
        "duration": "2:33",
        "durationMinutes": 3,
        "channelName": "Tally Solutions",
        "index": 27
      },
      {
        "videoId": "xXoH1leQBS4",
        "title": "How to Configure and Personalise Reports in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=xXoH1leQBS4",
        "duration": "4:40",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 28
      },
      {
        "videoId": "ANYisxNUCsU",
        "title": "How to Maintain Optimum Stock Levels Using Reorder Level in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=ANYisxNUCsU",
        "duration": "3:59",
        "durationMinutes": 4,
        "channelName": "Tally Solutions",
        "index": 29
      },
      {
        "videoId": "vBrj1zbRRrE",
        "title": "How to Manage Batch and Expiry Date in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=vBrj1zbRRrE",
        "duration": "5:48",
        "durationMinutes": 6,
        "channelName": "Tally Solutions",
        "index": 30
      },
      {
        "videoId": "Jyuc5zesjxs",
        "title": "How to Create and Use Multiple Price List in TallyPrime | Tally Learning Hub",
        "url": "https://www.youtube.com/watch?v=Jyuc5zesjxs",
        "duration": "5:12",
        "durationMinutes": 5,
        "channelName": "Tally Solutions",
        "index": 31
      }
    ]
  },
  "sql": {
    "playlistId": "PLNcg_FV9n7qZY_2eAtUzEUulNjTJREhQe",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLNcg_FV9n7qZY_2eAtUzEUulNjTJREhQe",
    "playlistTitle": "SQL Ultimate Course",
    "channelName": "Data with Baraa",
    "totalVideos": 56,
    "videos": [
      {
        "videoId": "SSKVgrwhzus",
        "title": "SQL Full Course for Beginners (30 Hours) – From Zero to Hero",
        "url": "https://www.youtube.com/watch?v=SSKVgrwhzus",
        "duration": "29:48:28",
        "durationMinutes": 1788,
        "channelName": "Data with Baraa",
        "index": 1
      },
      {
        "videoId": "D_0Veya2XAY",
        "title": "How I Would Learn SQL (If I Could Start Over in 2025) | #SQL Course 1",
        "url": "https://www.youtube.com/watch?v=D_0Veya2XAY",
        "duration": "5:55",
        "durationMinutes": 6,
        "channelName": "Data with Baraa",
        "index": 2
      },
      {
        "videoId": "RBXZrPVjPyo",
        "title": "What is SQL (Visually Explained) | #SQL Course 2",
        "url": "https://www.youtube.com/watch?v=RBXZrPVjPyo",
        "duration": "14:58",
        "durationMinutes": 15,
        "channelName": "Data with Baraa",
        "index": 3
      },
      {
        "videoId": "Cr58jAj_YAc",
        "title": "Install SQL Server & SSMS 2026 | Create Your First Database (Beginner Guide) | #SQL Course 3",
        "url": "https://www.youtube.com/watch?v=Cr58jAj_YAc",
        "duration": "20:34",
        "durationMinutes": 21,
        "channelName": "Data with Baraa",
        "index": 4
      },
      {
        "videoId": "TDKoTItCVMU",
        "title": "SQL SELECT Queries (Visually Explained) for Beginners | All Essential Clauses | #SQL Course 4",
        "url": "https://www.youtube.com/watch?v=TDKoTItCVMU",
        "duration": "54:50",
        "durationMinutes": 55,
        "channelName": "Data with Baraa",
        "index": 5
      },
      {
        "videoId": "3Qbq61A_sNs",
        "title": "SQL DDL Commands (Visually Explained) | CREATE, ALTER, DROP | #SQL Course 5",
        "url": "https://www.youtube.com/watch?v=3Qbq61A_sNs",
        "duration": "11:35",
        "durationMinutes": 12,
        "channelName": "Data with Baraa",
        "index": 6
      },
      {
        "videoId": "ku3vMAP0h0s",
        "title": "SQL DML Commands (Visually Explained) | INSERT, UPDATE, DELETE | #SQL Course 6",
        "url": "https://www.youtube.com/watch?v=ku3vMAP0h0s",
        "duration": "25:07",
        "durationMinutes": 25,
        "channelName": "Data with Baraa",
        "index": 7
      },
      {
        "videoId": "cMUJFau5Wvg",
        "title": "SQL WHERE Conditions (Visually Explained) | AND, OR, NOT, LIKE, BETWEEN, IN | #SQL Course 7",
        "url": "https://www.youtube.com/watch?v=cMUJFau5Wvg",
        "duration": "40:38",
        "durationMinutes": 41,
        "channelName": "Data with Baraa",
        "index": 8
      },
      {
        "videoId": "aY7z4HcHm5M",
        "title": "SQL Joins Basics (Visually Explained) | INNER, LEFT, RIGHT, FULL | #SQL Course 8",
        "url": "https://www.youtube.com/watch?v=aY7z4HcHm5M",
        "duration": "40:19",
        "durationMinutes": 40,
        "channelName": "Data with Baraa",
        "index": 9
      },
      {
        "videoId": "Of2Z6hL0ETE",
        "title": "Advanced SQL Joins (Visually Explained) | ANTI, CROSS | #SQL Course 9",
        "url": "https://www.youtube.com/watch?v=Of2Z6hL0ETE",
        "duration": "19:17",
        "durationMinutes": 19,
        "channelName": "Data with Baraa",
        "index": 10
      },
      {
        "videoId": "pPvZQPE-j7A",
        "title": "Joining Multiple Tables in SQL (Visually Explained) | 3+ Table Joins | #SQL Course 10",
        "url": "https://www.youtube.com/watch?v=pPvZQPE-j7A",
        "duration": "14:49",
        "durationMinutes": 15,
        "channelName": "Data with Baraa",
        "index": 11
      },
      {
        "videoId": "LUSPRn2zxSo",
        "title": "SQL SET Operators (Visually Explained) | UNION, UNION ALL, EXCEPT, INTERSECT | #SQL Course 11",
        "url": "https://www.youtube.com/watch?v=LUSPRn2zxSo",
        "duration": "48:38",
        "durationMinutes": 49,
        "channelName": "Data with Baraa",
        "index": 12
      },
      {
        "videoId": "ulby6deC8UM",
        "title": "SQL Functions (Visually Explained) | In 5 Minutes | #SQL Course 12",
        "url": "https://www.youtube.com/watch?v=ulby6deC8UM",
        "duration": "5:24",
        "durationMinutes": 5,
        "channelName": "Data with Baraa",
        "index": 13
      },
      {
        "videoId": "NOTWx5s-s1o",
        "title": "SQL String Functions (Visually Explained) | A Detailed Guide | #SQL Course 13",
        "url": "https://www.youtube.com/watch?v=NOTWx5s-s1o",
        "duration": "26:28",
        "durationMinutes": 26,
        "channelName": "Data with Baraa",
        "index": 14
      },
      {
        "videoId": "CEciO2GJx7U",
        "title": "SQL Number Functions (Visually Explained) | ROUND, ABS | #SQL Course 14",
        "url": "https://www.youtube.com/watch?v=CEciO2GJx7U",
        "duration": "4:22",
        "durationMinutes": 4,
        "channelName": "Data with Baraa",
        "index": 15
      },
      {
        "videoId": "7RCxH9x5StM",
        "title": "SQL Date & Time Functions | DATEPART, DATENAME, DATETRUNC, EOMONTH | #SQL Course 15",
        "url": "https://www.youtube.com/watch?v=7RCxH9x5StM",
        "duration": "43:27",
        "durationMinutes": 43,
        "channelName": "Data with Baraa",
        "index": 16
      },
      {
        "videoId": "U7WMMzxvwT4",
        "title": "SQL Date & Time Functions (Visually Explained) | FORMAT, CONVERT, CAST | #SQL Course 16",
        "url": "https://www.youtube.com/watch?v=U7WMMzxvwT4",
        "duration": "30:47",
        "durationMinutes": 31,
        "channelName": "Data with Baraa",
        "index": 17
      },
      {
        "videoId": "RyvksI0iezo",
        "title": "SQL Date & Time Functions (Visually Explained) | DATEADD, DATEDIFF, ISDATE | #SQL Course 17",
        "url": "https://www.youtube.com/watch?v=RyvksI0iezo",
        "duration": "23:48",
        "durationMinutes": 24,
        "channelName": "Data with Baraa",
        "index": 18
      },
      {
        "videoId": "X_cPXHV2NQ4",
        "title": "SQL NULL Functions | COALESCE, ISNULL, NULLIF, IS (NOT) NULL | #SQL Course 18",
        "url": "https://www.youtube.com/watch?v=X_cPXHV2NQ4",
        "duration": "53:00",
        "durationMinutes": 53,
        "channelName": "Data with Baraa",
        "index": 19
      },
      {
        "videoId": "hwDa6R7G9sA",
        "title": "SQL NULL vs Empty String vs Blank Space (Visually Explained) | #SQL Course 19",
        "url": "https://www.youtube.com/watch?v=hwDa6R7G9sA",
        "duration": "17:05",
        "durationMinutes": 17,
        "channelName": "Data with Baraa",
        "index": 20
      },
      {
        "videoId": "GHPHZ8XJxeg",
        "title": "SQL CASE WHEN Statement (Visually Explained) | #SQL Course 20",
        "url": "https://www.youtube.com/watch?v=GHPHZ8XJxeg",
        "duration": "36:19",
        "durationMinutes": 36,
        "channelName": "Data with Baraa",
        "index": 21
      },
      {
        "videoId": "AsuPVZ_EjEw",
        "title": "SQL Aggregate Functions | COUNT, SUM, AVG, MAX, MIN  | #SQL Course 21",
        "url": "https://www.youtube.com/watch?v=AsuPVZ_EjEw",
        "duration": "6:38",
        "durationMinutes": 7,
        "channelName": "Data with Baraa",
        "index": 22
      },
      {
        "videoId": "o666k19mZwE",
        "title": "SQL Window Functions Basics (Visually Explained) | PARTITION BY, ORDER BY, FRAME | #SQL Course 22",
        "url": "https://www.youtube.com/watch?v=o666k19mZwE",
        "duration": "57:19",
        "durationMinutes": 57,
        "channelName": "Data with Baraa",
        "index": 23
      },
      {
        "videoId": "OdnxoJitdAg",
        "title": "SQL Aggregate Window Functions | COUNT, AVG, SUM, MAX, MIN | #SQL Course 23",
        "url": "https://www.youtube.com/watch?v=OdnxoJitdAg",
        "duration": "1:07:34",
        "durationMinutes": 68,
        "channelName": "Data with Baraa",
        "index": 24
      },
      {
        "videoId": "cXhv4kmIzFw",
        "title": "SQL Ranking Window Functions | ROW_NUMBER, RANK, DENSE_RANK, NTILE | #SQL Course 24",
        "url": "https://www.youtube.com/watch?v=cXhv4kmIzFw",
        "duration": "1:04:32",
        "durationMinutes": 65,
        "channelName": "Data with Baraa",
        "index": 25
      },
      {
        "videoId": "Jag6Eb2i-bQ",
        "title": "SQL Value Window Functions | LEAD, LAG, FIRST_VALUE, LAST_VALUE | #SQL Course 25",
        "url": "https://www.youtube.com/watch?v=Jag6Eb2i-bQ",
        "duration": "45:02",
        "durationMinutes": 45,
        "channelName": "Data with Baraa",
        "index": 26
      },
      {
        "videoId": "pLQnckHOD8I",
        "title": "5 SQL Techniques You Need in Every Project (Visually Explained) | #SQL Course 26",
        "url": "https://www.youtube.com/watch?v=pLQnckHOD8I",
        "duration": "18:52",
        "durationMinutes": 19,
        "channelName": "Data with Baraa",
        "index": 27
      },
      {
        "videoId": "tvBp81WVrCA",
        "title": "SQL Subquery (Visually Explained) | Complete Guide with Correlated Subquery | #SQL Course 27",
        "url": "https://www.youtube.com/watch?v=tvBp81WVrCA",
        "duration": "1:21:28",
        "durationMinutes": 81,
        "channelName": "Data with Baraa",
        "index": 28
      },
      {
        "videoId": "5x1uodxEIaM",
        "title": "SQL CTE (Common Table Expression) Visually Explained | Full Guide WITH Clause | #SQL Course 28",
        "url": "https://www.youtube.com/watch?v=5x1uodxEIaM",
        "duration": "1:17:42",
        "durationMinutes": 78,
        "channelName": "Data with Baraa",
        "index": 29
      },
      {
        "videoId": "n17RCiV5xpA",
        "title": "SQL Views (Visually Explained) | 6 Top Use Cases | #SQL Course 29",
        "url": "https://www.youtube.com/watch?v=n17RCiV5xpA",
        "duration": "1:02:41",
        "durationMinutes": 63,
        "channelName": "Data with Baraa",
        "index": 30
      },
      {
        "videoId": "559lleUXl5Q",
        "title": "SQL CTAS | How to Create SQL Tables From a Query | #SQL Course 30",
        "url": "https://www.youtube.com/watch?v=559lleUXl5Q",
        "duration": "25:59",
        "durationMinutes": 26,
        "channelName": "Data with Baraa",
        "index": 31
      },
      {
        "videoId": "Y4OIi5DeBxg",
        "title": "SQL Temp Tables (Visually Explained) | #SQL Course 31",
        "url": "https://www.youtube.com/watch?v=Y4OIi5DeBxg",
        "duration": "16:19",
        "durationMinutes": 16,
        "channelName": "Data with Baraa",
        "index": 32
      },
      {
        "videoId": "6RU6T8HKgYA",
        "title": "SQL Subquery vs CTE vs Views vs CTAS vs TEMP | #SQL Course 32",
        "url": "https://www.youtube.com/watch?v=6RU6T8HKgYA",
        "duration": "9:43",
        "durationMinutes": 10,
        "channelName": "Data with Baraa",
        "index": 33
      },
      {
        "videoId": "BxAj3bl00-o",
        "title": "SQL Indexes (Visually Explained) | Clustered vs Nonclustered | #SQL Course 35",
        "url": "https://www.youtube.com/watch?v=BxAj3bl00-o",
        "duration": "43:10",
        "durationMinutes": 43,
        "channelName": "Data with Baraa",
        "index": 34
      },
      {
        "videoId": "k9DpO91W76o",
        "title": "SQL Columnstore Index (Visually Explained) | Columnstore vs Rowstore | #SQL Course 36",
        "url": "https://www.youtube.com/watch?v=k9DpO91W76o",
        "duration": "26:23",
        "durationMinutes": 26,
        "channelName": "Data with Baraa",
        "index": 35
      },
      {
        "videoId": "PU2ajABOH-w",
        "title": "SQL Unique & Filtered Indexes (Visually Explained) | #SQL Course 37",
        "url": "https://www.youtube.com/watch?v=PU2ajABOH-w",
        "duration": "12:03",
        "durationMinutes": 12,
        "channelName": "Data with Baraa",
        "index": 36
      },
      {
        "videoId": "1lHNw365ldc",
        "title": "How to Choose the Right Index (Visually Explained) | #SQL Course 38",
        "url": "https://www.youtube.com/watch?v=1lHNw365ldc",
        "duration": "3:54",
        "durationMinutes": 4,
        "channelName": "Data with Baraa",
        "index": 37
      },
      {
        "videoId": "n9EWmfrMpZc",
        "title": "SQL Index Maintenance | 5 Things to Do after Creating Indexes | SQL Statistics | #SQL Course 39",
        "url": "https://www.youtube.com/watch?v=n9EWmfrMpZc",
        "duration": "35:00",
        "durationMinutes": 35,
        "channelName": "Data with Baraa",
        "index": 38
      },
      {
        "videoId": "O7AzUDogXsw",
        "title": "SQL Execution Plans (Visually Explained) | SQL Hints | #SQL Course 40",
        "url": "https://www.youtube.com/watch?v=O7AzUDogXsw",
        "duration": "32:16",
        "durationMinutes": 32,
        "channelName": "Data with Baraa",
        "index": 39
      },
      {
        "videoId": "0UxHG8zJ3F4",
        "title": "My Indexing Strategy for Every SQL Project | Indexing Best Practices | #SQL Course 41",
        "url": "https://www.youtube.com/watch?v=0UxHG8zJ3F4",
        "duration": "19:01",
        "durationMinutes": 19,
        "channelName": "Data with Baraa",
        "index": 40
      },
      {
        "videoId": "tQQ3XwrKbfM",
        "title": "SQL Table Partitioning (Visually Explained) | Optimize Big Table Performance | #SQL Course 42",
        "url": "https://www.youtube.com/watch?v=tQQ3XwrKbfM",
        "duration": "33:22",
        "durationMinutes": 33,
        "channelName": "Data with Baraa",
        "index": 41
      },
      {
        "videoId": "Iyr7KQUCb0M",
        "title": "30 SQL Tips and Tricks From 18 Years of Experience | #SQL Course 43",
        "url": "https://www.youtube.com/watch?v=Iyr7KQUCb0M",
        "duration": "45:54",
        "durationMinutes": 46,
        "channelName": "Data with Baraa",
        "index": 42
      },
      {
        "videoId": "DX8I5SmB6jo",
        "title": "SQL Stored Procedure (Visually Explained) | Comprehensive Guide | #SQL Course 33",
        "url": "https://www.youtube.com/watch?v=DX8I5SmB6jo",
        "duration": "46:53",
        "durationMinutes": 47,
        "channelName": "Data with Baraa",
        "index": 43
      },
      {
        "videoId": "V81Smc6xrBY",
        "title": "SQL Triggers (Visually Explained) | Audit Logs Use Case | #SQL Course 34",
        "url": "https://www.youtube.com/watch?v=V81Smc6xrBY",
        "duration": "11:13",
        "durationMinutes": 11,
        "channelName": "Data with Baraa",
        "index": 44
      },
      {
        "videoId": "XGKyX_hH3Pc",
        "title": "How I Use ChatGPT & GitHub Copilot in My Projects | #SQL Course 44",
        "url": "https://www.youtube.com/watch?v=XGKyX_hH3Pc",
        "duration": "57:24",
        "durationMinutes": 57,
        "channelName": "Data with Baraa",
        "index": 45
      },
      {
        "videoId": "YX9d7Q7MN9M",
        "title": "Intro To SQL Project | Data Engineer Portfolio Project | #SQL Project 1",
        "url": "https://www.youtube.com/watch?v=YX9d7Q7MN9M",
        "duration": "1:47",
        "durationMinutes": 2,
        "channelName": "Data with Baraa",
        "index": 46
      },
      {
        "videoId": "N9bzvre_jss",
        "title": "Data Warehouse Basics Visually Explained | Data Engineer Portfolio Project | #SQL Project 2",
        "url": "https://www.youtube.com/watch?v=N9bzvre_jss",
        "duration": "6:55",
        "durationMinutes": 7,
        "channelName": "Data with Baraa",
        "index": 47
      },
      {
        "videoId": "Jep7nVN4dB0",
        "title": "ETL Process Visually Explained | Data Engineer Portfolio Project | #SQL Project 3",
        "url": "https://www.youtube.com/watch?v=Jep7nVN4dB0",
        "duration": "11:12",
        "durationMinutes": 11,
        "channelName": "Data with Baraa",
        "index": 48
      },
      {
        "videoId": "CfM3aVtK7JM",
        "title": "Notion Project Plan & Set Up Your Environment | Data Engineer Portfolio Project | #SQL Project 4",
        "url": "https://www.youtube.com/watch?v=CfM3aVtK7JM",
        "duration": "10:04",
        "durationMinutes": 10,
        "channelName": "Data with Baraa",
        "index": 49
      },
      {
        "videoId": "shUMovyA1cs",
        "title": "Design Data Architecture for Your Data Warehouse | Data Engineer Portfolio Project | #SQL Project 5",
        "url": "https://www.youtube.com/watch?v=shUMovyA1cs",
        "duration": "25:30",
        "durationMinutes": 26,
        "channelName": "Data with Baraa",
        "index": 50
      },
      {
        "videoId": "5266en9bae0",
        "title": "Project Setup: Git, Naming & Database Creation | Data Engineer Portfolio Project | #SQL Project 6",
        "url": "https://www.youtube.com/watch?v=5266en9bae0",
        "duration": "17:18",
        "durationMinutes": 17,
        "channelName": "Data with Baraa",
        "index": 51
      },
      {
        "videoId": "V0zc5Y_THZc",
        "title": "Build The Bronze Layer: Data Ingestion  | Data Engineer Portfolio Project | #SQL Project 7",
        "url": "https://www.youtube.com/watch?v=V0zc5Y_THZc",
        "duration": "37:41",
        "durationMinutes": 38,
        "channelName": "Data with Baraa",
        "index": 52
      },
      {
        "videoId": "04BdYu_3WRY",
        "title": "Build The Silver Layer: Cleanse & Transform Data | Data Engineer Portfolio Project | #SQL Project 8",
        "url": "https://www.youtube.com/watch?v=04BdYu_3WRY",
        "duration": "1:38:02",
        "durationMinutes": 98,
        "channelName": "Data with Baraa",
        "index": 53
      },
      {
        "videoId": "9bxTdAwuStI",
        "title": "Building The Gold Layer: Star Schema Modeling | Data Engineer Portfolio Project | #SQL Project 9",
        "url": "https://www.youtube.com/watch?v=9bxTdAwuStI",
        "duration": "54:49",
        "durationMinutes": 55,
        "channelName": "Data with Baraa",
        "index": 54
      },
      {
        "videoId": "6cJ5Ji8zSDg",
        "title": "SQL Exploratory Data Analysis (EDA) Project | Full Hands-On Portfolio Project",
        "url": "https://www.youtube.com/watch?v=6cJ5Ji8zSDg",
        "duration": "51:14",
        "durationMinutes": 51,
        "channelName": "Data with Baraa",
        "index": 55
      },
      {
        "videoId": "2jGhQpbzHes",
        "title": "SQL Data Analyst Portfolio Project | Like I Do in My Real Projects",
        "url": "https://www.youtube.com/watch?v=2jGhQpbzHes",
        "duration": "1:23:36",
        "durationMinutes": 84,
        "channelName": "Data with Baraa",
        "index": 56
      }
    ]
  },
  "python_basics": {
    "playlistId": "PLGjplNEQ1it8-0CmoljS5yeV-GlKSUEt0",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLGjplNEQ1it8-0CmoljS5yeV-GlKSUEt0",
    "playlistTitle": "Python Language Full Course (2026)",
    "channelName": "Shradha Khapra",
    "totalVideos": 9,
    "videos": [
      {
        "videoId": "t2_Q2BRzeEE",
        "title": "Python Full Course❤️ | Variables & Data Types | Lecture 1",
        "url": "https://www.youtube.com/watch?v=t2_Q2BRzeEE",
        "duration": "1:22:19",
        "durationMinutes": 82,
        "channelName": "Shradha Khapra",
        "index": 1
      },
      {
        "videoId": "lIId8IDP6TU",
        "title": "Lecture 2 : Strings & Conditional Statements | Python Full Course",
        "url": "https://www.youtube.com/watch?v=lIId8IDP6TU",
        "duration": "55:41",
        "durationMinutes": 56,
        "channelName": "Shradha Khapra",
        "index": 2
      },
      {
        "videoId": "qVyvmzFxF_o",
        "title": "Lecture 3 : List & Tuple in Python | Python Full Course",
        "url": "https://www.youtube.com/watch?v=qVyvmzFxF_o",
        "duration": "41:46",
        "durationMinutes": 42,
        "channelName": "Shradha Khapra",
        "index": 3
      },
      {
        "videoId": "078tYSD7K8E",
        "title": "Lecture 4 : Dictionary & Set in Python | Python Full Course",
        "url": "https://www.youtube.com/watch?v=078tYSD7K8E",
        "duration": "54:32",
        "durationMinutes": 55,
        "channelName": "Shradha Khapra",
        "index": 4
      },
      {
        "videoId": "S73thl0AyFU",
        "title": "Lecture 5 : Loops in Python | While & For Loops | Python Full Course",
        "url": "https://www.youtube.com/watch?v=S73thl0AyFU",
        "duration": "1:03:51",
        "durationMinutes": 64,
        "channelName": "Shradha Khapra",
        "index": 5
      },
      {
        "videoId": "OvTH-7ESoRA",
        "title": "Lecture 6 : Functions & Recursion in Python | Python Full Course",
        "url": "https://www.youtube.com/watch?v=OvTH-7ESoRA",
        "duration": "1:01:48",
        "durationMinutes": 62,
        "channelName": "Shradha Khapra",
        "index": 6
      },
      {
        "videoId": "jU0cndZziO0",
        "title": "Lecture 7 : File Input/Output in Python",
        "url": "https://www.youtube.com/watch?v=jU0cndZziO0",
        "duration": "50:48",
        "durationMinutes": 51,
        "channelName": "Shradha Khapra",
        "index": 7
      },
      {
        "videoId": "HeW-D6KpDwY",
        "title": "Lecture 8 : OOPS in Python | Object Oriented Programming | Classes & Objects | Python Full Course",
        "url": "https://www.youtube.com/watch?v=HeW-D6KpDwY",
        "duration": "56:40",
        "durationMinutes": 57,
        "channelName": "Shradha Khapra",
        "index": 8
      },
      {
        "videoId": "bAwmZVJeO5s",
        "title": "Lecture 9 : OOPS Part 2 | Object Oriented Programming | Python Full Course",
        "url": "https://www.youtube.com/watch?v=bAwmZVJeO5s",
        "duration": "1:09:06",
        "durationMinutes": 69,
        "channelName": "Shradha Khapra",
        "index": 9
      }
    ]
  },
  "financial_analytics": {
    "playlistId": "PLPe-_ytPHqyh3E5EdDAxOwHQkB0eDOpZb",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLPe-_ytPHqyh3E5EdDAxOwHQkB0eDOpZb",
    "playlistTitle": "Quantitative Finance: Python & Excel",
    "channelName": "Ryan O'Connell, CFA, FRM",
    "totalVideos": 39,
    "videos": [
      {
        "videoId": "uOqPElBsBmM",
        "title": "Intro to Python for Finance: A Beginner's Guide",
        "url": "https://www.youtube.com/watch?v=uOqPElBsBmM",
        "duration": "24:35",
        "durationMinutes": 25,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 1
      },
      {
        "videoId": "ZgIgoTlSQU4",
        "title": "Free Stock Prices in Python & Excel Export  |  yFinance",
        "url": "https://www.youtube.com/watch?v=ZgIgoTlSQU4",
        "duration": "7:27",
        "durationMinutes": 7,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 2
      },
      {
        "videoId": "D2M0nufkW-g",
        "title": "How to Estimate the Beta of a Stock in Excel",
        "url": "https://www.youtube.com/watch?v=D2M0nufkW-g",
        "duration": "2:43",
        "durationMinutes": 3,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 3
      },
      {
        "videoId": "vTzjk6kLw2I",
        "title": "Calculate Sharpe Ratio In Excel",
        "url": "https://www.youtube.com/watch?v=vTzjk6kLw2I",
        "duration": "4:09",
        "durationMinutes": 4,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 4
      },
      {
        "videoId": "Tix_SiQX2zM",
        "title": "Investment Performance Evaluation in Excel: Sharpe Ratio, Treynor Ratio & Jensen's Alpha",
        "url": "https://www.youtube.com/watch?v=Tix_SiQX2zM",
        "duration": "8:52",
        "durationMinutes": 9,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 5
      },
      {
        "videoId": "dJipa0K64HI",
        "title": "Graph The Efficient Frontier And Capital Allocation Line In Excel",
        "url": "https://www.youtube.com/watch?v=dJipa0K64HI",
        "duration": "8:47",
        "durationMinutes": 9,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 6
      },
      {
        "videoId": "TFxk_CyK6g8",
        "title": "Mastering Multi-Asset Portfolio Analysis: Standard Deviation & Returns in Excel",
        "url": "https://www.youtube.com/watch?v=TFxk_CyK6g8",
        "duration": "14:34",
        "durationMinutes": 15,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 7
      },
      {
        "videoId": "4zKipaNAnOM",
        "title": "Calculating the Optimal Portfolio in Excel  |  Portfolio Optimization",
        "url": "https://www.youtube.com/watch?v=4zKipaNAnOM",
        "duration": "8:46",
        "durationMinutes": 9,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 8
      },
      {
        "videoId": "XQS17YrZvEs",
        "title": "Portfolio Optimization in Excel: Step by Step Tutorial",
        "url": "https://www.youtube.com/watch?v=XQS17YrZvEs",
        "duration": "15:07",
        "durationMinutes": 15,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 9
      },
      {
        "videoId": "t41fHdZjjxc",
        "title": "Backtesting a Trading Strategy in Python With AI Generated Code",
        "url": "https://www.youtube.com/watch?v=t41fHdZjjxc",
        "duration": "32:57",
        "durationMinutes": 33,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 10
      },
      {
        "videoId": "9GA2WlYFeBU",
        "title": "Portfolio Optimization in Python: Boost Your Financial Performance",
        "url": "https://www.youtube.com/watch?v=9GA2WlYFeBU",
        "duration": "23:07",
        "durationMinutes": 23,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 11
      },
      {
        "videoId": "OFr4JPK12DE",
        "title": "Stock Portfolio Monte Carlo Simulation In Excel",
        "url": "https://www.youtube.com/watch?v=OFr4JPK12DE",
        "duration": "8:09",
        "durationMinutes": 8,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 12
      },
      {
        "videoId": "daX42dUtrJ0",
        "title": "Value at Risk (VaR): Parametric Method Explained",
        "url": "https://www.youtube.com/watch?v=daX42dUtrJ0",
        "duration": "3:57",
        "durationMinutes": 4,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 13
      },
      {
        "videoId": "y4AOyA28d0M",
        "title": "Parametric Method: Value at Risk (VaR) In Excel",
        "url": "https://www.youtube.com/watch?v=y4AOyA28d0M",
        "duration": "7:23",
        "durationMinutes": 7,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 14
      },
      {
        "videoId": "Io38UOTNaVo",
        "title": "Value at Risk (VaR): Monte Carlo Method Explained",
        "url": "https://www.youtube.com/watch?v=Io38UOTNaVo",
        "duration": "2:53",
        "durationMinutes": 3,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 15
      },
      {
        "videoId": "q6qSwwpL26I",
        "title": "Monte Carlo Method: Value at Risk (VaR) In Excel",
        "url": "https://www.youtube.com/watch?v=q6qSwwpL26I",
        "duration": "10:13",
        "durationMinutes": 10,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 16
      },
      {
        "videoId": "akSDGvNlpF8",
        "title": "Value at Risk (VaR): Historical Method Explained",
        "url": "https://www.youtube.com/watch?v=akSDGvNlpF8",
        "duration": "2:23",
        "durationMinutes": 2,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 17
      },
      {
        "videoId": "N-UcH4f-X9w",
        "title": "Historical Method: Value at Risk (VaR) In Excel",
        "url": "https://www.youtube.com/watch?v=N-UcH4f-X9w",
        "duration": "5:01",
        "durationMinutes": 5,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 18
      },
      {
        "videoId": "X8aNFXJEENs",
        "title": "Value at Risk (VaR) In Python: Monte Carlo Method",
        "url": "https://www.youtube.com/watch?v=X8aNFXJEENs",
        "duration": "18:57",
        "durationMinutes": 19,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 19
      },
      {
        "videoId": "jZJsPi4j7wQ",
        "title": "Value at Risk (VaR) In Python: Historical Method",
        "url": "https://www.youtube.com/watch?v=jZJsPi4j7wQ",
        "duration": "12:31",
        "durationMinutes": 13,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 20
      },
      {
        "videoId": "n8N1KK_1T50",
        "title": "Value at Risk (VaR) In Python: Parametric Method",
        "url": "https://www.youtube.com/watch?v=n8N1KK_1T50",
        "duration": "14:41",
        "durationMinutes": 15,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 21
      },
      {
        "videoId": "DrlKjSG1V6s",
        "title": "Interest Rate Swaps Explained  |  Example Calculation",
        "url": "https://www.youtube.com/watch?v=DrlKjSG1V6s",
        "duration": "6:25",
        "durationMinutes": 6,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 22
      },
      {
        "videoId": "HdIb9jVwonI",
        "title": "Put-Call Parity in Options Trading Explained Using Excel",
        "url": "https://www.youtube.com/watch?v=HdIb9jVwonI",
        "duration": "9:23",
        "durationMinutes": 9,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 23
      },
      {
        "videoId": "J6OySvT-PDE",
        "title": "Black Scholes Option Pricing Model Explained In Excel",
        "url": "https://www.youtube.com/watch?v=J6OySvT-PDE",
        "duration": "9:23",
        "durationMinutes": 9,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 24
      },
      {
        "videoId": "Svmu_O6MH-4",
        "title": "Black-Scholes in Python: Option Pricing Made Easy",
        "url": "https://www.youtube.com/watch?v=Svmu_O6MH-4",
        "duration": "12:22",
        "durationMinutes": 12,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 25
      },
      {
        "videoId": "AukJ1gDeErw",
        "title": "What is the Binomial Option Pricing Model?",
        "url": "https://www.youtube.com/watch?v=AukJ1gDeErw",
        "duration": "15:39",
        "durationMinutes": 16,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 26
      },
      {
        "videoId": "2tXjJR1W0YU",
        "title": "Calculating Macauley, Modified, and Effective Bond Durations in Excel",
        "url": "https://www.youtube.com/watch?v=2tXjJR1W0YU",
        "duration": "9:08",
        "durationMinutes": 9,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 27
      },
      {
        "videoId": "MzJihqG2DEA",
        "title": "Calculate Bond Convexity and Duration in Excel | Interest Rate Risk",
        "url": "https://www.youtube.com/watch?v=MzJihqG2DEA",
        "duration": "11:03",
        "durationMinutes": 11,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 28
      },
      {
        "videoId": "ftXX4nZJ4pk",
        "title": "Log Returns in Finance: Continuous Compounding and Euler's Number (e) Explained",
        "url": "https://www.youtube.com/watch?v=ftXX4nZJ4pk",
        "duration": "14:04",
        "durationMinutes": 14,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 29
      },
      {
        "videoId": "eOvxBHfFn5o",
        "title": "Futures Pricing and Valuation Simplified",
        "url": "https://www.youtube.com/watch?v=eOvxBHfFn5o",
        "duration": "8:18",
        "durationMinutes": 8,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 30
      },
      {
        "videoId": "dfLuHJ6yf6I",
        "title": "Cross Hedging Explained: Find Optimal # of Futures Contracts",
        "url": "https://www.youtube.com/watch?v=dfLuHJ6yf6I",
        "duration": "7:32",
        "durationMinutes": 8,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 31
      },
      {
        "videoId": "z-8AkMWxoUE",
        "title": "SOFR Futures Explained: 3-Month & 1-Month Pricing in Excel",
        "url": "https://www.youtube.com/watch?v=z-8AkMWxoUE",
        "duration": "10:12",
        "durationMinutes": 10,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 32
      },
      {
        "videoId": "sF76BT0M5dk",
        "title": "Protective Puts Explained | Option Strategy Basics",
        "url": "https://www.youtube.com/watch?v=sF76BT0M5dk",
        "duration": "6:19",
        "durationMinutes": 6,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 33
      },
      {
        "videoId": "eW3qZitMN9c",
        "title": "The Greeks Explained: Options Analysis in Excel",
        "url": "https://www.youtube.com/watch?v=eW3qZitMN9c",
        "duration": "25:57",
        "durationMinutes": 26,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 34
      },
      {
        "videoId": "0qOoJsG5PKQ",
        "title": "Master Counterparty Credit Risk in Excel: EPE, ENE, PFE & EE Explained",
        "url": "https://www.youtube.com/watch?v=0qOoJsG5PKQ",
        "duration": "11:34",
        "durationMinutes": 12,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 35
      },
      {
        "videoId": "pWgPFOKTNzE",
        "title": "Portfolio Optimization With AI-Powered Spreadsheet: Maximizing Risk-Adjusted Returns",
        "url": "https://www.youtube.com/watch?v=pWgPFOKTNzE",
        "duration": "27:45",
        "durationMinutes": 28,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 36
      },
      {
        "videoId": "J3VEniAKg5A",
        "title": "Build a Python Trading Bot for Algorithmic Trading Using AI | Full Tutorial",
        "url": "https://www.youtube.com/watch?v=J3VEniAKg5A",
        "duration": "38:15",
        "durationMinutes": 38,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 37
      },
      {
        "videoId": "9h-RPbZYsl4",
        "title": "I Used $300 of Cloud Credits to Train an AI Stock Trading Bot",
        "url": "https://www.youtube.com/watch?v=9h-RPbZYsl4",
        "duration": "49:53",
        "durationMinutes": 50,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 38
      },
      {
        "videoId": "1ZIEQcDjsTc",
        "title": "Hypothesis Testing Explained: T-Tests, P-Values & Z-Scores",
        "url": "https://www.youtube.com/watch?v=1ZIEQcDjsTc",
        "duration": "11:52",
        "durationMinutes": 12,
        "channelName": "Ryan O'Connell, CFA, FRM",
        "index": 39
      }
    ]
  },
  "ml_fundamentals": {
    "playlistId": "PLTDARY42LDV7WGmlzZtY-w9pemyPrKNUZ",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLTDARY42LDV7WGmlzZtY-w9pemyPrKNUZ",
    "playlistTitle": "Machine Learning Playlist",
    "channelName": "Krish Naik Hindi",
    "totalVideos": 38,
    "videos": [
      {
        "videoId": "7uwa9aPbBRU",
        "title": "Introduction To Machine Learning Algorithms In Hindi",
        "url": "https://www.youtube.com/watch?v=7uwa9aPbBRU",
        "duration": "19:00",
        "durationMinutes": 19,
        "channelName": "Krish Naik Hindi",
        "index": 1
      },
      {
        "videoId": "jerPVDaHbEA",
        "title": "Simple Linear Regression Algorithm Indepth Maths Intuition With Notes In Hindi",
        "url": "https://www.youtube.com/watch?v=jerPVDaHbEA",
        "duration": "52:20",
        "durationMinutes": 52,
        "channelName": "Krish Naik Hindi",
        "index": 2
      },
      {
        "videoId": "bRl2IXIjuqE",
        "title": "Linear Regression Practical Implementation In Hindi",
        "url": "https://www.youtube.com/watch?v=bRl2IXIjuqE",
        "duration": "23:30",
        "durationMinutes": 24,
        "channelName": "Krish Naik Hindi",
        "index": 3
      },
      {
        "videoId": "KUrm-F8mXJQ",
        "title": "Mean Sqaured Error, Mean Absolute Error And RMSE In Hindi- Linear Regression | Krish Naik Hindi",
        "url": "https://www.youtube.com/watch?v=KUrm-F8mXJQ",
        "duration": "11:40",
        "durationMinutes": 12,
        "channelName": "Krish Naik Hindi",
        "index": 4
      },
      {
        "videoId": "KapPZCurdsQ",
        "title": "Ridge And Lasso Regression Indepth Maths Intuition In hindi",
        "url": "https://www.youtube.com/watch?v=KapPZCurdsQ",
        "duration": "17:47",
        "durationMinutes": 18,
        "channelName": "Krish Naik Hindi",
        "index": 5
      },
      {
        "videoId": "J_ESMRGpl74",
        "title": "Ridge And Lasso Practical Implementation In Hindi",
        "url": "https://www.youtube.com/watch?v=J_ESMRGpl74",
        "duration": "15:07",
        "durationMinutes": 15,
        "channelName": "Krish Naik Hindi",
        "index": 6
      },
      {
        "videoId": "PbK8Hm13Baw",
        "title": "ElasticNet Regression Machine Learning Algorithm Explained In Hindi",
        "url": "https://www.youtube.com/watch?v=PbK8Hm13Baw",
        "duration": "18:35",
        "durationMinutes": 19,
        "channelName": "Krish Naik Hindi",
        "index": 7
      },
      {
        "videoId": "_nvQKN8L1ZE",
        "title": "Logistic Regression Indepth Maths Intuition In Hindi",
        "url": "https://www.youtube.com/watch?v=_nvQKN8L1ZE",
        "duration": "29:32",
        "durationMinutes": 30,
        "channelName": "Krish Naik Hindi",
        "index": 8
      },
      {
        "videoId": "n40hS9tQmcY",
        "title": "Logistic Regression Practical Implementation In Python|Krish Naik|Hindi",
        "url": "https://www.youtube.com/watch?v=n40hS9tQmcY",
        "duration": "19:47",
        "durationMinutes": 20,
        "channelName": "Krish Naik Hindi",
        "index": 9
      },
      {
        "videoId": "7zpEuCTcdKk",
        "title": "Hindi-Naive Baye's Machine Learning Algorithm Indepth Inution- Part 1",
        "url": "https://www.youtube.com/watch?v=7zpEuCTcdKk",
        "duration": "14:25",
        "durationMinutes": 14,
        "channelName": "Krish Naik Hindi",
        "index": 10
      },
      {
        "videoId": "VIj6xS937E4",
        "title": "Hindi-Naive Baye's Machine Learning Algorithm Indepth Inution- Part 2",
        "url": "https://www.youtube.com/watch?v=VIj6xS937E4",
        "duration": "24:36",
        "durationMinutes": 25,
        "channelName": "Krish Naik Hindi",
        "index": 11
      },
      {
        "videoId": "gU6KTNbk0hk",
        "title": "Hindi-K Nearest Neighbour Indepth Intuition- Classification And Regression",
        "url": "https://www.youtube.com/watch?v=gU6KTNbk0hk",
        "duration": "16:42",
        "durationMinutes": 17,
        "channelName": "Krish Naik Hindi",
        "index": 12
      },
      {
        "videoId": "m5E6QxKFYlM",
        "title": "Hindi- Overfitting, Underfitting,Bias And Variance Explained In Hindi| Machine Learning",
        "url": "https://www.youtube.com/watch?v=m5E6QxKFYlM",
        "duration": "12:18",
        "durationMinutes": 12,
        "channelName": "Krish Naik Hindi",
        "index": 13
      },
      {
        "videoId": "5vqk6HnITko",
        "title": "Performance Metrics, Accuracy,Precision,Recall And F-Beta Score Explained In Hindi|Machine Learning",
        "url": "https://www.youtube.com/watch?v=5vqk6HnITko",
        "duration": "23:35",
        "durationMinutes": 24,
        "channelName": "Krish Naik Hindi",
        "index": 14
      },
      {
        "videoId": "9iD8DMF6odw",
        "title": "Support Vector Machine Classifier Indepth Intution In Hindi| Krish Naik",
        "url": "https://www.youtube.com/watch?v=9iD8DMF6odw",
        "duration": "25:24",
        "durationMinutes": 25,
        "channelName": "Krish Naik Hindi",
        "index": 15
      },
      {
        "videoId": "SBDO31GjNjg",
        "title": "Support Vector Regression Indepth Maths Intuition In Hindi",
        "url": "https://www.youtube.com/watch?v=SBDO31GjNjg",
        "duration": "11:02",
        "durationMinutes": 11,
        "channelName": "Krish Naik Hindi",
        "index": 16
      },
      {
        "videoId": "sRdquT--KO8",
        "title": "How SVM Kernels Work? |Krish Naik Hindi",
        "url": "https://www.youtube.com/watch?v=sRdquT--KO8",
        "duration": "10:24",
        "durationMinutes": 10,
        "channelName": "Krish Naik Hindi",
        "index": 17
      },
      {
        "videoId": "ynTCUngbFHA",
        "title": "Part 1-Decision Tree Classifier Indepth Intuition In Hindi| Krish Naik",
        "url": "https://www.youtube.com/watch?v=ynTCUngbFHA",
        "duration": "34:17",
        "durationMinutes": 34,
        "channelName": "Krish Naik Hindi",
        "index": 18
      },
      {
        "videoId": "gcF4wppbDuA",
        "title": "Part 2-Post Prunning And Pre Prunning In Decision Tree Classifier In Hindi| Krish Naik",
        "url": "https://www.youtube.com/watch?v=gcF4wppbDuA",
        "duration": "9:47",
        "durationMinutes": 10,
        "channelName": "Krish Naik Hindi",
        "index": 19
      },
      {
        "videoId": "OMFQvcBx-Fc",
        "title": "Part 3- Decision Tree And Post Prunning Practical Implementation In Hindi | Krish Naik",
        "url": "https://www.youtube.com/watch?v=OMFQvcBx-Fc",
        "duration": "15:46",
        "durationMinutes": 16,
        "channelName": "Krish Naik Hindi",
        "index": 20
      },
      {
        "videoId": "mXcPVtbB9pU",
        "title": "Part 4-Hindi- Decision Tree And Pre Prunning Practical Implementation|Krish Naik",
        "url": "https://www.youtube.com/watch?v=mXcPVtbB9pU",
        "duration": "14:28",
        "durationMinutes": 14,
        "channelName": "Krish Naik Hindi",
        "index": 21
      },
      {
        "videoId": "uHq0I_MDVZU",
        "title": "Part 5-Hindi- Decision Tree Regression Indepth Intuition With Variance Reduction|Krish Naik",
        "url": "https://www.youtube.com/watch?v=uHq0I_MDVZU",
        "duration": "23:40",
        "durationMinutes": 24,
        "channelName": "Krish Naik Hindi",
        "index": 22
      },
      {
        "videoId": "XCYlRBf18YI",
        "title": "Training Data Vs Test Data Vs Validation Data| Krish Naik",
        "url": "https://www.youtube.com/watch?v=XCYlRBf18YI",
        "duration": "14:41",
        "durationMinutes": 15,
        "channelName": "Krish Naik Hindi",
        "index": 23
      },
      {
        "videoId": "ATnZmBxIvmQ",
        "title": "Hindi-Cross Validation Using Python In Machine Learning|Krish Naik",
        "url": "https://www.youtube.com/watch?v=ATnZmBxIvmQ",
        "duration": "12:49",
        "durationMinutes": 13,
        "channelName": "Krish Naik Hindi",
        "index": 24
      },
      {
        "videoId": "bq4LytNAjjM",
        "title": "Hindi-Types Of Cross Validation In Machine Learning|Krish Naik",
        "url": "https://www.youtube.com/watch?v=bq4LytNAjjM",
        "duration": "18:55",
        "durationMinutes": 19,
        "channelName": "Krish Naik Hindi",
        "index": 25
      },
      {
        "videoId": "5TOSlFQnnPU",
        "title": "Hindi- Ensemble Techniques-Bagging Vs Boosting|Krish Naik",
        "url": "https://www.youtube.com/watch?v=5TOSlFQnnPU",
        "duration": "11:55",
        "durationMinutes": 12,
        "channelName": "Krish Naik Hindi",
        "index": 26
      },
      {
        "videoId": "WjLjjx8wSz0",
        "title": "Random Forest Regression And Classification Indepth Intuition In Hindi",
        "url": "https://www.youtube.com/watch?v=WjLjjx8wSz0",
        "duration": "16:15",
        "durationMinutes": 16,
        "channelName": "Krish Naik Hindi",
        "index": 27
      },
      {
        "videoId": "TDtP4K_2CWg",
        "title": "Out Of Bag(OOB) Evaluation And Error In Random Forest Indepth Intuition In Hindi",
        "url": "https://www.youtube.com/watch?v=TDtP4K_2CWg",
        "duration": "6:51",
        "durationMinutes": 7,
        "channelName": "Krish Naik Hindi",
        "index": 28
      },
      {
        "videoId": "ba_8kfpWrHU",
        "title": "Automated EDA Using Pandas Profiling- @Krish Naik Hindi",
        "url": "https://www.youtube.com/watch?v=ba_8kfpWrHU",
        "duration": "6:58",
        "durationMinutes": 7,
        "channelName": "Krish Naik Hindi",
        "index": 29
      },
      {
        "videoId": "OjHXJKTK14s",
        "title": "Automated EDA Using Autoviz Library With 3 Lines Of Code|Krish Naik Hindi",
        "url": "https://www.youtube.com/watch?v=OjHXJKTK14s",
        "duration": "9:03",
        "durationMinutes": 9,
        "channelName": "Krish Naik Hindi",
        "index": 30
      },
      {
        "videoId": "qxmUe9LOhdQ",
        "title": "In-depth EDA Using SweetViz Library In 2 Lines Of Code- Krish Naik Hindi",
        "url": "https://www.youtube.com/watch?v=qxmUe9LOhdQ",
        "duration": "6:54",
        "durationMinutes": 7,
        "channelName": "Krish Naik Hindi",
        "index": 31
      },
      {
        "videoId": "LAgR52f7Fz8",
        "title": "Complete Automated EDA Using Dtale Library Ussing 3 Lines Of Code|Krish Naik Hindi",
        "url": "https://www.youtube.com/watch?v=LAgR52f7Fz8",
        "duration": "10:28",
        "durationMinutes": 10,
        "channelName": "Krish Naik Hindi",
        "index": 32
      },
      {
        "videoId": "sk2HUh7gpZs",
        "title": "R sqaured And Adjusted R squared Machine Learning In Hindi|Krish Naik Hindi",
        "url": "https://www.youtube.com/watch?v=sk2HUh7gpZs",
        "duration": "12:20",
        "durationMinutes": 12,
        "channelName": "Krish Naik Hindi",
        "index": 33
      },
      {
        "videoId": "-7mILjsok34",
        "title": "What Is Boosting Technique In Machine Learning- Krish Naik Hindi",
        "url": "https://www.youtube.com/watch?v=-7mILjsok34",
        "duration": "12:56",
        "durationMinutes": 13,
        "channelName": "Krish Naik Hindi",
        "index": 34
      },
      {
        "videoId": "UgxHn8W4usI",
        "title": "Adaboost ML Algorithm Indepth Intuition- Krish Naik Hindi",
        "url": "https://www.youtube.com/watch?v=UgxHn8W4usI",
        "duration": "35:06",
        "durationMinutes": 35,
        "channelName": "Krish Naik Hindi",
        "index": 35
      },
      {
        "videoId": "eEtEPdw2dck",
        "title": "Gradient Boosting Algorithms Indepth Intuition- Krish Naik Hindi",
        "url": "https://www.youtube.com/watch?v=eEtEPdw2dck",
        "duration": "18:07",
        "durationMinutes": 18,
        "channelName": "Krish Naik Hindi",
        "index": 36
      },
      {
        "videoId": "Aa4MACKaDC0",
        "title": "Complete Unsupervised Machine Learning Tutorials In Hindi- K Means,DBSCAN, Hierarchical Clustering",
        "url": "https://www.youtube.com/watch?v=Aa4MACKaDC0",
        "duration": "1:33:49",
        "durationMinutes": 94,
        "channelName": "Krish Naik Hindi",
        "index": 37
      },
      {
        "videoId": "93DwLV0TkNs",
        "title": "Complete Anomaly Detection Machine Learning Algorithms- Isolation Forest,DBSCAN,Local Factor Outlier",
        "url": "https://www.youtube.com/watch?v=93DwLV0TkNs",
        "duration": "32:02",
        "durationMinutes": 32,
        "channelName": "Krish Naik Hindi",
        "index": 38
      }
    ]
  },
  "financial_modelling": {
    "playlistId": "PL3uUjzLk6PulhRop_ffNeHyK0kprzO4cT",
    "playlistUrl": "https://www.youtube.com/playlist?list=PL3uUjzLk6PulhRop_ffNeHyK0kprzO4cT",
    "playlistTitle": "Learn Financial Modelling - Step by Step",
    "channelName": "The Valuation School",
    "totalVideos": 34,
    "videos": [
      {
        "videoId": "QhBLvRu2XSI",
        "title": "Learn Financial Modelling - Step by Step",
        "url": "https://www.youtube.com/watch?v=QhBLvRu2XSI",
        "duration": "41:11",
        "durationMinutes": 41,
        "channelName": "The Valuation School",
        "index": 1
      },
      {
        "videoId": "9vAqWaRnfsU",
        "title": "Learn Financial Modelling - Step by Step - Session 2",
        "url": "https://www.youtube.com/watch?v=9vAqWaRnfsU",
        "duration": "1:38:16",
        "durationMinutes": 98,
        "channelName": "The Valuation School",
        "index": 2
      },
      {
        "videoId": "OMQe-JF76rg",
        "title": "Learn FINANCIAL MODELLING in EXCEL - STEP BY STEP - Session 3",
        "url": "https://www.youtube.com/watch?v=OMQe-JF76rg",
        "duration": "55:15",
        "durationMinutes": 55,
        "channelName": "The Valuation School",
        "index": 3
      },
      {
        "videoId": "-VIqSzEFvjM",
        "title": "Learn Financial Modelling - Step by Step - Session 4 | 3 Statement Financial Modelling",
        "url": "https://www.youtube.com/watch?v=-VIqSzEFvjM",
        "duration": "1:24:48",
        "durationMinutes": 85,
        "channelName": "The Valuation School",
        "index": 4
      },
      {
        "videoId": "t93qZunzHd8",
        "title": "Learn Financial Modelling - Step by Step - Session 5 | Ratio Analysis",
        "url": "https://www.youtube.com/watch?v=t93qZunzHd8",
        "duration": "57:57",
        "durationMinutes": 58,
        "channelName": "The Valuation School",
        "index": 5
      },
      {
        "videoId": "Ccv8eAqBSSQ",
        "title": "Learn Financial Modelling - Step by Step - Session 6 | Forecasting",
        "url": "https://www.youtube.com/watch?v=Ccv8eAqBSSQ",
        "duration": "1:21:51",
        "durationMinutes": 82,
        "channelName": "The Valuation School",
        "index": 6
      },
      {
        "videoId": "pdveRcJucX4",
        "title": "DCF Excel Modelling | Step by Step - Session 7  | Investment Banking",
        "url": "https://www.youtube.com/watch?v=pdveRcJucX4",
        "duration": "49:03",
        "durationMinutes": 49,
        "channelName": "The Valuation School",
        "index": 7
      },
      {
        "videoId": "Pp_qhxHUziQ",
        "title": "Master WACC Modelling | DCF Modelling | Session - 8 | Investment Banking",
        "url": "https://www.youtube.com/watch?v=Pp_qhxHUziQ",
        "duration": "40:05",
        "durationMinutes": 40,
        "channelName": "The Valuation School",
        "index": 8
      },
      {
        "videoId": "qRri_spNhHo",
        "title": "What is Beta? Master WACC Modelling -2 | DCF Modelling | Session 9 | Investment Banking",
        "url": "https://www.youtube.com/watch?v=qRri_spNhHo",
        "duration": "50:02",
        "durationMinutes": 50,
        "channelName": "The Valuation School",
        "index": 9
      },
      {
        "videoId": "N0VG4nbeoBI",
        "title": "Master WACC Modelling -3 | DCF Modelling | Session 10 | Investment Banking",
        "url": "https://www.youtube.com/watch?v=N0VG4nbeoBI",
        "duration": "34:43",
        "durationMinutes": 35,
        "channelName": "The Valuation School",
        "index": 10
      },
      {
        "videoId": "csv-QJTubG8",
        "title": "Common Size Statement | Financial Modelling | Session 11 |  Investment banking",
        "url": "https://www.youtube.com/watch?v=csv-QJTubG8",
        "duration": "25:26",
        "durationMinutes": 25,
        "channelName": "The Valuation School",
        "index": 11
      },
      {
        "videoId": "0N3zIEhaq1c",
        "title": "Learn Financial Modelling - Step by Step - Session 12 | Growth Rate",
        "url": "https://www.youtube.com/watch?v=0N3zIEhaq1c",
        "duration": "48:33",
        "durationMinutes": 49,
        "channelName": "The Valuation School",
        "index": 12
      },
      {
        "videoId": "h-rO3pNHHuw",
        "title": "Learn Financial Modelling | Step by Step - Session 13| DCF| Investment Banking",
        "url": "https://www.youtube.com/watch?v=h-rO3pNHHuw",
        "duration": "34:56",
        "durationMinutes": 35,
        "channelName": "The Valuation School",
        "index": 13
      },
      {
        "videoId": "1aAh_CbnOj0",
        "title": "Learn Financial Modelling | Step by Step - Session 14| Relative valuation| Investment Banking",
        "url": "https://www.youtube.com/watch?v=1aAh_CbnOj0",
        "duration": "25:19",
        "durationMinutes": 25,
        "channelName": "The Valuation School",
        "index": 14
      },
      {
        "videoId": "DpKdORBG224",
        "title": "Learn Financial Modelling | Step by Step - Session 15| Relative valuation| Investment Banking",
        "url": "https://www.youtube.com/watch?v=DpKdORBG224",
        "duration": "40:10",
        "durationMinutes": 40,
        "channelName": "The Valuation School",
        "index": 15
      },
      {
        "videoId": "cdPqgPmZQjM",
        "title": "Sensitivity Analysis | Learn Financial Modeling | Step by Step| Session 16",
        "url": "https://www.youtube.com/watch?v=cdPqgPmZQjM",
        "duration": "13:04",
        "durationMinutes": 13,
        "channelName": "The Valuation School",
        "index": 16
      },
      {
        "videoId": "O-SzKtazG-g",
        "title": "Football Field Analysis | Learn Financial Modeling | Step by Step | Session 17",
        "url": "https://www.youtube.com/watch?v=O-SzKtazG-g",
        "duration": "15:50",
        "durationMinutes": 16,
        "channelName": "The Valuation School",
        "index": 17
      },
      {
        "videoId": "damvzw7xNpk",
        "title": "Financial Modeling INTERVIEW | Practical Case Study| Investment Banking",
        "url": "https://www.youtube.com/watch?v=damvzw7xNpk",
        "duration": "36:59",
        "durationMinutes": 37,
        "channelName": "The Valuation School",
        "index": 18
      },
      {
        "videoId": "MlIijqGBml0",
        "title": "VAR calculation in EXCEL | Learn Financial Modeling | Step by Step | Session 18",
        "url": "https://www.youtube.com/watch?v=MlIijqGBml0",
        "duration": "39:10",
        "durationMinutes": 39,
        "channelName": "The Valuation School",
        "index": 19
      },
      {
        "videoId": "LIHqS2aQYtY",
        "title": "Dupont Analysis Modelling | Learn Financial Modeling | Step by Step | Session 18",
        "url": "https://www.youtube.com/watch?v=LIHqS2aQYtY",
        "duration": "29:36",
        "durationMinutes": 30,
        "channelName": "The Valuation School",
        "index": 20
      },
      {
        "videoId": "DcLvXfXPLKo",
        "title": "Dupont Analysis Modelling | Learn Financial Modeling | Step by Step | Session 19",
        "url": "https://www.youtube.com/watch?v=DcLvXfXPLKo",
        "duration": "1:54:33",
        "durationMinutes": 115,
        "channelName": "The Valuation School",
        "index": 21
      },
      {
        "videoId": "13YAACEFamQ",
        "title": "Altman's Z Score Modelling | Learn Financial Modeling | Step by Step | Session 20",
        "url": "https://www.youtube.com/watch?v=13YAACEFamQ",
        "duration": "43:40",
        "durationMinutes": 44,
        "channelName": "The Valuation School",
        "index": 22
      },
      {
        "videoId": "LMtOMPxPOaM",
        "title": "One Page Company Profile | Step by Step | Part 1",
        "url": "https://www.youtube.com/watch?v=LMtOMPxPOaM",
        "duration": "1:08:11",
        "durationMinutes": 68,
        "channelName": "The Valuation School",
        "index": 23
      },
      {
        "videoId": "O2WuKBxp5Jo",
        "title": "One Page Company Profile | Step by Step | Part 2",
        "url": "https://www.youtube.com/watch?v=O2WuKBxp5Jo",
        "duration": "39:14",
        "durationMinutes": 39,
        "channelName": "The Valuation School",
        "index": 24
      },
      {
        "videoId": "tUxaY5o_hyY",
        "title": "Learn Lookup in Excel | Vlookup | Hlookup | Xlookup",
        "url": "https://www.youtube.com/watch?v=tUxaY5o_hyY",
        "duration": "16:16",
        "durationMinutes": 16,
        "channelName": "The Valuation School",
        "index": 25
      },
      {
        "videoId": "bh6miDtLr4I",
        "title": "Equity Research Cohort : August 2025 batch",
        "url": "https://www.youtube.com/watch?v=bh6miDtLr4I",
        "duration": "30:16",
        "durationMinutes": 30,
        "channelName": "The Valuation School",
        "index": 26
      },
      {
        "videoId": "iuTejjY0t1Y",
        "title": "Introduction to LBO | LBO explained",
        "url": "https://www.youtube.com/watch?v=iuTejjY0t1Y",
        "duration": "23:00",
        "durationMinutes": 23,
        "channelName": "The Valuation School",
        "index": 27
      },
      {
        "videoId": "saQWSw6F6T8",
        "title": "Learn LBO MODELLING in Excel from Scratch | Full Course",
        "url": "https://www.youtube.com/watch?v=saQWSw6F6T8",
        "duration": "16:07",
        "durationMinutes": 16,
        "channelName": "The Valuation School",
        "index": 28
      },
      {
        "videoId": "rFtt9GAqxTM",
        "title": "Learn LBO MODELLING in Excel | Complex Terms | Session 2 | Full Course",
        "url": "https://www.youtube.com/watch?v=rFtt9GAqxTM",
        "duration": "20:28",
        "durationMinutes": 20,
        "channelName": "The Valuation School",
        "index": 29
      },
      {
        "videoId": "oJMmKtKPrYg",
        "title": "Learn LBO MODELLING in Excel | Concept Modelling | Session 3 | Full Course",
        "url": "https://www.youtube.com/watch?v=oJMmKtKPrYg",
        "duration": "33:10",
        "durationMinutes": 33,
        "channelName": "The Valuation School",
        "index": 30
      },
      {
        "videoId": "eBzWdfXtlOg",
        "title": "Learn LBO MODELLING in Excel | Deal Sourcing Funnel | Session 4 | Full Course",
        "url": "https://www.youtube.com/watch?v=eBzWdfXtlOg",
        "duration": "37:01",
        "durationMinutes": 37,
        "channelName": "The Valuation School",
        "index": 31
      },
      {
        "videoId": "-V5LvZY5wpo",
        "title": "Learn LBO MODELLING in Excel | Due Diligence | Session 5 | Full Course",
        "url": "https://www.youtube.com/watch?v=-V5LvZY5wpo",
        "duration": "28:09",
        "durationMinutes": 28,
        "channelName": "The Valuation School",
        "index": 32
      },
      {
        "videoId": "wcw2DemxmFw",
        "title": "Learn IPO Analysis in 52 MINUTES! | Step by Step IPO Explained | The Valuation School",
        "url": "https://www.youtube.com/watch?v=wcw2DemxmFw",
        "duration": "52:17",
        "durationMinutes": 52,
        "channelName": "The Valuation School",
        "index": 33
      },
      {
        "videoId": "eT0TnGmPI4o",
        "title": "Let’s Learn Valuation & Financial Modelling Together | LIVE Cohort Finally! | The Valuation School",
        "url": "https://www.youtube.com/watch?v=eT0TnGmPI4o",
        "duration": "45:06",
        "durationMinutes": 45,
        "channelName": "The Valuation School",
        "index": 34
      }
    ]
  },
  "ai_finance": {
    "playlistId": "PLW6gAKWk8fHyZ-XLjmIU3eo7BmfD6bIHE",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLW6gAKWk8fHyZ-XLjmIU3eo7BmfD6bIHE",
    "playlistTitle": "AI For Finance: Complete FREE Course!",
    "channelName": "CA Shivam Palan_CA Monk",
    "totalVideos": 12,
    "videos": [
      {
        "videoId": "OFAm4qxTeRk",
        "title": "AI for Finance | FULL COURSE - Lecture 1 Basics of AI",
        "url": "https://www.youtube.com/watch?v=OFAm4qxTeRk",
        "duration": "51:12",
        "durationMinutes": 51,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 1
      },
      {
        "videoId": "8CcKmUA67Zw",
        "title": "AI for Finance | FULL COURSE - Lecture 2 Chat GPT Basic To Advance",
        "url": "https://www.youtube.com/watch?v=8CcKmUA67Zw",
        "duration": "1:38:35",
        "durationMinutes": 99,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 2
      },
      {
        "videoId": "rYq-eEtjm28",
        "title": "AI for Finance | FULL COURSE - Lecture 3 AI Agents & Agentic AI",
        "url": "https://www.youtube.com/watch?v=rYq-eEtjm28",
        "duration": "52:35",
        "durationMinutes": 53,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 3
      },
      {
        "videoId": "R4-JMYWXbCs",
        "title": "AI for Finance | FULL COURSE - Lecture 4 Prompt Engineering Basic To Advanced",
        "url": "https://www.youtube.com/watch?v=R4-JMYWXbCs",
        "duration": "1:00:12",
        "durationMinutes": 60,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 4
      },
      {
        "videoId": "jZ7IpCgJEPY",
        "title": "AI for Finance | FULL COURSE - Lecture 5 Google Apps Script Automation",
        "url": "https://www.youtube.com/watch?v=jZ7IpCgJEPY",
        "duration": "48:34",
        "durationMinutes": 49,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 5
      },
      {
        "videoId": "Ez1ArZi6OGY",
        "title": "AI for Finance | FULL COURSE - Lecture 6 Advanced Google Apps Script Automation",
        "url": "https://www.youtube.com/watch?v=Ez1ArZi6OGY",
        "duration": "51:34",
        "durationMinutes": 52,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 6
      },
      {
        "videoId": "GVmhDKiWq4M",
        "title": "AI for Finance | FULL COURSE - Lecture 7 Google Notebook LM",
        "url": "https://www.youtube.com/watch?v=GVmhDKiWq4M",
        "duration": "58:50",
        "durationMinutes": 59,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 7
      },
      {
        "videoId": "RNuW5C__4bo",
        "title": "AI for Finance | FULL COURSE - Lecture 8 Creating Powerful Presentation Using AI Gamma",
        "url": "https://www.youtube.com/watch?v=RNuW5C__4bo",
        "duration": "44:05",
        "durationMinutes": 44,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 8
      },
      {
        "videoId": "MLEz5DpJkic",
        "title": "AI for Finance | FULL COURSE - Lecture 9 Excel Automation Using AI (VBA Coding)",
        "url": "https://www.youtube.com/watch?v=MLEz5DpJkic",
        "duration": "59:42",
        "durationMinutes": 60,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 9
      },
      {
        "videoId": "bfDVWYMXSVw",
        "title": "AI for Finance | FULL COURSE - Lecture 10 Excel Automation Using AI (VBA Coding)",
        "url": "https://www.youtube.com/watch?v=bfDVWYMXSVw",
        "duration": "44:18",
        "durationMinutes": 44,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 10
      },
      {
        "videoId": "U13zg9a1RDA",
        "title": "AI for Finance | FULL COURSE - Lecture 11 Excel Automation Using AI (VBA Coding)",
        "url": "https://www.youtube.com/watch?v=U13zg9a1RDA",
        "duration": "44:37",
        "durationMinutes": 45,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 11
      },
      {
        "videoId": "epwZGVhORb0",
        "title": "AI for Finance | FULL COURSE - Lecture 12 MS Word (VBA Coding)",
        "url": "https://www.youtube.com/watch?v=epwZGVhORb0",
        "duration": "42:34",
        "durationMinutes": 43,
        "channelName": "CA Shivam Palan_CA Monk",
        "index": 12
      }
    ]
  },
  "market_research": {
    "playlistId": "PLMfXakCUhXsHxNShtz2ucsR69RCJqMnnd",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLMfXakCUhXsHxNShtz2ucsR69RCJqMnnd",
    "playlistTitle": "📁 Data Analyst Portfolio Project (Marketing Analysis) with Power BI, SQL & Python 📊",
    "channelName": "Ali Ahmad",
    "totalVideos": 6,
    "videos": [
      {
        "videoId": "A6wJ-GDPX4o",
        "title": "Data Analyst Project - Solving a Business Problem - Power BI, SQL & Python",
        "url": "https://www.youtube.com/watch?v=A6wJ-GDPX4o",
        "duration": "13:24",
        "durationMinutes": 13,
        "channelName": "Ali Ahmad",
        "index": 1
      },
      {
        "videoId": "IW3k_aQjMMI",
        "title": "Data Analyst Project - Cleaning Data with SQL for Insights | Power BI, SQL & Python",
        "url": "https://www.youtube.com/watch?v=IW3k_aQjMMI",
        "duration": "30:07",
        "durationMinutes": 30,
        "channelName": "Ali Ahmad",
        "index": 2
      },
      {
        "videoId": "xO5vjx8a1R4",
        "title": "Data Analyst Project - Advanced Sentiment Analysis with Python | Power BI, SQL & Python",
        "url": "https://www.youtube.com/watch?v=xO5vjx8a1R4",
        "duration": "14:01",
        "durationMinutes": 14,
        "channelName": "Ali Ahmad",
        "index": 3
      },
      {
        "videoId": "UbtrQPvs0Yw",
        "title": "Data Analyst Project - Building an Interactive Dashboard in Power BI | Power BI, SQL & Python",
        "url": "https://www.youtube.com/watch?v=UbtrQPvs0Yw",
        "duration": "54:58",
        "durationMinutes": 55,
        "channelName": "Ali Ahmad",
        "index": 4
      },
      {
        "videoId": "R8bBXqlvepY",
        "title": "Data Analyst Project - Presenting Data To Stakeholders | Power BI, SQL & Python",
        "url": "https://www.youtube.com/watch?v=R8bBXqlvepY",
        "duration": "15:36",
        "durationMinutes": 16,
        "channelName": "Ali Ahmad",
        "index": 5
      },
      {
        "videoId": "XbtDJpRXj-k",
        "title": "Data Analyst Project - How To Use Your Portfolio (LIVE Q&A) | Power BI, SQL & Python",
        "url": "https://www.youtube.com/watch?v=XbtDJpRXj-k",
        "duration": "20:58",
        "durationMinutes": 21,
        "channelName": "Ali Ahmad",
        "index": 6
      }
    ]
  },
  "business_analytics": {
    "playlistId": "PLxgZQoSe9cg3pCpQaRr2q8crUcvIvwoNi",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLxgZQoSe9cg3pCpQaRr2q8crUcvIvwoNi",
    "playlistTitle": "Business Analytics Course",
    "channelName": "College Wallah",
    "totalVideos": 10,
    "videos": [
      {
        "videoId": "rCFQukS8Org",
        "title": "Introduction to Business Analytics & Course Overview | 1 | BA Role & Skills #CareerinData",
        "url": "https://www.youtube.com/watch?v=rCFQukS8Org",
        "duration": "13:50",
        "durationMinutes": 14,
        "channelName": "College Wallah",
        "index": 1
      },
      {
        "videoId": "ehJFiVynZV8",
        "title": "Introduction to MS Excel | Navigation and Features| 2 | Business Analytics Foundation Course",
        "url": "https://www.youtube.com/watch?v=ehJFiVynZV8",
        "duration": "35:56",
        "durationMinutes": 36,
        "channelName": "College Wallah",
        "index": 2
      },
      {
        "videoId": "Em5URux0W0k",
        "title": "MS Excel Operations| Arithmetic Operators, Sorting and Filtering Data| 3 | Business Analytics Course",
        "url": "https://www.youtube.com/watch?v=Em5URux0W0k",
        "duration": "30:09",
        "durationMinutes": 30,
        "channelName": "College Wallah",
        "index": 3
      },
      {
        "videoId": "7dpCa35fHn8",
        "title": "Excel Functions | Text Functions & Working with big dataset | Lecture 4 | Business Analytics Course",
        "url": "https://www.youtube.com/watch?v=7dpCa35fHn8",
        "duration": "1:28:51",
        "durationMinutes": 89,
        "channelName": "College Wallah",
        "index": 4
      },
      {
        "videoId": "lOUmZfqa59Y",
        "title": "Logical Functions | IF, AND, OR, IFERROR | Lecture 6 | Business Analytics Foundation Course",
        "url": "https://www.youtube.com/watch?v=lOUmZfqa59Y",
        "duration": "1:08:35",
        "durationMinutes": 69,
        "channelName": "College Wallah",
        "index": 5
      },
      {
        "videoId": "_WX3K-JUvQM",
        "title": "Excel in One Shot | Reference Functions & Date-Time Functions | Business Analytics Foundation Course",
        "url": "https://www.youtube.com/watch?v=_WX3K-JUvQM",
        "duration": "2:28:47",
        "durationMinutes": 149,
        "channelName": "College Wallah",
        "index": 6
      },
      {
        "videoId": "9q7-hyKaiBw",
        "title": "Excel in One Shot | Pivot Tables and Dashboards | Business Analytics Foundation Course",
        "url": "https://www.youtube.com/watch?v=9q7-hyKaiBw",
        "duration": "2:11:26",
        "durationMinutes": 131,
        "channelName": "College Wallah",
        "index": 7
      },
      {
        "videoId": "ccgQqpbdN70",
        "title": "Introduction to Database & SQL | One Shot SQL",
        "url": "https://www.youtube.com/watch?v=ccgQqpbdN70",
        "duration": "2:44:50",
        "durationMinutes": 165,
        "channelName": "College Wallah",
        "index": 8
      },
      {
        "videoId": "AzWG_pKtsfk",
        "title": "Basic SQL Queries and Operators | One Shot SQL",
        "url": "https://www.youtube.com/watch?v=AzWG_pKtsfk",
        "duration": "2:05:45",
        "durationMinutes": 126,
        "channelName": "College Wallah",
        "index": 9
      },
      {
        "videoId": "0IZBp9uOF9M",
        "title": "A Deep Dive in Aggregate Functions | One Shot SQL",
        "url": "https://www.youtube.com/watch?v=0IZBp9uOF9M",
        "duration": "1:39:59",
        "durationMinutes": 100,
        "channelName": "College Wallah",
        "index": 10
      }
    ]
  },
  "ai_business": {
    "playlistId": "PLahhVEj9XNTd_EipFhBJxfvnSDbJENCz6",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLahhVEj9XNTd_EipFhBJxfvnSDbJENCz6",
    "playlistTitle": "AI-3017: AI for business leaders",
    "channelName": "Microsoft Learn",
    "totalVideos": 10,
    "videos": [
      {
        "videoId": "EhJz9-DMANs",
        "title": "Leverage AI Tools AI-3017 | Episode 1",
        "url": "https://www.youtube.com/watch?v=EhJz9-DMANs",
        "duration": "22:47",
        "durationMinutes": 23,
        "channelName": "Microsoft Learn",
        "index": 1
      },
      {
        "videoId": "D31lByXqiso",
        "title": "Create Business Value AI-3017 | Episode 2",
        "url": "https://www.youtube.com/watch?v=D31lByXqiso",
        "duration": "11:09",
        "durationMinutes": 11,
        "channelName": "Microsoft Learn",
        "index": 2
      },
      {
        "videoId": "8Ra5L1aQ5YM",
        "title": "Responsible AI Principles AI-3017 | Episode 3",
        "url": "https://www.youtube.com/watch?v=8Ra5L1aQ5YM",
        "duration": "10:18",
        "durationMinutes": 10,
        "channelName": "Microsoft Learn",
        "index": 3
      },
      {
        "videoId": "4i1HgC5mEz4",
        "title": "Scale AI AI-3017 | Episode 4",
        "url": "https://www.youtube.com/watch?v=4i1HgC5mEz4",
        "duration": "12:47",
        "durationMinutes": 13,
        "channelName": "Microsoft Learn",
        "index": 4
      },
      {
        "videoId": "qg5a6YKdBII",
        "title": "Discover Microsoft AI for leaders in finance AI-3017 | Episode 5",
        "url": "https://www.youtube.com/watch?v=qg5a6YKdBII",
        "duration": "8:36",
        "durationMinutes": 9,
        "channelName": "Microsoft Learn",
        "index": 5
      },
      {
        "videoId": "0tu3AWzQZAo",
        "title": "Discover Microsoft AI for leaders in healthcare AI-3017 | Episode 6",
        "url": "https://www.youtube.com/watch?v=0tu3AWzQZAo",
        "duration": "12:13",
        "durationMinutes": 12,
        "channelName": "Microsoft Learn",
        "index": 6
      },
      {
        "videoId": "blsXI9zGrYY",
        "title": "Discover Microsoft AI for leaders in manufacturing AI-3017 | Episode 7",
        "url": "https://www.youtube.com/watch?v=blsXI9zGrYY",
        "duration": "10:16",
        "durationMinutes": 10,
        "channelName": "Microsoft Learn",
        "index": 7
      },
      {
        "videoId": "brxZ0sUl8ls",
        "title": "Discover Microsoft AI for leaders in retail AI-3017 | Episode 8",
        "url": "https://www.youtube.com/watch?v=brxZ0sUl8ls",
        "duration": "8:43",
        "durationMinutes": 9,
        "channelName": "Microsoft Learn",
        "index": 8
      },
      {
        "videoId": "THILqDwUUrs",
        "title": "Discover Microsoft AI for leaders in sustainability AI-3017 | Episode 9",
        "url": "https://www.youtube.com/watch?v=THILqDwUUrs",
        "duration": "11:20",
        "durationMinutes": 11,
        "channelName": "Microsoft Learn",
        "index": 9
      },
      {
        "videoId": "MFONPXTlXxE",
        "title": "Discover AI for leaders in nonprofit AI-3017 | Episode 10",
        "url": "https://www.youtube.com/watch?v=MFONPXTlXxE",
        "duration": "10:41",
        "durationMinutes": 11,
        "channelName": "Microsoft Learn",
        "index": 10
      }
    ]
  },
  "crm_automation": {
    "playlistId": "PLVAe6AU5nj5d6BIbaxTv1SlW22utk4IaO",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLVAe6AU5nj5d6BIbaxTv1SlW22utk4IaO",
    "playlistTitle": "CRM 101: A complete step-by-step guide to Customer Relationship Management",
    "channelName": "Tilley Live",
    "totalVideos": 8,
    "videos": [
      {
        "videoId": "3q27C1uW3eg",
        "title": "What is CRM? Part I // CRM 101 // CRM Explained / ERP vs CRM",
        "url": "https://www.youtube.com/watch?v=3q27C1uW3eg",
        "duration": "12:09",
        "durationMinutes": 12,
        "channelName": "Tilley Live",
        "index": 1
      },
      {
        "videoId": "6u6fD153QKg",
        "title": "What is CRM? Part II // CRM 101 // How to Choose and Implement the Right CRM",
        "url": "https://www.youtube.com/watch?v=6u6fD153QKg",
        "duration": "17:58",
        "durationMinutes": 18,
        "channelName": "Tilley Live",
        "index": 2
      },
      {
        "videoId": "vYfv1HaI_BY",
        "title": "What is Lead Management? // CRM 101 // Do you really need it?",
        "url": "https://www.youtube.com/watch?v=vYfv1HaI_BY",
        "duration": "12:43",
        "durationMinutes": 13,
        "channelName": "Tilley Live",
        "index": 3
      },
      {
        "videoId": "YW_8T3wwF3M",
        "title": "What is Opportunity Management? // CRM 101 // How to make a selling conveyor",
        "url": "https://www.youtube.com/watch?v=YW_8T3wwF3M",
        "duration": "17:58",
        "durationMinutes": 18,
        "channelName": "Tilley Live",
        "index": 4
      },
      {
        "videoId": "sUIxcubWFKw",
        "title": "What Happens When You Don’t Have a CRM?",
        "url": "https://www.youtube.com/watch?v=sUIxcubWFKw",
        "duration": "16:54",
        "durationMinutes": 17,
        "channelName": "Tilley Live",
        "index": 5
      },
      {
        "videoId": "hiSz9w519Cw",
        "title": "Reports & Forecasts in CRM // CRM101 // Predicting Future with Reports",
        "url": "https://www.youtube.com/watch?v=hiSz9w519Cw",
        "duration": "14:24",
        "durationMinutes": 14,
        "channelName": "Tilley Live",
        "index": 6
      },
      {
        "videoId": "rEP9e4PLC0I",
        "title": "What is VoIP // Are desk phones making a come back? // CRM101",
        "url": "https://www.youtube.com/watch?v=rEP9e4PLC0I",
        "duration": "11:31",
        "durationMinutes": 12,
        "channelName": "Tilley Live",
        "index": 7
      },
      {
        "videoId": "BIKXSra1zgA",
        "title": "A Better Way To Quote. Learn How To Make Even Complex Quotes Faster with CPQ.",
        "url": "https://www.youtube.com/watch?v=BIKXSra1zgA",
        "duration": "15:26",
        "durationMinutes": 15,
        "channelName": "Tilley Live",
        "index": 8
      }
    ]
  },
  "content_writing": {
    "playlistId": "PLqCpSk17HdrwqerWgVWl23H1tPJrkbWGg",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLqCpSk17HdrwqerWgVWl23H1tPJrkbWGg",
    "playlistTitle": "SEO CRASH COURSE 2026 - Complete SEO Course For Beginners |",
    "channelName": "Ghufran Haadi",
    "totalVideos": 22,
    "videos": [
      {
        "videoId": "tHedmLsG7Ss",
        "title": "SEO CRASH COURSE 2026 |  Complete SEO Course For Beginners",
        "url": "https://www.youtube.com/watch?v=tHedmLsG7Ss",
        "duration": "11:13",
        "durationMinutes": 11,
        "channelName": "Ghufran Haadi",
        "index": 1
      },
      {
        "videoId": "t8f0xUDKbzs",
        "title": "How to Select an Effective Niche in SEO 2025",
        "url": "https://www.youtube.com/watch?v=t8f0xUDKbzs",
        "duration": "10:42",
        "durationMinutes": 11,
        "channelName": "Ghufran Haadi",
        "index": 2
      },
      {
        "videoId": "QrMbhsedGyU",
        "title": "How to Find Final Niche for Blogging",
        "url": "https://www.youtube.com/watch?v=QrMbhsedGyU",
        "duration": "22:37",
        "durationMinutes": 23,
        "channelName": "Ghufran Haadi",
        "index": 3
      },
      {
        "videoId": "CZdXupOP5uo",
        "title": "How to Do Effective Keyword Research for Blogging",
        "url": "https://www.youtube.com/watch?v=CZdXupOP5uo",
        "duration": "18:07",
        "durationMinutes": 18,
        "channelName": "Ghufran Haadi",
        "index": 4
      },
      {
        "videoId": "HewBruexmPM",
        "title": "SEO Content Writing Full Course Part-1 | Content Writing Tutorial for Beginners 2025",
        "url": "https://www.youtube.com/watch?v=HewBruexmPM",
        "duration": "8:23",
        "durationMinutes": 8,
        "channelName": "Ghufran Haadi",
        "index": 5
      },
      {
        "videoId": "GBFDoaSlY3M",
        "title": "SEO Content Writing Course 2025 | SEO friendly Article  with CHAT GPT - Ranks #1 | Part-2",
        "url": "https://www.youtube.com/watch?v=GBFDoaSlY3M",
        "duration": "31:03",
        "durationMinutes": 31,
        "channelName": "Ghufran Haadi",
        "index": 6
      },
      {
        "videoId": "Wk9ep-xyT1I",
        "title": "Best Hosting for WordPress Website for Better Performance 2025",
        "url": "https://www.youtube.com/watch?v=Wk9ep-xyT1I",
        "duration": "12:41",
        "durationMinutes": 13,
        "channelName": "Ghufran Haadi",
        "index": 7
      },
      {
        "videoId": "d7Ycceh__og",
        "title": "How to Select Perfect Domain Name for Your Website || Best Domain for Blogging in 2025",
        "url": "https://www.youtube.com/watch?v=d7Ycceh__og",
        "duration": "14:06",
        "durationMinutes": 14,
        "channelName": "Ghufran Haadi",
        "index": 8
      },
      {
        "videoId": "S6LEZu2sShI",
        "title": "How to Buy Hostinger Hosting with FREE DOMAIN & Install Wordpress",
        "url": "https://www.youtube.com/watch?v=S6LEZu2sShI",
        "duration": "16:18",
        "durationMinutes": 16,
        "channelName": "Ghufran Haadi",
        "index": 9
      },
      {
        "videoId": "9Smt-VQIdRM",
        "title": "FREE WordPress Complete Course For Beginners in 2025 | How To Make a WordPress Website | PART-1",
        "url": "https://www.youtube.com/watch?v=9Smt-VQIdRM",
        "duration": "17:00",
        "durationMinutes": 17,
        "channelName": "Ghufran Haadi",
        "index": 10
      },
      {
        "videoId": "5b3QN0VRhCM",
        "title": "FREE WordPress Complete Course For Beginners in 2025 | How To Make a WordPress Website | PART-2",
        "url": "https://www.youtube.com/watch?v=5b3QN0VRhCM",
        "duration": "16:25",
        "durationMinutes": 16,
        "channelName": "Ghufran Haadi",
        "index": 11
      },
      {
        "videoId": "C45ZNMIgoNs",
        "title": "FREE WordPress Complete Course For Beginners in 2025 | How To Make a WordPress Website | PART-3",
        "url": "https://www.youtube.com/watch?v=C45ZNMIgoNs",
        "duration": "18:20",
        "durationMinutes": 18,
        "channelName": "Ghufran Haadi",
        "index": 12
      },
      {
        "videoId": "v26S05YBBP4",
        "title": "FREE WordPress Complete Course For Beginners in 2025 | How To Make a WordPress Website | PART-4",
        "url": "https://www.youtube.com/watch?v=v26S05YBBP4",
        "duration": "26:04",
        "durationMinutes": 26,
        "channelName": "Ghufran Haadi",
        "index": 13
      },
      {
        "videoId": "byabdYVwNXo",
        "title": "How to Publish Article on Blog with 90+ SEO Score",
        "url": "https://www.youtube.com/watch?v=byabdYVwNXo",
        "duration": "22:02",
        "durationMinutes": 22,
        "channelName": "Ghufran Haadi",
        "index": 14
      },
      {
        "videoId": "b2d6cv2unqc",
        "title": "How to Add Google Search Console of Wordpress Website",
        "url": "https://www.youtube.com/watch?v=b2d6cv2unqc",
        "duration": "8:31",
        "durationMinutes": 9,
        "channelName": "Ghufran Haadi",
        "index": 15
      },
      {
        "videoId": "uBKXVJfkjT4",
        "title": "How to Attach Paid AHREFS to Wordpress Website for Free",
        "url": "https://www.youtube.com/watch?v=uBKXVJfkjT4",
        "duration": "6:02",
        "durationMinutes": 6,
        "channelName": "Ghufran Haadi",
        "index": 16
      },
      {
        "videoId": "HMzIvq_xuuA",
        "title": "How to Add Author Box in Wordpress Website in 2025",
        "url": "https://www.youtube.com/watch?v=HMzIvq_xuuA",
        "duration": "10:34",
        "durationMinutes": 11,
        "channelName": "Ghufran Haadi",
        "index": 17
      },
      {
        "videoId": "JV7tQuJJXBA",
        "title": "What is Techincal SEO || Technical SEO Complete Tutorial for Beginner 2025",
        "url": "https://www.youtube.com/watch?v=JV7tQuJJXBA",
        "duration": "4:18",
        "durationMinutes": 4,
        "channelName": "Ghufran Haadi",
        "index": 18
      },
      {
        "videoId": "d35iNf9sY70",
        "title": "OFF Page SEO Complete Tutorial || All Type of Backlinks Explained",
        "url": "https://www.youtube.com/watch?v=d35iNf9sY70",
        "duration": "6:12",
        "durationMinutes": 6,
        "channelName": "Ghufran Haadi",
        "index": 19
      },
      {
        "videoId": "sAiBT7AV_C0",
        "title": "Get 1K Traffic in 3 Montth || Challenge",
        "url": "https://www.youtube.com/watch?v=sAiBT7AV_C0",
        "duration": "6:20",
        "durationMinutes": 6,
        "channelName": "Ghufran Haadi",
        "index": 20
      },
      {
        "videoId": "OtoMdqTa3Lk",
        "title": "How is SEO FREE COURSE Going",
        "url": "https://www.youtube.com/watch?v=OtoMdqTa3Lk",
        "duration": "3:19",
        "durationMinutes": 3,
        "channelName": "Ghufran Haadi",
        "index": 21
      },
      {
        "videoId": "6MyRVDUJGlw",
        "title": "How to Rank Website with SEO Customer Support",
        "url": "https://www.youtube.com/watch?v=6MyRVDUJGlw",
        "duration": "7:02",
        "durationMinutes": 7,
        "channelName": "Ghufran Haadi",
        "index": 22
      }
    ]
  },
  "survey_analysis": {
    "playlistId": "PLiz_0G_dAQ4xDAb6SzWtqf9M-XtSsA1Ox",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLiz_0G_dAQ4xDAb6SzWtqf9M-XtSsA1Ox",
    "playlistTitle": "Research Data Analysis in SPSS",
    "channelName": "The Concepts",
    "totalVideos": 27,
    "videos": [
      {
        "videoId": "qPeGTFVXVf4",
        "title": "SPSS Dashboard and Basics (Lesson 1)",
        "url": "https://www.youtube.com/watch?v=qPeGTFVXVf4",
        "duration": "4:35",
        "durationMinutes": 5,
        "channelName": "The Concepts",
        "index": 1
      },
      {
        "videoId": "zXVhBt2DSq8",
        "title": "What is a Survey Questionnaire for SPSS (Lesson 2)",
        "url": "https://www.youtube.com/watch?v=zXVhBt2DSq8",
        "duration": "11:58",
        "durationMinutes": 12,
        "channelName": "The Concepts",
        "index": 2
      },
      {
        "videoId": "41bnTVYg5Us",
        "title": "How to code questionnaire in SPSS (Lesson 3)",
        "url": "https://www.youtube.com/watch?v=41bnTVYg5Us",
        "duration": "20:54",
        "durationMinutes": 21,
        "channelName": "The Concepts",
        "index": 3
      },
      {
        "videoId": "x0czUQwYkW8",
        "title": "How to enter data in SPSS (Lesson 4)",
        "url": "https://www.youtube.com/watch?v=x0czUQwYkW8",
        "duration": "12:01",
        "durationMinutes": 12,
        "channelName": "The Concepts",
        "index": 4
      },
      {
        "videoId": "_1E5cFCgx6o",
        "title": "Data cleaning, Sifting, data outlier, Cross tab, Frequencies in SPSS (Lesson 5)",
        "url": "https://www.youtube.com/watch?v=_1E5cFCgx6o",
        "duration": "27:51",
        "durationMinutes": 28,
        "channelName": "The Concepts",
        "index": 5
      },
      {
        "videoId": "cNyLGXKlRjw",
        "title": "Reliability Analysis, Cronbach Alpha in SPSS (Lesson 6)",
        "url": "https://www.youtube.com/watch?v=cNyLGXKlRjw",
        "duration": "18:42",
        "durationMinutes": 19,
        "channelName": "The Concepts",
        "index": 6
      },
      {
        "videoId": "7g5Ijuh3aHw",
        "title": "Computing Variables in SPSS (Lesson 6)",
        "url": "https://www.youtube.com/watch?v=7g5Ijuh3aHw",
        "duration": "13:24",
        "durationMinutes": 13,
        "channelName": "The Concepts",
        "index": 7
      },
      {
        "videoId": "m_dK-dOpT28",
        "title": "How to check Data Normality, calculate and interpret descriptive statistics in SPSS (Lesson 7)",
        "url": "https://www.youtube.com/watch?v=m_dK-dOpT28",
        "duration": "13:46",
        "durationMinutes": 14,
        "channelName": "The Concepts",
        "index": 8
      },
      {
        "videoId": "Op0ltp1fkKs",
        "title": "Correlation Interpretation and Analysis in SPSS (Lesson 8)",
        "url": "https://www.youtube.com/watch?v=Op0ltp1fkKs",
        "duration": "18:36",
        "durationMinutes": 19,
        "channelName": "The Concepts",
        "index": 9
      },
      {
        "videoId": "Mu5zCwyKDPE",
        "title": "Linear Regression Analysis in SPSS, How to run  Regression in SPSS (Lesson 9)",
        "url": "https://www.youtube.com/watch?v=Mu5zCwyKDPE",
        "duration": "28:34",
        "durationMinutes": 29,
        "channelName": "The Concepts",
        "index": 10
      },
      {
        "videoId": "EMeOQX1unkQ",
        "title": "Mediation and Moderation Analysis using SPSS (Hayes’s Process Macro), Part 1 (Lesson 10)",
        "url": "https://www.youtube.com/watch?v=EMeOQX1unkQ",
        "duration": "19:54",
        "durationMinutes": 20,
        "channelName": "The Concepts",
        "index": 11
      },
      {
        "videoId": "bgHaOC_R1uY",
        "title": "Mediation and Moderation Analysis using SPSS (Hayes’s Process Macro) Part 2 (Lesson 11)",
        "url": "https://www.youtube.com/watch?v=bgHaOC_R1uY",
        "duration": "25:05",
        "durationMinutes": 25,
        "channelName": "The Concepts",
        "index": 12
      },
      {
        "videoId": "rrDMv-kXoLQ",
        "title": "Sequential Mediation Analysis, Hayes sequential mediation (#Serial Mediation) (Lesson 12)",
        "url": "https://www.youtube.com/watch?v=rrDMv-kXoLQ",
        "duration": "13:24",
        "durationMinutes": 13,
        "channelName": "The Concepts",
        "index": 13
      },
      {
        "videoId": "csYomCo3txc",
        "title": "How to Analyze Moderated Mediation (Lesson 13)",
        "url": "https://www.youtube.com/watch?v=csYomCo3txc",
        "duration": "15:06",
        "durationMinutes": 15,
        "channelName": "The Concepts",
        "index": 14
      },
      {
        "videoId": "B_DcRKao34U",
        "title": "How to install process macro in SPSS (Lesson 13)",
        "url": "https://www.youtube.com/watch?v=B_DcRKao34U",
        "duration": "4:38",
        "durationMinutes": 5,
        "channelName": "The Concepts",
        "index": 15
      },
      {
        "videoId": "ozc8NITMCLA",
        "title": "SPSS Training",
        "url": "https://www.youtube.com/watch?v=ozc8NITMCLA",
        "duration": "2:05:05",
        "durationMinutes": 125,
        "channelName": "The Concepts",
        "index": 16
      },
      {
        "videoId": "Adrtl8kT2ao",
        "title": "New Hayes Macro Process version 3.5: changes and comparison of version 2.5 and 3.5. (Lesson 14)",
        "url": "https://www.youtube.com/watch?v=Adrtl8kT2ao",
        "duration": "6:31",
        "durationMinutes": 7,
        "channelName": "The Concepts",
        "index": 17
      },
      {
        "videoId": "BZDnBhBg3WQ",
        "title": "New Hayes Macro Process version 3.5: changes and comparison of version 2.5 and 3.5. Model 1,4,7 & 14",
        "url": "https://www.youtube.com/watch?v=BZDnBhBg3WQ",
        "duration": "29:11",
        "durationMinutes": 29,
        "channelName": "The Concepts",
        "index": 18
      },
      {
        "videoId": "CywJZRuqcG8",
        "title": "Moderation Analysis Using New Hayes Macro Process version 3.5: Comparison of version 2.5 and 3.5.",
        "url": "https://www.youtube.com/watch?v=CywJZRuqcG8",
        "duration": "14:22",
        "durationMinutes": 14,
        "channelName": "The Concepts",
        "index": 19
      },
      {
        "videoId": "spLTp9vCwgU",
        "title": "Mediation Analysis using New Hayes Macro Process version 3.5: Changes in version 2.5 and 3.5.",
        "url": "https://www.youtube.com/watch?v=spLTp9vCwgU",
        "duration": "11:47",
        "durationMinutes": 12,
        "channelName": "The Concepts",
        "index": 20
      },
      {
        "videoId": "VYkXRo3jCfA",
        "title": "Moderated Mediation Analysis using New Hayes Macro Process version 3.5: Changes in version 3.5.",
        "url": "https://www.youtube.com/watch?v=VYkXRo3jCfA",
        "duration": "11:06",
        "durationMinutes": 11,
        "channelName": "The Concepts",
        "index": 21
      },
      {
        "videoId": "d-QhzvcY4KM",
        "title": "Moderated Mediation Analysis (Model 14) using New Hayes Macro Process version 3.5:",
        "url": "https://www.youtube.com/watch?v=d-QhzvcY4KM",
        "duration": "11:41",
        "durationMinutes": 12,
        "channelName": "The Concepts",
        "index": 22
      },
      {
        "videoId": "TW2_wKaw9rM",
        "title": "How to do Factor Analysis in SPSS, Calculation and interpretation",
        "url": "https://www.youtube.com/watch?v=TW2_wKaw9rM",
        "duration": "22:23",
        "durationMinutes": 22,
        "channelName": "The Concepts",
        "index": 23
      },
      {
        "videoId": "-RhxlC_3VIE",
        "title": "Common Method Bias and Harman's single factor test",
        "url": "https://www.youtube.com/watch?v=-RhxlC_3VIE",
        "duration": "8:50",
        "durationMinutes": 9,
        "channelName": "The Concepts",
        "index": 24
      },
      {
        "videoId": "Zx2oxRF-pcs",
        "title": "How to fix factor loading in Factor Analysis",
        "url": "https://www.youtube.com/watch?v=Zx2oxRF-pcs",
        "duration": "9:19",
        "durationMinutes": 9,
        "channelName": "The Concepts",
        "index": 25
      },
      {
        "videoId": "aX1sAjrNveA",
        "title": "SPSS Training Part 2: # Mediation and Moderation Explained: Hayes Model 1 and 4",
        "url": "https://www.youtube.com/watch?v=aX1sAjrNveA",
        "duration": "2:27:28",
        "durationMinutes": 147,
        "channelName": "The Concepts",
        "index": 26
      },
      {
        "videoId": "vzWWLH3lsUo",
        "title": "How to Download and Install Macro Process",
        "url": "https://www.youtube.com/watch?v=vzWWLH3lsUo",
        "duration": "9:26",
        "durationMinutes": 9,
        "channelName": "The Concepts",
        "index": 27
      }
    ]
  },
  "ai_research": {
    "playlistId": "PLB_hsdVZ7NZXdjUlhhNvp21E8MKbJLjrZ",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLB_hsdVZ7NZXdjUlhhNvp21E8MKbJLjrZ",
    "playlistTitle": "Research with AI",
    "channelName": "Strategy Literacy",
    "totalVideos": 6,
    "videos": [
      {
        "videoId": "JmN0zrE1AOY",
        "title": "AI is Lying to Your Literature Review (Architecture of Discovery)",
        "url": "https://www.youtube.com/watch?v=JmN0zrE1AOY",
        "duration": "8:32",
        "durationMinutes": 9,
        "channelName": "Strategy Literacy",
        "index": 1
      },
      {
        "videoId": "LGBsDaAFDUA",
        "title": "No One Thinks Anymore… Except Him",
        "url": "https://www.youtube.com/watch?v=LGBsDaAFDUA",
        "duration": "6:35",
        "durationMinutes": 7,
        "channelName": "Strategy Literacy",
        "index": 2
      },
      {
        "videoId": "83SkMlmbxvI",
        "title": "Who Owns an Idea in the Age of AI? Responsibility and Creativity in Research",
        "url": "https://www.youtube.com/watch?v=83SkMlmbxvI",
        "duration": "18:20",
        "durationMinutes": 18,
        "channelName": "Strategy Literacy",
        "index": 3
      },
      {
        "videoId": "d5AjqenlMQY",
        "title": "The best AI tools to generate research ideas",
        "url": "https://www.youtube.com/watch?v=d5AjqenlMQY",
        "duration": "0:10",
        "durationMinutes": 1,
        "channelName": "Strategy Literacy",
        "index": 4
      },
      {
        "videoId": "EZjrId12_nw",
        "title": "Research with AI:  Which AI Tools Are Best for Generating Research Ideas?",
        "url": "https://www.youtube.com/watch?v=EZjrId12_nw",
        "duration": "16:35",
        "durationMinutes": 17,
        "channelName": "Strategy Literacy",
        "index": 5
      },
      {
        "videoId": "ZGr1U-qCGgM",
        "title": "How I Use AI to Generate Research Ideas (Step-by-Step)",
        "url": "https://www.youtube.com/watch?v=ZGr1U-qCGgM",
        "duration": "5:37",
        "durationMinutes": 6,
        "channelName": "Strategy Literacy",
        "index": 6
      }
    ]
  },
  "digital_project": {
    "playlistId": "PLO9mZ8x4h8C7F_UdQvKW685Nvz4OYN6qs",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLO9mZ8x4h8C7F_UdQvKW685Nvz4OYN6qs",
    "playlistTitle": "How to Create Slide Presentations like Leading Consulting Firms",
    "channelName": "Firm Learning",
    "totalVideos": 23,
    "videos": [
      {
        "videoId": "4gGkhZeDrzE",
        "title": "How to create Storylines for Business Presentations (Consulting and PowerPoint skills)",
        "url": "https://www.youtube.com/watch?v=4gGkhZeDrzE",
        "duration": "13:18",
        "durationMinutes": 13,
        "channelName": "Firm Learning",
        "index": 1
      },
      {
        "videoId": "MbwFt8wWilU",
        "title": "Ex-McKinsey consultant creates a Slide Presentation with you",
        "url": "https://www.youtube.com/watch?v=MbwFt8wWilU",
        "duration": "27:23",
        "durationMinutes": 27,
        "channelName": "Firm Learning",
        "index": 2
      },
      {
        "videoId": "PgOD1j2DhNg",
        "title": "MANAGEMENT CONSULTING PRESENTATION - How consulting firms create slide presentations (Ex-McKinsey)",
        "url": "https://www.youtube.com/watch?v=PgOD1j2DhNg",
        "duration": "23:41",
        "durationMinutes": 24,
        "channelName": "Firm Learning",
        "index": 3
      },
      {
        "videoId": "lIv2vDE6ENo",
        "title": "Data Visualization for Slide Presentations - Storytelling, Charts, Formatting",
        "url": "https://www.youtube.com/watch?v=lIv2vDE6ENo",
        "duration": "14:56",
        "durationMinutes": 15,
        "channelName": "Firm Learning",
        "index": 4
      },
      {
        "videoId": "YXQWfTPQoSg",
        "title": "Consulting Presentation Tips from former McKinsey Consultant",
        "url": "https://www.youtube.com/watch?v=YXQWfTPQoSg",
        "duration": "15:24",
        "durationMinutes": 15,
        "channelName": "Firm Learning",
        "index": 5
      },
      {
        "videoId": "kIMyxshyqXk",
        "title": "Effective Slide Blueprints for Business Presentations",
        "url": "https://www.youtube.com/watch?v=kIMyxshyqXk",
        "duration": "12:57",
        "durationMinutes": 13,
        "channelName": "Firm Learning",
        "index": 6
      },
      {
        "videoId": "Qv3mrOtFMzM",
        "title": "HOW CONSULTANTS MAKE SLIDES - Management consulting insights from former McKinsey consultant",
        "url": "https://www.youtube.com/watch?v=Qv3mrOtFMzM",
        "duration": "8:04",
        "durationMinutes": 8,
        "channelName": "Firm Learning",
        "index": 7
      },
      {
        "videoId": "HHjI7VWIYfw",
        "title": "AVOID SMART ARTS IN POWERPOINT - Why you should not use SmartArt in PPT and what to do instead",
        "url": "https://www.youtube.com/watch?v=HHjI7VWIYfw",
        "duration": "20:25",
        "durationMinutes": 20,
        "channelName": "Firm Learning",
        "index": 8
      },
      {
        "videoId": "oONV0mgcd5c",
        "title": "Data Storytelling – How to Turn Data into Decisions",
        "url": "https://www.youtube.com/watch?v=oONV0mgcd5c",
        "duration": "14:29",
        "durationMinutes": 14,
        "channelName": "Firm Learning",
        "index": 9
      },
      {
        "videoId": "0EKUBCCOlxc",
        "title": "Ex-McKinsey Consultant tests Claude for PowerPoint",
        "url": "https://www.youtube.com/watch?v=0EKUBCCOlxc",
        "duration": "15:04",
        "durationMinutes": 15,
        "channelName": "Firm Learning",
        "index": 10
      },
      {
        "videoId": "5l6HcKWPxu8",
        "title": "Management Consulting Presentations - How to use Icons for Slide Presentations",
        "url": "https://www.youtube.com/watch?v=5l6HcKWPxu8",
        "duration": "10:03",
        "durationMinutes": 10,
        "channelName": "Firm Learning",
        "index": 11
      },
      {
        "videoId": "VHF7RodnIoo",
        "title": "FIX YOUR TEXT BOXES - Why PowerPoint breaks your text boxes by default and how to fix it",
        "url": "https://www.youtube.com/watch?v=VHF7RodnIoo",
        "duration": "10:02",
        "durationMinutes": 10,
        "channelName": "Firm Learning",
        "index": 12
      },
      {
        "videoId": "IGk5EWE169c",
        "title": "How to write Business Documents - Situation, Complication, Solution",
        "url": "https://www.youtube.com/watch?v=IGk5EWE169c",
        "duration": "13:44",
        "durationMinutes": 14,
        "channelName": "Firm Learning",
        "index": 13
      },
      {
        "videoId": "LTMA68vBZ34",
        "title": "Consulting Slide Presentation Tips - Ex-McKinsey reviews corporate slides",
        "url": "https://www.youtube.com/watch?v=LTMA68vBZ34",
        "duration": "11:39",
        "durationMinutes": 12,
        "channelName": "Firm Learning",
        "index": 14
      },
      {
        "videoId": "Bp-yZyoFFIY",
        "title": "Create Slides like McKinsey and BCG Consultants (Step by Step Process)",
        "url": "https://www.youtube.com/watch?v=Bp-yZyoFFIY",
        "duration": "14:05",
        "durationMinutes": 14,
        "channelName": "Firm Learning",
        "index": 15
      },
      {
        "videoId": "QFkMfwqwGxQ",
        "title": "Create Charts like leading Consulting Firms - Slide Presentation Tips",
        "url": "https://www.youtube.com/watch?v=QFkMfwqwGxQ",
        "duration": "9:59",
        "durationMinutes": 10,
        "channelName": "Firm Learning",
        "index": 16
      },
      {
        "videoId": "y4eIJlVvK40",
        "title": "What is special about Consulting Presentations? | Consulting Presentation Tips",
        "url": "https://www.youtube.com/watch?v=y4eIJlVvK40",
        "duration": "9:54",
        "durationMinutes": 10,
        "channelName": "Firm Learning",
        "index": 17
      },
      {
        "videoId": "Fv5osgOM-Bg",
        "title": "Improve your Business Slide Presentations - Concept of Clotheslines",
        "url": "https://www.youtube.com/watch?v=Fv5osgOM-Bg",
        "duration": "6:48",
        "durationMinutes": 7,
        "channelName": "Firm Learning",
        "index": 18
      },
      {
        "videoId": "81_W0vzhJdw",
        "title": "How to Build Slides Like a Top Consultant (McKinsey, BCG, Bain)",
        "url": "https://www.youtube.com/watch?v=81_W0vzhJdw",
        "duration": "9:34",
        "durationMinutes": 10,
        "channelName": "Firm Learning",
        "index": 19
      },
      {
        "videoId": "UjiZvzEK2fI",
        "title": "3 Easy Tips to Perfectly Align Slides in PowerPoint",
        "url": "https://www.youtube.com/watch?v=UjiZvzEK2fI",
        "duration": "10:09",
        "durationMinutes": 10,
        "channelName": "Firm Learning",
        "index": 20
      },
      {
        "videoId": "cLHCOYzQLnw",
        "title": "AUDIENCE EXPECTATIONS FOR PRESENTATIONS - Improve your communication skills for presentations",
        "url": "https://www.youtube.com/watch?v=cLHCOYzQLnw",
        "duration": "14:46",
        "durationMinutes": 15,
        "channelName": "Firm Learning",
        "index": 21
      },
      {
        "videoId": "kYAUUtUIEmw",
        "title": "Prepare your Business Presentations - Tips from Strategy Consultant",
        "url": "https://www.youtube.com/watch?v=kYAUUtUIEmw",
        "duration": "12:20",
        "durationMinutes": 12,
        "channelName": "Firm Learning",
        "index": 22
      },
      {
        "videoId": "7XDqGYP7Yyg",
        "title": "IMPROVE YOUR MANAGEMENT PRESENTATIONS - Every slide speaks for itself (key principle for slides)",
        "url": "https://www.youtube.com/watch?v=7XDqGYP7Yyg",
        "duration": "11:21",
        "durationMinutes": 11,
        "channelName": "Firm Learning",
        "index": 23
      }
    ]
  },
  "c_programming": {
    "playlistId": "PLwAbb5jODyVmGiz9OctZTKrT32N3MzwAD",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLwAbb5jODyVmGiz9OctZTKrT32N3MzwAD",
    "playlistTitle": "\"C Language Tutorial for Beginners (with Notes & Practice Questions)\" (Apna College), ...",
    "channelName": "Apna College",
    "totalVideos": 16,
    "videos": [
      {
        "videoId": "irqbmMNs2Bo",
        "title": "C Language Tutorial for Beginners (with Notes & Practice Questions)",
        "url": "https://www.youtube.com/watch?v=irqbmMNs2Bo",
        "duration": "10:32:07",
        "durationMinutes": 632,
        "channelName": "Apna College",
        "index": 1
      },
      {
        "videoId": "YXcgD8hRHYY",
        "title": "C Programming Tutorial For Beginners: Learn C In Hindi",
        "url": "https://www.youtube.com/watch?v=YXcgD8hRHYY",
        "duration": "1:33:24",
        "durationMinutes": 93,
        "channelName": "Apna College",
        "index": 2
      },
      {
        "videoId": "M5ugY7fWydE",
        "title": "C# Full Course : C# Tutorial for Beginners",
        "url": "https://www.youtube.com/watch?v=M5ugY7fWydE",
        "duration": "8:58:36",
        "durationMinutes": 539,
        "channelName": "Derek Banas",
        "index": 3
      },
      {
        "videoId": "FpfHmAkRVK4",
        "title": "C++ A complete and modern course for beginners",
        "url": "https://www.youtube.com/watch?v=FpfHmAkRVK4",
        "duration": "10:25:10",
        "durationMinutes": 625,
        "channelName": "Hitesh Choudhary",
        "index": 4
      },
      {
        "videoId": "0QUgvfuKvWU",
        "title": "C# Fundamentals for Beginners",
        "url": "https://www.youtube.com/watch?v=0QUgvfuKvWU",
        "duration": "8:13:30",
        "durationMinutes": 494,
        "channelName": "Microsoft Developer",
        "index": 5
      },
      {
        "videoId": "azcrPFhaY9k",
        "title": "How To Think Like A Programmer",
        "url": "https://www.youtube.com/watch?v=azcrPFhaY9k",
        "duration": "1:00:07",
        "durationMinutes": 60,
        "channelName": "Coding Tech",
        "index": 6
      },
      {
        "videoId": "9xCskNFVt2c",
        "title": "Install & Configure VS Code With C Compiler: C Tutorial In Hindi #3",
        "url": "https://www.youtube.com/watch?v=9xCskNFVt2c",
        "duration": "20:57",
        "durationMinutes": 21,
        "channelName": "Apna College",
        "index": 7
      },
      {
        "videoId": "V4Wwuu05_t4",
        "title": "Operators In C: C Tutorial In Hindi #7",
        "url": "https://www.youtube.com/watch?v=V4Wwuu05_t4",
        "duration": "28:38",
        "durationMinutes": 29,
        "channelName": "Apna College",
        "index": 8
      },
      {
        "videoId": "5SIBB589fAg",
        "title": "Basic Structure of C Program in Hindi: C Tutorial In Hindi #4",
        "url": "https://www.youtube.com/watch?v=5SIBB589fAg",
        "duration": "16:45",
        "durationMinutes": 17,
        "channelName": "Apna College",
        "index": 9
      },
      {
        "videoId": "kI6YZA9ZL6c",
        "title": "How I would learn to code (If I could start over)",
        "url": "https://www.youtube.com/watch?v=kI6YZA9ZL6c",
        "duration": "13:14",
        "durationMinutes": 13,
        "channelName": "CodeWithHarry",
        "index": 10
      },
      {
        "videoId": "mMv6OSuitWw",
        "title": "Python 101: Learn the 5 Must-Know Concepts",
        "url": "https://www.youtube.com/watch?v=mMv6OSuitWw",
        "duration": "20:00",
        "durationMinutes": 20,
        "channelName": "Tech With Tim",
        "index": 11
      },
      {
        "videoId": "PrVOM7M5nEY",
        "title": "Basic Syntax Of A C Program: C Tutorial In Hindi #5",
        "url": "https://www.youtube.com/watch?v=PrVOM7M5nEY",
        "duration": "11:04",
        "durationMinutes": 11,
        "channelName": "Apna College",
        "index": 12
      },
      {
        "videoId": "_uQrJ0TkZlc",
        "title": "Python Full Course for Beginners",
        "url": "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
        "duration": "6:14:07",
        "durationMinutes": 374,
        "channelName": "Programming with Mosh",
        "index": 13
      },
      {
        "videoId": "XETsCR2bXJI",
        "title": "C Format Specifiers and Escape Sequences With Examples : C Tutorial In Hindi #9",
        "url": "https://www.youtube.com/watch?v=XETsCR2bXJI",
        "duration": "23:22",
        "durationMinutes": 23,
        "channelName": "Apna College",
        "index": 14
      },
      {
        "videoId": "EcUGDTs4RyY",
        "title": "Variables & Data Types In C: C Tutorial In Hindi #6",
        "url": "https://www.youtube.com/watch?v=EcUGDTs4RyY",
        "duration": "20:01",
        "durationMinutes": 20,
        "channelName": "Apna College",
        "index": 15
      },
      {
        "videoId": "JJkWemM03Lg",
        "title": "Algorithms Explained for Beginners - How I Wish I Was Taught",
        "url": "https://www.youtube.com/watch?v=JJkWemM03Lg",
        "duration": "17:38",
        "durationMinutes": 18,
        "channelName": "Internet Made Coder",
        "index": 16
      }
    ]
  },
  "linux_fundamentals": {
    "playlistId": "PLT98CRl2KxKHaKA9-4_I38sLzK134p4GJ",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLT98CRl2KxKHaKA9-4_I38sLzK134p4GJ",
    "playlistTitle": "Linux Commands for Beginners",
    "channelName": "Learn Linux TV",
    "totalVideos": 25,
    "videos": [
      {
        "videoId": "lvSoxOMg5_c",
        "title": "Linux Commands for Beginners 01 - Introduction",
        "url": "https://www.youtube.com/watch?v=lvSoxOMg5_c",
        "duration": "2:31",
        "durationMinutes": 3,
        "channelName": "Learn Linux TV",
        "index": 1
      },
      {
        "videoId": "MxDvzSTl-xI",
        "title": "Linux Commands for Beginners 02 - Setting up a Cloud Instance",
        "url": "https://www.youtube.com/watch?v=MxDvzSTl-xI",
        "duration": "7:25",
        "durationMinutes": 7,
        "channelName": "Learn Linux TV",
        "index": 2
      },
      {
        "videoId": "yT3RXGdoX5E",
        "title": "Linux Commands for Beginners 03 - Setting up a Virtualbox Virtual Machine",
        "url": "https://www.youtube.com/watch?v=yT3RXGdoX5E",
        "duration": "12:57",
        "durationMinutes": 13,
        "channelName": "Learn Linux TV",
        "index": 3
      },
      {
        "videoId": "MnY0K-3_Fjk",
        "title": "Linux Commands for Beginners 04 - Navigating the Filesystem",
        "url": "https://www.youtube.com/watch?v=MnY0K-3_Fjk",
        "duration": "18:09",
        "durationMinutes": 18,
        "channelName": "Learn Linux TV",
        "index": 4
      },
      {
        "videoId": "T20jXu7rDCA",
        "title": "Linux Commands for Beginners 05 - Basic File Editing",
        "url": "https://www.youtube.com/watch?v=T20jXu7rDCA",
        "duration": "15:53",
        "durationMinutes": 16,
        "channelName": "Learn Linux TV",
        "index": 5
      },
      {
        "videoId": "cSBYvSA9rDM",
        "title": "Linux Commands for Beginners 06 - Moving and Renaming Files",
        "url": "https://www.youtube.com/watch?v=cSBYvSA9rDM",
        "duration": "10:20",
        "durationMinutes": 10,
        "channelName": "Learn Linux TV",
        "index": 6
      },
      {
        "videoId": "esNITi0RkPE",
        "title": "Linux Commands for Beginners 07 - The Bash Configuration File",
        "url": "https://www.youtube.com/watch?v=esNITi0RkPE",
        "duration": "11:24",
        "durationMinutes": 11,
        "channelName": "Learn Linux TV",
        "index": 7
      },
      {
        "videoId": "ehKAIWJWI8Y",
        "title": "Linux Commands for Beginners 08 - Command Aliases",
        "url": "https://www.youtube.com/watch?v=ehKAIWJWI8Y",
        "duration": "11:47",
        "durationMinutes": 12,
        "channelName": "Learn Linux TV",
        "index": 8
      },
      {
        "videoId": "T269zebUSj8",
        "title": "Linux Commands for Beginners 09 - Understanding Permissions",
        "url": "https://www.youtube.com/watch?v=T269zebUSj8",
        "duration": "16:54",
        "durationMinutes": 17,
        "channelName": "Learn Linux TV",
        "index": 9
      },
      {
        "videoId": "kyt1xAlXITE",
        "title": "Linux Commands for Beginners 10 - Checking Resource Usage",
        "url": "https://www.youtube.com/watch?v=kyt1xAlXITE",
        "duration": "20:19",
        "durationMinutes": 20,
        "channelName": "Learn Linux TV",
        "index": 10
      },
      {
        "videoId": "yxc2ntmH9xY",
        "title": "Linux Commands for Beginners 11 - Intro to Package Management on Debian-based Distributions",
        "url": "https://www.youtube.com/watch?v=yxc2ntmH9xY",
        "duration": "19:24",
        "durationMinutes": 19,
        "channelName": "Learn Linux TV",
        "index": 11
      },
      {
        "videoId": "ZhW6mzzyqlM",
        "title": "Linux Commands for Beginners 12 - Managing systemd Units",
        "url": "https://www.youtube.com/watch?v=ZhW6mzzyqlM",
        "duration": "11:06",
        "durationMinutes": 11,
        "channelName": "Learn Linux TV",
        "index": 12
      },
      {
        "videoId": "Ei276TjyxCA",
        "title": "Linux Commands for Beginners 13 - Viewing Logs",
        "url": "https://www.youtube.com/watch?v=Ei276TjyxCA",
        "duration": "12:03",
        "durationMinutes": 12,
        "channelName": "Learn Linux TV",
        "index": 13
      },
      {
        "videoId": "DmdyxEJdt3k",
        "title": "Linux Commands for Beginners 14 - Managing Users",
        "url": "https://www.youtube.com/watch?v=DmdyxEJdt3k",
        "duration": "17:48",
        "durationMinutes": 18,
        "channelName": "Learn Linux TV",
        "index": 14
      },
      {
        "videoId": "U7ODlrzF41s",
        "title": "Linux Commands for Beginners 15 - Bash History",
        "url": "https://www.youtube.com/watch?v=U7ODlrzF41s",
        "duration": "9:28",
        "durationMinutes": 9,
        "channelName": "Learn Linux TV",
        "index": 15
      },
      {
        "videoId": "NUjpOLlYv7Q",
        "title": "Linux Commands for Beginners 16 - Output Redirection",
        "url": "https://www.youtube.com/watch?v=NUjpOLlYv7Q",
        "duration": "15:18",
        "durationMinutes": 15,
        "channelName": "Learn Linux TV",
        "index": 16
      },
      {
        "videoId": "RBKXY14VK8c",
        "title": "Linux Commands for Beginners 17 - Streams",
        "url": "https://www.youtube.com/watch?v=RBKXY14VK8c",
        "duration": "14:32",
        "durationMinutes": 15,
        "channelName": "Learn Linux TV",
        "index": 17
      },
      {
        "videoId": "qtcRpEHHuJI",
        "title": "Linux Commands for Beginners 18 - Variables",
        "url": "https://www.youtube.com/watch?v=qtcRpEHHuJI",
        "duration": "11:05",
        "durationMinutes": 11,
        "channelName": "Learn Linux TV",
        "index": 18
      },
      {
        "videoId": "zmlNuMKJSkc",
        "title": "Linux Commands for Beginners 19 - The find Command",
        "url": "https://www.youtube.com/watch?v=zmlNuMKJSkc",
        "duration": "15:55",
        "durationMinutes": 16,
        "channelName": "Learn Linux TV",
        "index": 19
      },
      {
        "videoId": "-mvcOpMBlfs",
        "title": "Linux commands for Beginners 20 - Package Management on Fedora and CentOS (dnf and yum)",
        "url": "https://www.youtube.com/watch?v=-mvcOpMBlfs",
        "duration": "15:03",
        "durationMinutes": 15,
        "channelName": "Learn Linux TV",
        "index": 20
      },
      {
        "videoId": "0SGGCklKa1U",
        "title": "Linux Commands for Beginners 21 - Changing Permissions Numerically",
        "url": "https://www.youtube.com/watch?v=0SGGCklKa1U",
        "duration": "11:17",
        "durationMinutes": 11,
        "channelName": "Learn Linux TV",
        "index": 21
      },
      {
        "videoId": "7OQYlLh0srY",
        "title": "Linux Commands for Beginners 22 - Remote Management with OpenSSH",
        "url": "https://www.youtube.com/watch?v=7OQYlLh0srY",
        "duration": "16:54",
        "durationMinutes": 17,
        "channelName": "Learn Linux TV",
        "index": 22
      },
      {
        "videoId": "gGe1cNgfHwE",
        "title": "Linux Commands for Beginners 23 - Transferring Files with scp",
        "url": "https://www.youtube.com/watch?v=gGe1cNgfHwE",
        "duration": "9:57",
        "durationMinutes": 10,
        "channelName": "Learn Linux TV",
        "index": 23
      },
      {
        "videoId": "lwQIZzoqJTU",
        "title": "Linux Commands for Beginners 24 - Transferring Files with rsync",
        "url": "https://www.youtube.com/watch?v=lwQIZzoqJTU",
        "duration": "19:56",
        "durationMinutes": 20,
        "channelName": "Learn Linux TV",
        "index": 24
      },
      {
        "videoId": "FvdlwyMwrzg",
        "title": "Easily Install Docker on Linux and Run Your First Container",
        "url": "https://www.youtube.com/watch?v=FvdlwyMwrzg",
        "duration": "16:28",
        "durationMinutes": 16,
        "channelName": "Learn Linux TV",
        "index": 25
      }
    ]
  },
  "html_css": {
    "playlistId": "PLWKjhJtqVAbnSe1qUNMG7AbPmjIG54u88",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLWKjhJtqVAbnSe1qUNMG7AbPmjIG54u88",
    "playlistTitle": "HTML and CSS Tutorials",
    "channelName": "freeCodeCamp.org",
    "totalVideos": 10,
    "videos": [
      {
        "videoId": "kUMe1FH4CHE",
        "title": "Learn HTML – Full Tutorial for Beginners",
        "url": "https://www.youtube.com/watch?v=kUMe1FH4CHE",
        "duration": "4:07:30",
        "durationMinutes": 248,
        "channelName": "freeCodeCamp.org",
        "index": 1
      },
      {
        "videoId": "a_iQb1lnAEQ",
        "title": "Learn HTML & CSS – Full Course for Beginners",
        "url": "https://www.youtube.com/watch?v=a_iQb1lnAEQ",
        "duration": "5:21:44",
        "durationMinutes": 322,
        "channelName": "freeCodeCamp.org",
        "index": 2
      },
      {
        "videoId": "1Rs2ND1ryYc",
        "title": "CSS Tutorial - Zero to Hero (Complete Course)",
        "url": "https://www.youtube.com/watch?v=1Rs2ND1ryYc",
        "duration": "6:18:38",
        "durationMinutes": 379,
        "channelName": "freeCodeCamp.org",
        "index": 3
      },
      {
        "videoId": "SR5GxoFhIAU",
        "title": "HTML / CSS Tutorial – Create an Order Summary Component",
        "url": "https://www.youtube.com/watch?v=SR5GxoFhIAU",
        "duration": "1:41:55",
        "durationMinutes": 102,
        "channelName": "freeCodeCamp.org",
        "index": 4
      },
      {
        "videoId": "zJSY8tbf_ys",
        "title": "Frontend Web Development Bootcamp Course (JavaScript, HTML, CSS)",
        "url": "https://www.youtube.com/watch?v=zJSY8tbf_ys",
        "duration": "21:14:42",
        "durationMinutes": 1275,
        "channelName": "freeCodeCamp.org",
        "index": 5
      },
      {
        "videoId": "OXGznpKZ_sA",
        "title": "CSS Tutorial – Full Course for Beginners",
        "url": "https://www.youtube.com/watch?v=OXGznpKZ_sA",
        "duration": "11:08:10",
        "durationMinutes": 668,
        "channelName": "freeCodeCamp.org",
        "index": 6
      },
      {
        "videoId": "GDGejH3SDNQ",
        "title": "HTML & Coding Introduction – Course for Beginners",
        "url": "https://www.youtube.com/watch?v=GDGejH3SDNQ",
        "duration": "2:04:06",
        "durationMinutes": 124,
        "channelName": "freeCodeCamp.org",
        "index": 7
      },
      {
        "videoId": "nu_pCVPKzTk",
        "title": "Full Stack Web Development for Beginners (Full Course on HTML, CSS, JavaScript, Node.js, MongoDB)",
        "url": "https://www.youtube.com/watch?v=nu_pCVPKzTk",
        "duration": "7:29:12",
        "durationMinutes": 449,
        "channelName": "freeCodeCamp.org",
        "index": 8
      },
      {
        "videoId": "916GWv2Qs08",
        "title": "HTML Tutorial - Website Crash Course for Beginners",
        "url": "https://www.youtube.com/watch?v=916GWv2Qs08",
        "duration": "45:20",
        "durationMinutes": 45,
        "channelName": "freeCodeCamp.org",
        "index": 9
      },
      {
        "videoId": "mU6anWqZJcc",
        "title": "Learn HTML5 and CSS3 From Scratch - Full Course",
        "url": "https://www.youtube.com/watch?v=mU6anWqZJcc",
        "duration": "11:30:53",
        "durationMinutes": 691,
        "channelName": "freeCodeCamp.org",
        "index": 10
      }
    ]
  },
  "java_programming": {
    "playlistId": "PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLfqMhTWNBTe3LtFWcvwpqTkUSlB32kJop",
    "playlistTitle": "Java & DSA in 30 days : Course for Placement",
    "channelName": "Apna College",
    "totalVideos": 39,
    "videos": [
      {
        "videoId": "yRpLlJmRo2w",
        "title": "Introduction to Java Language | Lecture 1 | Complete Placement Course",
        "url": "https://www.youtube.com/watch?v=yRpLlJmRo2w",
        "duration": "18:46",
        "durationMinutes": 19,
        "channelName": "Apna College",
        "index": 1
      },
      {
        "videoId": "LusTv0RlnSU",
        "title": "Variables in Java | Input Output | Complete Placement Course | Lecture 2",
        "url": "https://www.youtube.com/watch?v=LusTv0RlnSU",
        "duration": "42:36",
        "durationMinutes": 43,
        "channelName": "Apna College",
        "index": 2
      },
      {
        "videoId": "I5srDu75h_M",
        "title": "Conditional Statements | If-else, Switch Break | Complete Java Placement Course | Lecture 3",
        "url": "https://www.youtube.com/watch?v=I5srDu75h_M",
        "duration": "25:08",
        "durationMinutes": 25,
        "channelName": "Apna College",
        "index": 3
      },
      {
        "videoId": "0r1SfRoLuzU",
        "title": "Loops in Java | Java Placement Full Course | Lecture 4",
        "url": "https://www.youtube.com/watch?v=0r1SfRoLuzU",
        "duration": "29:33",
        "durationMinutes": 30,
        "channelName": "Apna College",
        "index": 4
      },
      {
        "videoId": "GjHNGM7KN3w",
        "title": "9 Best Patterns Questions In Java (for Beginners) | Java Placement Course | Lecture 5",
        "url": "https://www.youtube.com/watch?v=GjHNGM7KN3w",
        "duration": "58:25",
        "durationMinutes": 58,
        "channelName": "Apna College",
        "index": 5
      },
      {
        "videoId": "Dr4PpNa7AYo",
        "title": "Advanced Pattern Questions | Java | Complete Placement Course - Lecture 6",
        "url": "https://www.youtube.com/watch?v=Dr4PpNa7AYo",
        "duration": "39:05",
        "durationMinutes": 39,
        "channelName": "Apna College",
        "index": 6
      },
      {
        "videoId": "qcSz4ef9UHA",
        "title": "Functions & Methods | Java  Complete Placement Course | Lecture 7",
        "url": "https://www.youtube.com/watch?v=qcSz4ef9UHA",
        "duration": "26:49",
        "durationMinutes": 27,
        "channelName": "Apna College",
        "index": 7
      },
      {
        "videoId": "pFPZ83mgH00",
        "title": "Functions in Java | Practice Questions | Complete Placement Course | Lecture 8",
        "url": "https://www.youtube.com/watch?v=pFPZ83mgH00",
        "duration": "1:33",
        "durationMinutes": 2,
        "channelName": "Apna College",
        "index": 8
      },
      {
        "videoId": "bQssdSrSGNE",
        "title": "Basics of Time Complexity and Space Complexity | Java | Complete Placement Course | Lecture 9",
        "url": "https://www.youtube.com/watch?v=bQssdSrSGNE",
        "duration": "21:55",
        "durationMinutes": 22,
        "channelName": "Apna College",
        "index": 9
      },
      {
        "videoId": "NTHVTY6w2Co",
        "title": "Arrays Introduction | Java Complete Placement Course | Lecture 10",
        "url": "https://www.youtube.com/watch?v=NTHVTY6w2Co",
        "duration": "25:44",
        "durationMinutes": 26,
        "channelName": "Apna College",
        "index": 10
      },
      {
        "videoId": "18Zt5I4S45o",
        "title": "2D Arrays | Java Complete Placement Course | Lecture 11",
        "url": "https://www.youtube.com/watch?v=18Zt5I4S45o",
        "duration": "19:53",
        "durationMinutes": 20,
        "channelName": "Apna College",
        "index": 11
      },
      {
        "videoId": "vCRD36bG8xQ",
        "title": "Strings | Lecture 12 | Java Placement Series",
        "url": "https://www.youtube.com/watch?v=vCRD36bG8xQ",
        "duration": "26:07",
        "durationMinutes": 26,
        "channelName": "Apna College",
        "index": 12
      },
      {
        "videoId": "ZLDwskEhIFg",
        "title": "String Builder | Java Placement Course Lecture 13",
        "url": "https://www.youtube.com/watch?v=ZLDwskEhIFg",
        "duration": "24:31",
        "durationMinutes": 25,
        "channelName": "Apna College",
        "index": 13
      },
      {
        "videoId": "Oud4alVQU4s",
        "title": "Operators & Binary Number System | Java Lecture 14",
        "url": "https://www.youtube.com/watch?v=Oud4alVQU4s",
        "duration": "36:18",
        "durationMinutes": 36,
        "channelName": "Apna College",
        "index": 14
      },
      {
        "videoId": "OSoO8eCEEC8",
        "title": "Bit Manipulation | Java Placement Course | Lecture 15",
        "url": "https://www.youtube.com/watch?v=OSoO8eCEEC8",
        "duration": "26:38",
        "durationMinutes": 27,
        "channelName": "Apna College",
        "index": 15
      },
      {
        "videoId": "PkJIc5tBRUE",
        "title": "Sorting in Java | Bubble Sort, Selection Sort & Insertion Sort | Java Placement Course",
        "url": "https://www.youtube.com/watch?v=PkJIc5tBRUE",
        "duration": "33:29",
        "durationMinutes": 33,
        "channelName": "Apna College",
        "index": 16
      },
      {
        "videoId": "5Boqfjissv0",
        "title": "Recursion in One Shot | Theory + Question Practice + Code | Level 1 - Easy",
        "url": "https://www.youtube.com/watch?v=5Boqfjissv0",
        "duration": "1:25:04",
        "durationMinutes": 85,
        "channelName": "Apna College",
        "index": 17
      },
      {
        "videoId": "u-HgzgYe8KA",
        "title": "Recursion in One Shot | 9 Best Problems",
        "url": "https://www.youtube.com/watch?v=u-HgzgYe8KA",
        "duration": "1:37:05",
        "durationMinutes": 97,
        "channelName": "Apna College",
        "index": 18
      },
      {
        "videoId": "xZykmhcWGuY",
        "title": "Recursion One Shot - Advanced Level Questions | Placement (Tech)",
        "url": "https://www.youtube.com/watch?v=xZykmhcWGuY",
        "duration": "50:26",
        "durationMinutes": 50,
        "channelName": "Apna College",
        "index": 19
      },
      {
        "videoId": "bRs6E_SL2Tk",
        "title": "Backtracking | N Queens Problem | Permutations |  The Java Placement Course | Apna College |",
        "url": "https://www.youtube.com/watch?v=bRs6E_SL2Tk",
        "duration": "46:33",
        "durationMinutes": 47,
        "channelName": "Apna College",
        "index": 20
      },
      {
        "videoId": "tRj4VlVTat8",
        "title": "Java Sudoku Solver | Backtracking | Java Placement Course",
        "url": "https://www.youtube.com/watch?v=tRj4VlVTat8",
        "duration": "25:43",
        "durationMinutes": 26,
        "channelName": "Apna College",
        "index": 21
      },
      {
        "videoId": "unxAnJBy12Q",
        "title": "Merge Sort | For Beginners | Java Placement Course",
        "url": "https://www.youtube.com/watch?v=unxAnJBy12Q",
        "duration": "21:25",
        "durationMinutes": 21,
        "channelName": "Apna College",
        "index": 22
      },
      {
        "videoId": "QXum8HQd_l4",
        "title": "Quick Sort For Beginners | Java Placement Course | @ApnaCollegeOfficial",
        "url": "https://www.youtube.com/watch?v=QXum8HQd_l4",
        "duration": "23:30",
        "durationMinutes": 24,
        "channelName": "Apna College",
        "index": 23
      },
      {
        "videoId": "bSrm9RXwBaI",
        "title": "Java OOPs in One Shot | Object Oriented Programming | Java Language | Placement Course",
        "url": "https://www.youtube.com/watch?v=bSrm9RXwBaI",
        "duration": "1:06:27",
        "durationMinutes": 66,
        "channelName": "Apna College",
        "index": 24
      },
      {
        "videoId": "liFyhzZl9uw",
        "title": "ArrayList In Java + Notes | Java Placement Course",
        "url": "https://www.youtube.com/watch?v=liFyhzZl9uw",
        "duration": "17:13",
        "durationMinutes": 17,
        "channelName": "Apna College",
        "index": 25
      },
      {
        "videoId": "VphowcSkBX4",
        "title": "Java Collections Framework | Java Placement Course",
        "url": "https://www.youtube.com/watch?v=VphowcSkBX4",
        "duration": "17:53",
        "durationMinutes": 18,
        "channelName": "Apna College",
        "index": 26
      },
      {
        "videoId": "oAja8-Ulz6o",
        "title": "Introduction to Linked List | Data Structures & Algorithms | Java Placement Course",
        "url": "https://www.youtube.com/watch?v=oAja8-Ulz6o",
        "duration": "48:50",
        "durationMinutes": 49,
        "channelName": "Apna College",
        "index": 27
      },
      {
        "videoId": "t7YaoQOFXzk",
        "title": "How to Reverse a Linked List? | Iterative + Recursive | Java Placement Course",
        "url": "https://www.youtube.com/watch?v=t7YaoQOFXzk",
        "duration": "20:23",
        "durationMinutes": 20,
        "channelName": "Apna College",
        "index": 28
      },
      {
        "videoId": "cL4gHVuFOvk",
        "title": "Most IMPORTANT Linked List Questions for Placements | Java Full Course",
        "url": "https://www.youtube.com/watch?v=cL4gHVuFOvk",
        "duration": "45:20",
        "durationMinutes": 45,
        "channelName": "Apna College",
        "index": 29
      },
      {
        "videoId": "7m1DMYAbdiY",
        "title": "Stack Data Structure in One Video | Java Placement Course",
        "url": "https://www.youtube.com/watch?v=7m1DMYAbdiY",
        "duration": "36:45",
        "durationMinutes": 37,
        "channelName": "Apna College",
        "index": 30
      },
      {
        "videoId": "va_6RmSrKCg",
        "title": "Complete Queue Data Structure | in One Shot | Java Placement Course",
        "url": "https://www.youtube.com/watch?v=va_6RmSrKCg",
        "duration": "45:50",
        "durationMinutes": 46,
        "channelName": "Apna College",
        "index": 31
      },
      {
        "videoId": "-DzowlcaUmE",
        "title": "Binary Tree in Data Structures | All about Binary Tree | DSA Course",
        "url": "https://www.youtube.com/watch?v=-DzowlcaUmE",
        "duration": "1:22:13",
        "durationMinutes": 82,
        "channelName": "Apna College",
        "index": 32
      },
      {
        "videoId": "qAeitQWjNNg",
        "title": "Binary Search Trees | BST in One Video | Java Placement Course | Data Structures & Algorithms",
        "url": "https://www.youtube.com/watch?v=qAeitQWjNNg",
        "duration": "1:09:16",
        "durationMinutes": 69,
        "channelName": "Apna College",
        "index": 33
      },
      {
        "videoId": "eJiGN1h8XzM",
        "title": "HashSet in Java | Hashing | Java Placement Course | Data Structures & Algorithms",
        "url": "https://www.youtube.com/watch?v=eJiGN1h8XzM",
        "duration": "20:48",
        "durationMinutes": 21,
        "channelName": "Apna College",
        "index": 34
      },
      {
        "videoId": "WeF3_nk-UqY",
        "title": "HashMap in Java | Hashing | Java Placement Course | Data Structures & Algorithms",
        "url": "https://www.youtube.com/watch?v=WeF3_nk-UqY",
        "duration": "24:10",
        "durationMinutes": 24,
        "channelName": "Apna College",
        "index": 35
      },
      {
        "videoId": "KDZ_IXvpMG4",
        "title": "HashMap Implementation in Java | HashMap | Java with DSA",
        "url": "https://www.youtube.com/watch?v=KDZ_IXvpMG4",
        "duration": "58:19",
        "durationMinutes": 58,
        "channelName": "Apna College",
        "index": 36
      },
      {
        "videoId": "rTRcntABSZ4",
        "title": "Hashing in Java | One Shot | 5 Best Questions",
        "url": "https://www.youtube.com/watch?v=rTRcntABSZ4",
        "duration": "1:37:33",
        "durationMinutes": 98,
        "channelName": "Apna College",
        "index": 37
      },
      {
        "videoId": "m9zawMC6QAI",
        "title": "Trie Data Structure | Java DSA Course",
        "url": "https://www.youtube.com/watch?v=m9zawMC6QAI",
        "duration": "2:16:35",
        "durationMinutes": 137,
        "channelName": "Apna College",
        "index": 38
      },
      {
        "videoId": "59fUtYYz7ZU",
        "title": "Graph Data Structure | Tutorial for Graphs in Data Structures",
        "url": "https://www.youtube.com/watch?v=59fUtYYz7ZU",
        "duration": "6:44:00",
        "durationMinutes": 404,
        "channelName": "Apna College",
        "index": 39
      }
    ]
  },
  "javascript": {
    "playlistId": "PLGjplNEQ1it_oTvuLRNqXfz_v_0pq6unW",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLGjplNEQ1it_oTvuLRNqXfz_v_0pq6unW",
    "playlistTitle": "JavaScript Full Course (2025-26) - Beginners to Pro",
    "channelName": "Shradha Khapra",
    "totalVideos": 14,
    "videos": [
      {
        "videoId": "ajdRvxDWH4w",
        "title": "JavaScript Full Course ❤️ | Variables & Data Types | Lecture 1",
        "url": "https://www.youtube.com/watch?v=ajdRvxDWH4w",
        "duration": "1:21:11",
        "durationMinutes": 81,
        "channelName": "Shradha Khapra",
        "index": 1
      },
      {
        "videoId": "Zg4-uSjxosE",
        "title": "Lecture 2 : Operators and Conditional Statements | JavaScript Full Course",
        "url": "https://www.youtube.com/watch?v=Zg4-uSjxosE",
        "duration": "1:16:47",
        "durationMinutes": 77,
        "channelName": "Shradha Khapra",
        "index": 2
      },
      {
        "videoId": "UmRtFFSDSFo",
        "title": "Lecture 3: Loops and Strings | JavaScript Full Course",
        "url": "https://www.youtube.com/watch?v=UmRtFFSDSFo",
        "duration": "1:21:09",
        "durationMinutes": 81,
        "channelName": "Shradha Khapra",
        "index": 3
      },
      {
        "videoId": "gFWhbjzowrM",
        "title": "Lecture 4: Arrays | JavaScript Full Course",
        "url": "https://www.youtube.com/watch?v=gFWhbjzowrM",
        "duration": "1:00:26",
        "durationMinutes": 60,
        "channelName": "Shradha Khapra",
        "index": 4
      },
      {
        "videoId": "P0XMXqDGttU",
        "title": "Lecture 5: Functions & Methods | JavaScript Full Course",
        "url": "https://www.youtube.com/watch?v=P0XMXqDGttU",
        "duration": "1:09:10",
        "durationMinutes": 69,
        "channelName": "Shradha Khapra",
        "index": 5
      },
      {
        "videoId": "7zcXPCt8Ck0",
        "title": "Lecture 6 : DOM - Document Object Model | JavaScript Full Course | Part 1",
        "url": "https://www.youtube.com/watch?v=7zcXPCt8Ck0",
        "duration": "1:22:31",
        "durationMinutes": 83,
        "channelName": "Shradha Khapra",
        "index": 6
      },
      {
        "videoId": "fXAGTOZ25H8",
        "title": "Lecture 7 : DOM (Part 2) | Document Object Model | JavaScript Full Course",
        "url": "https://www.youtube.com/watch?v=fXAGTOZ25H8",
        "duration": "27:56",
        "durationMinutes": 28,
        "channelName": "Shradha Khapra",
        "index": 7
      },
      {
        "videoId": "_i-uLJAh79U",
        "title": "Lecture 8 : Events in JavaScript | JavaScript Full Course",
        "url": "https://www.youtube.com/watch?v=_i-uLJAh79U",
        "duration": "33:12",
        "durationMinutes": 33,
        "channelName": "Shradha Khapra",
        "index": 8
      },
      {
        "videoId": "3rlEe1sP6N4",
        "title": "Imp Update : JavaScript YouTube Course | Shradha Ma'am",
        "url": "https://www.youtube.com/watch?v=3rlEe1sP6N4",
        "duration": "1:08",
        "durationMinutes": 1,
        "channelName": "Shradha Khapra",
        "index": 9
      },
      {
        "videoId": "SqrppLEljkY",
        "title": "Lecture 9 : Tic Tac Toe Game in JavaScript | JS Project | JavaScript Full Course",
        "url": "https://www.youtube.com/watch?v=SqrppLEljkY",
        "duration": "53:35",
        "durationMinutes": 54,
        "channelName": "Shradha Khapra",
        "index": 10
      },
      {
        "videoId": "_V33HCZWLDQ",
        "title": "Lecture 10 : MiniProject - Stone, Paper & Scissors Game | JavaScript Full Course",
        "url": "https://www.youtube.com/watch?v=_V33HCZWLDQ",
        "duration": "47:06",
        "durationMinutes": 47,
        "channelName": "Shradha Khapra",
        "index": 11
      },
      {
        "videoId": "N-O4w6PynGY",
        "title": "Lecture 11 : Classes & Objects | JavaScript Full Course",
        "url": "https://www.youtube.com/watch?v=N-O4w6PynGY",
        "duration": "1:00:43",
        "durationMinutes": 61,
        "channelName": "Shradha Khapra",
        "index": 12
      },
      {
        "videoId": "d3jXofmQm44",
        "title": "Lecture 12 : Callbacks, Promises & Async Await | JavaScript Full Course",
        "url": "https://www.youtube.com/watch?v=d3jXofmQm44",
        "duration": "1:23:55",
        "durationMinutes": 84,
        "channelName": "Shradha Khapra",
        "index": 13
      },
      {
        "videoId": "CyGodpqcid4",
        "title": "Last Lecture : Fetch API with Project | JavaScript Full Course",
        "url": "https://www.youtube.com/watch?v=CyGodpqcid4",
        "duration": "1:17:15",
        "durationMinutes": 77,
        "channelName": "Shradha Khapra",
        "index": 14
      }
    ]
  },
  "git_github": {
    "playlistId": "PLUaB-1hjhk8GkHlfKaCJZsF-JFOqkpS29",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLUaB-1hjhk8GkHlfKaCJZsF-JFOqkpS29",
    "playlistTitle": "Git and GitHub for Beginners",
    "channelName": "Alex The Analyst",
    "totalVideos": 7,
    "videos": [
      {
        "videoId": "QzvA7r-WndM",
        "title": "What is Git and GitHub?",
        "url": "https://www.youtube.com/watch?v=QzvA7r-WndM",
        "duration": "8:32",
        "durationMinutes": 9,
        "channelName": "Alex The Analyst",
        "index": 1
      },
      {
        "videoId": "wDRoduig_98",
        "title": "Installing and Setting up Git and GitHub",
        "url": "https://www.youtube.com/watch?v=wDRoduig_98",
        "duration": "7:14",
        "durationMinutes": 7,
        "channelName": "Alex The Analyst",
        "index": 2
      },
      {
        "videoId": "SwtL-6w-B5c",
        "title": "Basics of Git and using VS Code with Git",
        "url": "https://www.youtube.com/watch?v=SwtL-6w-B5c",
        "duration": "16:04",
        "durationMinutes": 16,
        "channelName": "Alex The Analyst",
        "index": 3
      },
      {
        "videoId": "zouVqtlHRHw",
        "title": "Reverting Back to a Previous Commit in Git",
        "url": "https://www.youtube.com/watch?v=zouVqtlHRHw",
        "duration": "7:11",
        "durationMinutes": 7,
        "channelName": "Alex The Analyst",
        "index": 4
      },
      {
        "videoId": "_uKv_vxu398",
        "title": "Branching and Merging in Git",
        "url": "https://www.youtube.com/watch?v=_uKv_vxu398",
        "duration": "6:01",
        "durationMinutes": 6,
        "channelName": "Alex The Analyst",
        "index": 5
      },
      {
        "videoId": "KhORHy58Q-s",
        "title": "Connecting Git to GitHub",
        "url": "https://www.youtube.com/watch?v=KhORHy58Q-s",
        "duration": "3:06",
        "durationMinutes": 3,
        "channelName": "Alex The Analyst",
        "index": 6
      },
      {
        "videoId": "usTbqD3BmyU",
        "title": "Working with Git and GitHub Together",
        "url": "https://www.youtube.com/watch?v=usTbqD3BmyU",
        "duration": "11:11",
        "durationMinutes": 11,
        "channelName": "Alex The Analyst",
        "index": 7
      }
    ]
  },
  "dsa": {
    "playlistId": "PLDV1Zeh2NRsB6SWUrDFW2RmDotAfPbeHu",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLDV1Zeh2NRsB6SWUrDFW2RmDotAfPbeHu",
    "playlistTitle": "Data structures playlist",
    "channelName": "WilliamFiset",
    "totalVideos": 55,
    "videos": [
      {
        "videoId": "Qmt0QwzEmh0",
        "title": "Data structures introduction",
        "url": "https://www.youtube.com/watch?v=Qmt0QwzEmh0",
        "duration": "2:24",
        "durationMinutes": 2,
        "channelName": "WilliamFiset",
        "index": 1
      },
      {
        "videoId": "2USMAwcRWHE",
        "title": "Abstract data types",
        "url": "https://www.youtube.com/watch?v=2USMAwcRWHE",
        "duration": "4:48",
        "durationMinutes": 5,
        "channelName": "WilliamFiset",
        "index": 2
      },
      {
        "videoId": "zUUkiEllHG0",
        "title": "Introduction to Big-O",
        "url": "https://www.youtube.com/watch?v=zUUkiEllHG0",
        "duration": "12:40",
        "durationMinutes": 13,
        "channelName": "WilliamFiset",
        "index": 3
      },
      {
        "videoId": "PEnFFiQe1pM",
        "title": "Dynamic and Static Arrays",
        "url": "https://www.youtube.com/watch?v=PEnFFiQe1pM",
        "duration": "11:52",
        "durationMinutes": 12,
        "channelName": "WilliamFiset",
        "index": 4
      },
      {
        "videoId": "tvw4v7FEF1w",
        "title": "Dynamic Array Code",
        "url": "https://www.youtube.com/watch?v=tvw4v7FEF1w",
        "duration": "6:46",
        "durationMinutes": 7,
        "channelName": "WilliamFiset",
        "index": 5
      },
      {
        "videoId": "-Yn5DU0_-lw",
        "title": "Linked Lists Introduction",
        "url": "https://www.youtube.com/watch?v=-Yn5DU0_-lw",
        "duration": "14:43",
        "durationMinutes": 15,
        "channelName": "WilliamFiset",
        "index": 6
      },
      {
        "videoId": "m-8ZBO2ywaU",
        "title": "Doubly Linked List Code",
        "url": "https://www.youtube.com/watch?v=m-8ZBO2ywaU",
        "duration": "9:36",
        "durationMinutes": 10,
        "channelName": "WilliamFiset",
        "index": 7
      },
      {
        "videoId": "L3ud3rXpIxA",
        "title": "Stack Introduction",
        "url": "https://www.youtube.com/watch?v=L3ud3rXpIxA",
        "duration": "11:39",
        "durationMinutes": 12,
        "channelName": "WilliamFiset",
        "index": 8
      },
      {
        "videoId": "RAMqDLI6_1c",
        "title": "Stack Implementation",
        "url": "https://www.youtube.com/watch?v=RAMqDLI6_1c",
        "duration": "3:32",
        "durationMinutes": 4,
        "channelName": "WilliamFiset",
        "index": 9
      },
      {
        "videoId": "oiZssCfk4_U",
        "title": "Stack Code",
        "url": "https://www.youtube.com/watch?v=oiZssCfk4_U",
        "duration": "3:32",
        "durationMinutes": 4,
        "channelName": "WilliamFiset",
        "index": 10
      },
      {
        "videoId": "KxzhEQ-zpDc",
        "title": "Queue Introduction",
        "url": "https://www.youtube.com/watch?v=KxzhEQ-zpDc",
        "duration": "6:26",
        "durationMinutes": 6,
        "channelName": "WilliamFiset",
        "index": 11
      },
      {
        "videoId": "EoisnPvUkOA",
        "title": "Queue Implementation",
        "url": "https://www.youtube.com/watch?v=EoisnPvUkOA",
        "duration": "5:50",
        "durationMinutes": 6,
        "channelName": "WilliamFiset",
        "index": 12
      },
      {
        "videoId": "HV-hpvuGaC4",
        "title": "Queue Code",
        "url": "https://www.youtube.com/watch?v=HV-hpvuGaC4",
        "duration": "4:14",
        "durationMinutes": 4,
        "channelName": "WilliamFiset",
        "index": 13
      },
      {
        "videoId": "wptevk0bshY",
        "title": "Priority Queue Introduction",
        "url": "https://www.youtube.com/watch?v=wptevk0bshY",
        "duration": "13:18",
        "durationMinutes": 13,
        "channelName": "WilliamFiset",
        "index": 14
      },
      {
        "videoId": "HCEr35qpawQ",
        "title": "Priority Queue Min Heaps and Max Heaps",
        "url": "https://www.youtube.com/watch?v=HCEr35qpawQ",
        "duration": "6:15",
        "durationMinutes": 6,
        "channelName": "WilliamFiset",
        "index": 15
      },
      {
        "videoId": "QOJ-CmQiXko",
        "title": "Priority Queue Inserting Elements",
        "url": "https://www.youtube.com/watch?v=QOJ-CmQiXko",
        "duration": "9:59",
        "durationMinutes": 10,
        "channelName": "WilliamFiset",
        "index": 16
      },
      {
        "videoId": "eVq8CmoC1x8",
        "title": "Priority Queue Removing Elements",
        "url": "https://www.youtube.com/watch?v=eVq8CmoC1x8",
        "duration": "14:07",
        "durationMinutes": 14,
        "channelName": "WilliamFiset",
        "index": 17
      },
      {
        "videoId": "GLIRnUhknP0",
        "title": "Priority Queue Code",
        "url": "https://www.youtube.com/watch?v=GLIRnUhknP0",
        "duration": "15:50",
        "durationMinutes": 16,
        "channelName": "WilliamFiset",
        "index": 18
      },
      {
        "videoId": "ibjEGG7ylHk",
        "title": "Union Find Introduction",
        "url": "https://www.youtube.com/watch?v=ibjEGG7ylHk",
        "duration": "5:46",
        "durationMinutes": 6,
        "channelName": "WilliamFiset",
        "index": 19
      },
      {
        "videoId": "JZBQLXgSGfs",
        "title": "Union Find Kruskal's Algorithm",
        "url": "https://www.youtube.com/watch?v=JZBQLXgSGfs",
        "duration": "6:15",
        "durationMinutes": 6,
        "channelName": "WilliamFiset",
        "index": 20
      },
      {
        "videoId": "0jNmHPfA_yE",
        "title": "Union Find - Union and Find Operations",
        "url": "https://www.youtube.com/watch?v=0jNmHPfA_yE",
        "duration": "10:53",
        "durationMinutes": 11,
        "channelName": "WilliamFiset",
        "index": 21
      },
      {
        "videoId": "VHRhJWacxis",
        "title": "Union Find Path Compression",
        "url": "https://www.youtube.com/watch?v=VHRhJWacxis",
        "duration": "6:36",
        "durationMinutes": 7,
        "channelName": "WilliamFiset",
        "index": 22
      },
      {
        "videoId": "KbFlZYCpONw",
        "title": "Union Find Code",
        "url": "https://www.youtube.com/watch?v=KbFlZYCpONw",
        "duration": "7:41",
        "durationMinutes": 8,
        "channelName": "WilliamFiset",
        "index": 23
      },
      {
        "videoId": "JfSdGQdAzq8",
        "title": "Binary Search Tree Introduction",
        "url": "https://www.youtube.com/watch?v=JfSdGQdAzq8",
        "duration": "12:31",
        "durationMinutes": 13,
        "channelName": "WilliamFiset",
        "index": 24
      },
      {
        "videoId": "LwpLXm3eb6A",
        "title": "Binary Search Tree Insertion",
        "url": "https://www.youtube.com/watch?v=LwpLXm3eb6A",
        "duration": "5:53",
        "durationMinutes": 6,
        "channelName": "WilliamFiset",
        "index": 25
      },
      {
        "videoId": "8K7EO7s_iFE",
        "title": "Binary Search Tree Removal",
        "url": "https://www.youtube.com/watch?v=8K7EO7s_iFE",
        "duration": "14:10",
        "durationMinutes": 14,
        "channelName": "WilliamFiset",
        "index": 26
      },
      {
        "videoId": "k7GkEbECZK0",
        "title": "Binary Search Tree Traversals",
        "url": "https://www.youtube.com/watch?v=k7GkEbECZK0",
        "duration": "11:58",
        "durationMinutes": 12,
        "channelName": "WilliamFiset",
        "index": 27
      },
      {
        "videoId": "QwrZcySUxK8",
        "title": "Binary Search Tree Code",
        "url": "https://www.youtube.com/watch?v=QwrZcySUxK8",
        "duration": "13:20",
        "durationMinutes": 13,
        "channelName": "WilliamFiset",
        "index": 28
      },
      {
        "videoId": "2E54GqF0H4s",
        "title": "Hash table hash function",
        "url": "https://www.youtube.com/watch?v=2E54GqF0H4s",
        "duration": "17:21",
        "durationMinutes": 17,
        "channelName": "WilliamFiset",
        "index": 29
      },
      {
        "videoId": "T9gct6Dx-jo",
        "title": "Hash table separate chaining",
        "url": "https://www.youtube.com/watch?v=T9gct6Dx-jo",
        "duration": "8:14",
        "durationMinutes": 8,
        "channelName": "WilliamFiset",
        "index": 30
      },
      {
        "videoId": "Av9kwXkuQFw",
        "title": "Hash table separate chaining source code",
        "url": "https://www.youtube.com/watch?v=Av9kwXkuQFw",
        "duration": "11:47",
        "durationMinutes": 12,
        "channelName": "WilliamFiset",
        "index": 31
      },
      {
        "videoId": "xIejolxzZS8",
        "title": "Hash table open addressing",
        "url": "https://www.youtube.com/watch?v=xIejolxzZS8",
        "duration": "11:09",
        "durationMinutes": 11,
        "channelName": "WilliamFiset",
        "index": 32
      },
      {
        "videoId": "Ma9XOInZJWM",
        "title": "Hash table linear probing",
        "url": "https://www.youtube.com/watch?v=Ma9XOInZJWM",
        "duration": "13:56",
        "durationMinutes": 14,
        "channelName": "WilliamFiset",
        "index": 33
      },
      {
        "videoId": "b0858c55TGQ",
        "title": "Hash table quadratic probing",
        "url": "https://www.youtube.com/watch?v=b0858c55TGQ",
        "duration": "9:27",
        "durationMinutes": 9,
        "channelName": "WilliamFiset",
        "index": 34
      },
      {
        "videoId": "H5e9V5x92vI",
        "title": "Hash table double hashing",
        "url": "https://www.youtube.com/watch?v=H5e9V5x92vI",
        "duration": "14:50",
        "durationMinutes": 15,
        "channelName": "WilliamFiset",
        "index": 35
      },
      {
        "videoId": "7eLDTtbzX4M",
        "title": "Hash Table Open Addressing Removals",
        "url": "https://www.youtube.com/watch?v=7eLDTtbzX4M",
        "duration": "7:33",
        "durationMinutes": 8,
        "channelName": "WilliamFiset",
        "index": 36
      },
      {
        "videoId": "eer6yW4S4Ts",
        "title": "Hash table open addressing code",
        "url": "https://www.youtube.com/watch?v=eer6yW4S4Ts",
        "duration": "14:42",
        "durationMinutes": 15,
        "channelName": "WilliamFiset",
        "index": 37
      },
      {
        "videoId": "RgITNht_f4Q",
        "title": "Fenwick Tree range queries",
        "url": "https://www.youtube.com/watch?v=RgITNht_f4Q",
        "duration": "13:45",
        "durationMinutes": 14,
        "channelName": "WilliamFiset",
        "index": 38
      },
      {
        "videoId": "B-BkW9ZpKKM",
        "title": "Fenwick Tree point updates",
        "url": "https://www.youtube.com/watch?v=B-BkW9ZpKKM",
        "duration": "4:36",
        "durationMinutes": 5,
        "channelName": "WilliamFiset",
        "index": 39
      },
      {
        "videoId": "BHPez138yX8",
        "title": "Fenwick Tree construction",
        "url": "https://www.youtube.com/watch?v=BHPez138yX8",
        "duration": "6:29",
        "durationMinutes": 6,
        "channelName": "WilliamFiset",
        "index": 40
      },
      {
        "videoId": "eHSQjEtVUGA",
        "title": "Fenwick tree source code",
        "url": "https://www.youtube.com/watch?v=eHSQjEtVUGA",
        "duration": "5:42",
        "durationMinutes": 6,
        "channelName": "WilliamFiset",
        "index": 41
      },
      {
        "videoId": "zqKlL3ZpTqs",
        "title": "Suffix array introduction",
        "url": "https://www.youtube.com/watch?v=zqKlL3ZpTqs",
        "duration": "3:16",
        "durationMinutes": 3,
        "channelName": "WilliamFiset",
        "index": 42
      },
      {
        "videoId": "53VIWj8ksyI",
        "title": "Longest Common Prefix (LCP) array",
        "url": "https://www.youtube.com/watch?v=53VIWj8ksyI",
        "duration": "3:30",
        "durationMinutes": 4,
        "channelName": "WilliamFiset",
        "index": 43
      },
      {
        "videoId": "m2lZRmMjebw",
        "title": "Suffix array finding unique substrings",
        "url": "https://www.youtube.com/watch?v=m2lZRmMjebw",
        "duration": "4:39",
        "durationMinutes": 5,
        "channelName": "WilliamFiset",
        "index": 44
      },
      {
        "videoId": "Ic80xQFWevc",
        "title": "Longest common substring problem suffix array",
        "url": "https://www.youtube.com/watch?v=Ic80xQFWevc",
        "duration": "11:30",
        "durationMinutes": 12,
        "channelName": "WilliamFiset",
        "index": 45
      },
      {
        "videoId": "DTLjHSToxmo",
        "title": "Longest common substring problem suffix array part 2",
        "url": "https://www.youtube.com/watch?v=DTLjHSToxmo",
        "duration": "6:47",
        "durationMinutes": 7,
        "channelName": "WilliamFiset",
        "index": 46
      },
      {
        "videoId": "OptoHwC3D-Y",
        "title": "Longest Repeated Substring suffix array",
        "url": "https://www.youtube.com/watch?v=OptoHwC3D-Y",
        "duration": "4:38",
        "durationMinutes": 5,
        "channelName": "WilliamFiset",
        "index": 47
      },
      {
        "videoId": "q4fnJZr8ztY",
        "title": "Balanced binary search tree rotations",
        "url": "https://www.youtube.com/watch?v=q4fnJZr8ztY",
        "duration": "8:51",
        "durationMinutes": 9,
        "channelName": "WilliamFiset",
        "index": 48
      },
      {
        "videoId": "1QSYxIKXXP4",
        "title": "AVL tree insertion",
        "url": "https://www.youtube.com/watch?v=1QSYxIKXXP4",
        "duration": "9:36",
        "durationMinutes": 10,
        "channelName": "WilliamFiset",
        "index": 49
      },
      {
        "videoId": "g4y2h70D6Nk",
        "title": "AVL tree removals",
        "url": "https://www.youtube.com/watch?v=g4y2h70D6Nk",
        "duration": "8:56",
        "durationMinutes": 9,
        "channelName": "WilliamFiset",
        "index": 50
      },
      {
        "videoId": "tqFZzXkbbGY",
        "title": "AVL tree source code",
        "url": "https://www.youtube.com/watch?v=tqFZzXkbbGY",
        "duration": "16:49",
        "durationMinutes": 17,
        "channelName": "WilliamFiset",
        "index": 51
      },
      {
        "videoId": "jND_WJ8r7FE",
        "title": "Indexed Priority Queue (UPDATED) | Data Structures",
        "url": "https://www.youtube.com/watch?v=jND_WJ8r7FE",
        "duration": "25:22",
        "durationMinutes": 25,
        "channelName": "WilliamFiset",
        "index": 52
      },
      {
        "videoId": "wuuiiGg_2x0",
        "title": "Indexed Priority Queue | Data Structure | Source Code",
        "url": "https://www.youtube.com/watch?v=wuuiiGg_2x0",
        "duration": "8:34",
        "durationMinutes": 9,
        "channelName": "WilliamFiset",
        "index": 53
      },
      {
        "videoId": "uUatD9AudXo",
        "title": "Sparse Table Data Structure",
        "url": "https://www.youtube.com/watch?v=uUatD9AudXo",
        "duration": "23:18",
        "durationMinutes": 23,
        "channelName": "WilliamFiset",
        "index": 54
      },
      {
        "videoId": "ESRJgwbwzf4",
        "title": "Sparse Table Data Structure | Source Code",
        "url": "https://www.youtube.com/watch?v=ESRJgwbwzf4",
        "duration": "7:16",
        "durationMinutes": 7,
        "channelName": "WilliamFiset",
        "index": 55
      }
    ]
  },
  "web_dev": {
    "playlistId": "PLDzeHZWIZsTo0wSBcg4-NMIbC0L8evLrD",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLDzeHZWIZsTo0wSBcg4-NMIbC0L8evLrD",
    "playlistTitle": "Complete Web Dev using MERN stack || Love Babbar",
    "channelName": "CodeHelp - by Babbar",
    "totalVideos": 84,
    "videos": [
      {
        "videoId": "Vi9bxu-M-ag",
        "title": "Let's learn Full Stack Web Development using MERN Stack || Episode-1",
        "url": "https://www.youtube.com/watch?v=Vi9bxu-M-ag",
        "duration": "39:17",
        "durationMinutes": 39,
        "channelName": "CodeHelp - by Babbar",
        "index": 1
      },
      {
        "videoId": "aRUhd1Wd3Sw",
        "title": "Understanding Internet, Networks, Web and more || Episode - 2",
        "url": "https://www.youtube.com/watch?v=aRUhd1Wd3Sw",
        "duration": "31:29",
        "durationMinutes": 31,
        "channelName": "CodeHelp - by Babbar",
        "index": 2
      },
      {
        "videoId": "ofHYRdWQESo",
        "title": "How the INTERNET Works - A Simple Explanation || Episode - 3",
        "url": "https://www.youtube.com/watch?v=ofHYRdWQESo",
        "duration": "34:46",
        "durationMinutes": 35,
        "channelName": "CodeHelp - by Babbar",
        "index": 3
      },
      {
        "videoId": "0gU-qrq3gjU",
        "title": "Code your first HTML Program || Complete HTML Series || Episode - 4",
        "url": "https://www.youtube.com/watch?v=0gU-qrq3gjU",
        "duration": "32:35",
        "durationMinutes": 33,
        "channelName": "CodeHelp - by Babbar",
        "index": 4
      },
      {
        "videoId": "KdWPGqT5GwE",
        "title": "Mastering HTML Tags for Web Development || Episode - 5",
        "url": "https://www.youtube.com/watch?v=KdWPGqT5GwE",
        "duration": "47:45",
        "durationMinutes": 48,
        "channelName": "CodeHelp - by Babbar",
        "index": 5
      },
      {
        "videoId": "e1X3WPoETsk",
        "title": "Efficient Coding Techniques with MERN Stack | Emmet, Div Tag, Lists and Anchor Tag Variations | Ep-6",
        "url": "https://www.youtube.com/watch?v=e1X3WPoETsk",
        "duration": "42:34",
        "durationMinutes": 43,
        "channelName": "CodeHelp - by Babbar",
        "index": 6
      },
      {
        "videoId": "VjCHupej12U",
        "title": "HTML Tables: Rows, Columns, and Advanced Attributes | MERN Stack Web Development || Episode - 7",
        "url": "https://www.youtube.com/watch?v=VjCHupej12U",
        "duration": "39:51",
        "durationMinutes": 40,
        "channelName": "CodeHelp - by Babbar",
        "index": 7
      },
      {
        "videoId": "dYrwawDa92U",
        "title": "Forms in HTML || Complete Web Dev Series 2023 || Episode - 8",
        "url": "https://www.youtube.com/watch?v=dYrwawDa92U",
        "duration": "56:24",
        "durationMinutes": 56,
        "channelName": "CodeHelp - by Babbar",
        "index": 8
      },
      {
        "videoId": "GmHC1oaK9Ts",
        "title": "HTML Forms: From Beginner to Pro || Episode - 9",
        "url": "https://www.youtube.com/watch?v=GmHC1oaK9Ts",
        "duration": "36:13",
        "durationMinutes": 36,
        "channelName": "CodeHelp - by Babbar",
        "index": 9
      },
      {
        "videoId": "uNcMKFkAKuw",
        "title": "Project 1: HTML Resume Project || Complete Web Development Series 2023 || Episode - 10",
        "url": "https://www.youtube.com/watch?v=uNcMKFkAKuw",
        "duration": "33:57",
        "durationMinutes": 34,
        "channelName": "CodeHelp - by Babbar",
        "index": 10
      },
      {
        "videoId": "fb4rgYbi84c",
        "title": "Project 2: HTML Media Project || Media tags, Modern HTML and iframes || Episode - 11",
        "url": "https://www.youtube.com/watch?v=fb4rgYbi84c",
        "duration": "37:32",
        "durationMinutes": 38,
        "channelName": "CodeHelp - by Babbar",
        "index": 11
      },
      {
        "videoId": "0ZGAKHoVFs0",
        "title": "SEO && Head tag in HTML || Favicon, Title, Meta tags || Episode - 12",
        "url": "https://www.youtube.com/watch?v=0ZGAKHoVFs0",
        "duration": "20:17",
        "durationMinutes": 20,
        "channelName": "CodeHelp - by Babbar",
        "index": 12
      },
      {
        "videoId": "tU4xz1r_aE8",
        "title": "Mastering CSS: Inline, Internal, and External Stylesheets || Episode - 13",
        "url": "https://www.youtube.com/watch?v=tU4xz1r_aE8",
        "duration": "34:11",
        "durationMinutes": 34,
        "channelName": "CodeHelp - by Babbar",
        "index": 13
      },
      {
        "videoId": "XLLluxLg_Xc",
        "title": "CSS Typography: Fonts, Colors && Developer tools || Episode - 14",
        "url": "https://www.youtube.com/watch?v=XLLluxLg_Xc",
        "duration": "33:37",
        "durationMinutes": 34,
        "channelName": "CodeHelp - by Babbar",
        "index": 14
      },
      {
        "videoId": "xN8DPjcybpM",
        "title": "CSS \"Box Model\" in 40 minutes || Complete Web Dev Course || Episode - 15",
        "url": "https://www.youtube.com/watch?v=xN8DPjcybpM",
        "duration": "40:02",
        "durationMinutes": 40,
        "channelName": "CodeHelp - by Babbar",
        "index": 15
      },
      {
        "videoId": "YjWktudqGN4",
        "title": "CSS Display Property in Depth: Understanding Inline, Block, and Inline-Block || Episode - 16",
        "url": "https://www.youtube.com/watch?v=YjWktudqGN4",
        "duration": "27:57",
        "durationMinutes": 28,
        "channelName": "CodeHelp - by Babbar",
        "index": 16
      },
      {
        "videoId": "9BlNJFIMUrY",
        "title": "Mastering CSS Position Property: Static, Relative, Absolute, Fixed, and Sticky || Episode - 17",
        "url": "https://www.youtube.com/watch?v=9BlNJFIMUrY",
        "duration": "29:54",
        "durationMinutes": 30,
        "channelName": "CodeHelp - by Babbar",
        "index": 17
      },
      {
        "videoId": "APhPNDikwRE",
        "title": "CSS Size Units in Depth: Unlocking the Power of px, %, vw, vh, em, and rem",
        "url": "https://www.youtube.com/watch?v=APhPNDikwRE",
        "duration": "26:21",
        "durationMinutes": 26,
        "channelName": "CodeHelp - by Babbar",
        "index": 18
      },
      {
        "videoId": "eMrjjsnQUDw",
        "title": "Mastering CSS Float, Clear, and Overflow in 20 Minutes || Episode - 19",
        "url": "https://www.youtube.com/watch?v=eMrjjsnQUDw",
        "duration": "21:16",
        "durationMinutes": 21,
        "channelName": "CodeHelp - by Babbar",
        "index": 19
      },
      {
        "videoId": "tN12g5QUIqg",
        "title": "Complete FLEXBOX in 1 Video || Episode - 20",
        "url": "https://www.youtube.com/watch?v=tN12g5QUIqg",
        "duration": "58:20",
        "durationMinutes": 58,
        "channelName": "CodeHelp - by Babbar",
        "index": 20
      },
      {
        "videoId": "tcgXPI6Nxsw",
        "title": "CSS Media Queries and Custom Variables Explained || Episode - 21",
        "url": "https://www.youtube.com/watch?v=tcgXPI6Nxsw",
        "duration": "31:39",
        "durationMinutes": 32,
        "channelName": "CodeHelp - by Babbar",
        "index": 21
      },
      {
        "videoId": "D0vA_R8lVLw",
        "title": "CSS Shadow Effects - Box Shadow && Text Shadow || Episode - 22",
        "url": "https://www.youtube.com/watch?v=D0vA_R8lVLw",
        "duration": "21:53",
        "durationMinutes": 22,
        "channelName": "CodeHelp - by Babbar",
        "index": 22
      },
      {
        "videoId": "n8cTHW_VxBw",
        "title": "Create Engaging Websites with CSS Animations || Episode - 23",
        "url": "https://www.youtube.com/watch?v=n8cTHW_VxBw",
        "duration": "35:21",
        "durationMinutes": 35,
        "channelName": "CodeHelp - by Babbar",
        "index": 23
      },
      {
        "videoId": "1Yfn7lH_8uA",
        "title": "Transition Effects in CSS || Episode - 24",
        "url": "https://www.youtube.com/watch?v=1Yfn7lH_8uA",
        "duration": "19:17",
        "durationMinutes": 19,
        "channelName": "CodeHelp - by Babbar",
        "index": 24
      },
      {
        "videoId": "remZuJHeI7s",
        "title": "Mastering 2D Transforms in CSS || Episode - 25",
        "url": "https://www.youtube.com/watch?v=remZuJHeI7s",
        "duration": "15:05",
        "durationMinutes": 15,
        "channelName": "CodeHelp - by Babbar",
        "index": 25
      },
      {
        "videoId": "ILxYkSVU9-k",
        "title": "Creating a Recipe Website Project using CSS || Episode - 26",
        "url": "https://www.youtube.com/watch?v=ILxYkSVU9-k",
        "duration": "53:28",
        "durationMinutes": 53,
        "channelName": "CodeHelp - by Babbar",
        "index": 26
      },
      {
        "videoId": "koEnfJfRr6g",
        "title": "Creating a Cards Website Project using CSS || Episode - 27",
        "url": "https://www.youtube.com/watch?v=koEnfJfRr6g",
        "duration": "38:34",
        "durationMinutes": 39,
        "channelName": "CodeHelp - by Babbar",
        "index": 27
      },
      {
        "videoId": "byCsxHUuOrk",
        "title": "Everything about CSS GRID in ONE Video || Episode - 28",
        "url": "https://www.youtube.com/watch?v=byCsxHUuOrk",
        "duration": "53:17",
        "durationMinutes": 53,
        "channelName": "CodeHelp - by Babbar",
        "index": 28
      },
      {
        "videoId": "mGw_BvyovgE",
        "title": "Creating a Blogs Website Project using CSS [Part 1]  || Episode - 29",
        "url": "https://www.youtube.com/watch?v=mGw_BvyovgE",
        "duration": "21:29",
        "durationMinutes": 21,
        "channelName": "CodeHelp - by Babbar",
        "index": 29
      },
      {
        "videoId": "Bq58-o8mji0",
        "title": "Creating a Blog Project using CSS [Part 2]  || Episode - 30",
        "url": "https://www.youtube.com/watch?v=Bq58-o8mji0",
        "duration": "48:09",
        "durationMinutes": 48,
        "channelName": "CodeHelp - by Babbar",
        "index": 30
      },
      {
        "videoId": "VETRVLw7vz8",
        "title": "Grid: Auto-Fit, MinMax, Template Areas Explained || Episode - 31",
        "url": "https://www.youtube.com/watch?v=VETRVLw7vz8",
        "duration": "27:14",
        "durationMinutes": 27,
        "channelName": "CodeHelp - by Babbar",
        "index": 31
      },
      {
        "videoId": "DrWjRwC1kYw",
        "title": "Mastering CSS 3D Transforms || Episode - 32",
        "url": "https://www.youtube.com/watch?v=DrWjRwC1kYw",
        "duration": "15:26",
        "durationMinutes": 15,
        "channelName": "CodeHelp - by Babbar",
        "index": 32
      },
      {
        "videoId": "wn-dseKsdQw",
        "title": "StudySync Project: Creating a Navigation Bar || Episode - 33",
        "url": "https://www.youtube.com/watch?v=wn-dseKsdQw",
        "duration": "37:46",
        "durationMinutes": 38,
        "channelName": "CodeHelp - by Babbar",
        "index": 33
      },
      {
        "videoId": "8TUMa9PPdP0",
        "title": "StudySync Project: Creating a HERO Section || Episode - 34",
        "url": "https://www.youtube.com/watch?v=8TUMa9PPdP0",
        "duration": "53:11",
        "durationMinutes": 53,
        "channelName": "CodeHelp - by Babbar",
        "index": 34
      },
      {
        "videoId": "29Mg76KoW8U",
        "title": "StudySync Project: Creating a CARDs Section || Episode - 35",
        "url": "https://www.youtube.com/watch?v=29Mg76KoW8U",
        "duration": "38:02",
        "durationMinutes": 38,
        "channelName": "CodeHelp - by Babbar",
        "index": 35
      },
      {
        "videoId": "qvbtM03bx70",
        "title": "StudySync Project: Creating a TESTIMONIAL Section || Episode - 36",
        "url": "https://www.youtube.com/watch?v=qvbtM03bx70",
        "duration": "31:03",
        "durationMinutes": 31,
        "channelName": "CodeHelp - by Babbar",
        "index": 36
      },
      {
        "videoId": "BPftiMM8mgI",
        "title": "StudySync Project: Creating a NEWSLETTER Section || Episode - 37",
        "url": "https://www.youtube.com/watch?v=BPftiMM8mgI",
        "duration": "40:03",
        "durationMinutes": 40,
        "channelName": "CodeHelp - by Babbar",
        "index": 37
      },
      {
        "videoId": "_zoJ34wPIJA",
        "title": "StudySync Project: Creating a FOOTER Section || Episode - 38",
        "url": "https://www.youtube.com/watch?v=_zoJ34wPIJA",
        "duration": "50:42",
        "durationMinutes": 51,
        "channelName": "CodeHelp - by Babbar",
        "index": 38
      },
      {
        "videoId": "1dFqthtouqU",
        "title": "Starting JavaScript Series 2024 || Intro to JavaScript || Episode- 39",
        "url": "https://www.youtube.com/watch?v=1dFqthtouqU",
        "duration": "23:18",
        "durationMinutes": 23,
        "channelName": "CodeHelp - by Babbar",
        "index": 39
      },
      {
        "videoId": "u3v2H5mwixY",
        "title": "Variables and DataTypes in JS  || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=u3v2H5mwixY",
        "duration": "36:36",
        "durationMinutes": 37,
        "channelName": "CodeHelp - by Babbar",
        "index": 40
      },
      {
        "videoId": "7k6oEConqLA",
        "title": "Operators & Conditionals in JavaScript || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=7k6oEConqLA",
        "duration": "1:02:44",
        "durationMinutes": 63,
        "channelName": "CodeHelp - by Babbar",
        "index": 41
      },
      {
        "videoId": "UXxwO_U_gXI",
        "title": "Loops and String in JavaScript || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=UXxwO_U_gXI",
        "duration": "1:10:31",
        "durationMinutes": 71,
        "channelName": "CodeHelp - by Babbar",
        "index": 42
      },
      {
        "videoId": "nqC-UlGTssg",
        "title": "Plain and Arrow Functions in JS || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=nqC-UlGTssg",
        "duration": "31:03",
        "durationMinutes": 31,
        "channelName": "CodeHelp - by Babbar",
        "index": 43
      },
      {
        "videoId": "XK8loB2jYDE",
        "title": "Reference Types: Objects && Arrays in JS || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=XK8loB2jYDE",
        "duration": "49:25",
        "durationMinutes": 49,
        "channelName": "CodeHelp - by Babbar",
        "index": 44
      },
      {
        "videoId": "eK4gqHb7P7w",
        "title": "Variable/Function Hoisting && Function Calls in JS || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=eK4gqHb7P7w",
        "duration": "35:05",
        "durationMinutes": 35,
        "channelName": "CodeHelp - by Babbar",
        "index": 45
      },
      {
        "videoId": "7NA3hX3IfVg",
        "title": "Temporal Dead Zone in JS || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=7NA3hX3IfVg",
        "duration": "14:17",
        "durationMinutes": 14,
        "channelName": "CodeHelp - by Babbar",
        "index": 46
      },
      {
        "videoId": "SslpdF_HlFc",
        "title": "Classes && Default Parameters in Functions || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=SslpdF_HlFc",
        "duration": "29:28",
        "durationMinutes": 29,
        "channelName": "CodeHelp - by Babbar",
        "index": 47
      },
      {
        "videoId": "cmgpJxt1q6k",
        "title": "Common In-Built Objects in JS || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=cmgpJxt1q6k",
        "duration": "14:05",
        "durationMinutes": 14,
        "channelName": "CodeHelp - by Babbar",
        "index": 48
      },
      {
        "videoId": "9KBadAcKVrU",
        "title": "Object Cloning && Garbage Collector in JS || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=9KBadAcKVrU",
        "duration": "17:53",
        "durationMinutes": 18,
        "channelName": "CodeHelp - by Babbar",
        "index": 49
      },
      {
        "videoId": "u2xLcx3sC_k",
        "title": "Error Handling in JS || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=u2xLcx3sC_k",
        "duration": "21:07",
        "durationMinutes": 21,
        "channelName": "CodeHelp - by Babbar",
        "index": 50
      },
      {
        "videoId": "uoII7VSDF3k",
        "title": "JS DOM Manipulation - Access/Insert/Update/Delete elements || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=uoII7VSDF3k",
        "duration": "54:40",
        "durationMinutes": 55,
        "channelName": "CodeHelp - by Babbar",
        "index": 51
      },
      {
        "videoId": "5Udw0F6DIhA",
        "title": "JS DOM Manipulation - styling elements || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=5Udw0F6DIhA",
        "duration": "25:35",
        "durationMinutes": 26,
        "channelName": "CodeHelp - by Babbar",
        "index": 52
      },
      {
        "videoId": "x2gl4KwUIV8",
        "title": "All about Events & Listeners in JS || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=x2gl4KwUIV8",
        "duration": "49:16",
        "durationMinutes": 49,
        "channelName": "CodeHelp - by Babbar",
        "index": 53
      },
      {
        "videoId": "kqFauVbe-1M",
        "title": "Performance: Reflow && Repaint in JS || JavaScript Series 2024",
        "url": "https://www.youtube.com/watch?v=kqFauVbe-1M",
        "duration": "22:22",
        "durationMinutes": 22,
        "channelName": "CodeHelp - by Babbar",
        "index": 54
      },
      {
        "videoId": "FqaCRrxiS_A",
        "title": "Learn EVENT LOOP in 1 Shot || Complete Web development Series 2024",
        "url": "https://www.youtube.com/watch?v=FqaCRrxiS_A",
        "duration": "25:29",
        "durationMinutes": 25,
        "channelName": "CodeHelp - by Babbar",
        "index": 55
      },
      {
        "videoId": "Bgf2bXr6psI",
        "title": "JavaScript Promises in 1 Video || Complete Web Development Course",
        "url": "https://www.youtube.com/watch?v=Bgf2bXr6psI",
        "duration": "25:05",
        "durationMinutes": 25,
        "channelName": "CodeHelp - by Babbar",
        "index": 56
      },
      {
        "videoId": "EL3PKEHggrE",
        "title": "Async-await and Fetch API in JavaScript || Complete Web Development Course",
        "url": "https://www.youtube.com/watch?v=EL3PKEHggrE",
        "duration": "39:11",
        "durationMinutes": 39,
        "channelName": "CodeHelp - by Babbar",
        "index": 57
      },
      {
        "videoId": "ThJOl1gqIjs",
        "title": "Closures in JavaScript || Complete Web Development Series 2024",
        "url": "https://www.youtube.com/watch?v=ThJOl1gqIjs",
        "duration": "19:25",
        "durationMinutes": 19,
        "channelName": "CodeHelp - by Babbar",
        "index": 58
      },
      {
        "videoId": "5dDkw_yCSgw",
        "title": "LeetCode Metrics App using JavaScript || Complete Web Development Series 2024",
        "url": "https://www.youtube.com/watch?v=5dDkw_yCSgw",
        "duration": "1:21:46",
        "durationMinutes": 82,
        "channelName": "CodeHelp - by Babbar",
        "index": 59
      },
      {
        "videoId": "kRwmnQDiRWk",
        "title": "Create your FIRST React App 2024",
        "url": "https://www.youtube.com/watch?v=kRwmnQDiRWk",
        "duration": "36:11",
        "durationMinutes": 36,
        "channelName": "CodeHelp - by Babbar",
        "index": 60
      },
      {
        "videoId": "HKX__TQ9ff0",
        "title": "Learning Components/Props/JSX in React 2024",
        "url": "https://www.youtube.com/watch?v=HKX__TQ9ff0",
        "duration": "33:13",
        "durationMinutes": 33,
        "channelName": "CodeHelp - by Babbar",
        "index": 61
      },
      {
        "videoId": "Aib88vl6gDA",
        "title": "Learn \"useState\" Hook in React 2024",
        "url": "https://www.youtube.com/watch?v=Aib88vl6gDA",
        "duration": "20:35",
        "durationMinutes": 21,
        "channelName": "CodeHelp - by Babbar",
        "index": 62
      },
      {
        "videoId": "6a8CNTk9yo4",
        "title": "Learn Tailwind CSS in 1 SHOT",
        "url": "https://www.youtube.com/watch?v=6a8CNTk9yo4",
        "duration": "10:47:15",
        "durationMinutes": 647,
        "channelName": "CodeHelp - by Babbar",
        "index": 63
      },
      {
        "videoId": "BBgSB2bLy60",
        "title": "Passing PROPS as Children and Functions || React Series 2024",
        "url": "https://www.youtube.com/watch?v=BBgSB2bLy60",
        "duration": "15:09",
        "durationMinutes": 15,
        "channelName": "CodeHelp - by Babbar",
        "index": 64
      },
      {
        "videoId": "Z4hN0WZbASk",
        "title": "State Lifting in React 2024 || Episode #65",
        "url": "https://www.youtube.com/watch?v=Z4hN0WZbASk",
        "duration": "17:45",
        "durationMinutes": 18,
        "channelName": "CodeHelp - by Babbar",
        "index": 65
      },
      {
        "videoId": "OjF-OwLOKYE",
        "title": "Conditional Rendering in React || React Series 2024",
        "url": "https://www.youtube.com/watch?v=OjF-OwLOKYE",
        "duration": "11:16",
        "durationMinutes": 11,
        "channelName": "CodeHelp - by Babbar",
        "index": 66
      },
      {
        "videoId": "xWYjtDbfkXA",
        "title": "Event Handling in React 2024",
        "url": "https://www.youtube.com/watch?v=xWYjtDbfkXA",
        "duration": "24:07",
        "durationMinutes": 24,
        "channelName": "CodeHelp - by Babbar",
        "index": 67
      },
      {
        "videoId": "_NZ5kb68IpA",
        "title": "Learn useEffect HOOK in depth || Complete Web Development Course",
        "url": "https://www.youtube.com/watch?v=_NZ5kb68IpA",
        "duration": "43:38",
        "durationMinutes": 44,
        "channelName": "CodeHelp - by Babbar",
        "index": 68
      },
      {
        "videoId": "Z7VSgQ_y0dg",
        "title": "Learn useContext Hook in depth",
        "url": "https://www.youtube.com/watch?v=Z7VSgQ_y0dg",
        "duration": "30:18",
        "durationMinutes": 30,
        "channelName": "CodeHelp - by Babbar",
        "index": 69
      },
      {
        "videoId": "VeWdk4D_xYs",
        "title": "All about Routing in React 2024",
        "url": "https://www.youtube.com/watch?v=VeWdk4D_xYs",
        "duration": "41:49",
        "durationMinutes": 42,
        "channelName": "CodeHelp - by Babbar",
        "index": 70
      },
      {
        "videoId": "wB3Jf7yyvfU",
        "title": "React Hook Form in 1 Video",
        "url": "https://www.youtube.com/watch?v=wB3Jf7yyvfU",
        "duration": "30:24",
        "durationMinutes": 30,
        "channelName": "CodeHelp - by Babbar",
        "index": 71
      },
      {
        "videoId": "DnRY5yG67u8",
        "title": "Learn Redux Toolkit in 1 Video",
        "url": "https://www.youtube.com/watch?v=DnRY5yG67u8",
        "duration": "53:34",
        "durationMinutes": 54,
        "channelName": "CodeHelp - by Babbar",
        "index": 72
      },
      {
        "videoId": "gtHKKZJ9W-Q",
        "title": "When to use \"useRef\" React Hook",
        "url": "https://www.youtube.com/watch?v=gtHKKZJ9W-Q",
        "duration": "29:28",
        "durationMinutes": 29,
        "channelName": "CodeHelp - by Babbar",
        "index": 73
      },
      {
        "videoId": "MXs2qqWcGHo",
        "title": "Learn useMemo React Hook in 1 Video",
        "url": "https://www.youtube.com/watch?v=MXs2qqWcGHo",
        "duration": "21:01",
        "durationMinutes": 21,
        "channelName": "CodeHelp - by Babbar",
        "index": 74
      },
      {
        "videoId": "pZjm9rX5GdU",
        "title": "Learn useCallback hook with Code Examples",
        "url": "https://www.youtube.com/watch?v=pZjm9rX5GdU",
        "duration": "33:30",
        "durationMinutes": 34,
        "channelName": "CodeHelp - by Babbar",
        "index": 75
      },
      {
        "videoId": "SPkDA2lWtWE",
        "title": "Creating PASTE - A Code/Notes Saver React App",
        "url": "https://www.youtube.com/watch?v=SPkDA2lWtWE",
        "duration": "1:34:39",
        "durationMinutes": 95,
        "channelName": "CodeHelp - by Babbar",
        "index": 76
      },
      {
        "videoId": "b2bIdtSwDhc",
        "title": "Deploy Your Front-End Web Application on VERCEL 2024",
        "url": "https://www.youtube.com/watch?v=b2bIdtSwDhc",
        "duration": "18:23",
        "durationMinutes": 18,
        "channelName": "CodeHelp - by Babbar",
        "index": 77
      },
      {
        "videoId": "fn9oKI9-TEs",
        "title": "Introduction to Backend Development, NodeJS and ExpressJS",
        "url": "https://www.youtube.com/watch?v=fn9oKI9-TEs",
        "duration": "22:12",
        "durationMinutes": 22,
        "channelName": "CodeHelp - by Babbar",
        "index": 78
      },
      {
        "videoId": "y4MOo-9fNyk",
        "title": "Request / Response / Testing / Routing in ExpressJS",
        "url": "https://www.youtube.com/watch?v=y4MOo-9fNyk",
        "duration": "31:47",
        "durationMinutes": 32,
        "channelName": "CodeHelp - by Babbar",
        "index": 79
      },
      {
        "videoId": "he5PnMFwVSE",
        "title": "Code your FIRST BACKEND App 2024",
        "url": "https://www.youtube.com/watch?v=he5PnMFwVSE",
        "duration": "12:59",
        "durationMinutes": 13,
        "channelName": "CodeHelp - by Babbar",
        "index": 80
      },
      {
        "videoId": "gHyZnLZDnWI",
        "title": "All about MIDDLEWAREs in ExpressJS || Backend Series 2024",
        "url": "https://www.youtube.com/watch?v=gHyZnLZDnWI",
        "duration": "45:09",
        "durationMinutes": 45,
        "channelName": "CodeHelp - by Babbar",
        "index": 81
      },
      {
        "videoId": "TtjqEe-ktHY",
        "title": "Setting up Mongo DB on local Machine && on Cloud Instance",
        "url": "https://www.youtube.com/watch?v=TtjqEe-ktHY",
        "duration": "33:54",
        "durationMinutes": 34,
        "channelName": "CodeHelp - by Babbar",
        "index": 82
      },
      {
        "videoId": "wnoC68eTCtw",
        "title": "Connecting with MongoDB using Mongoose || Backend Series 2024",
        "url": "https://www.youtube.com/watch?v=wnoC68eTCtw",
        "duration": "49:29",
        "durationMinutes": 49,
        "channelName": "CodeHelp - by Babbar",
        "index": 83
      },
      {
        "videoId": "3MCOhN--bfM",
        "title": "MVC Pattern in a MERN Backend Project || Backend Series 2024",
        "url": "https://www.youtube.com/watch?v=3MCOhN--bfM",
        "duration": "51:36",
        "durationMinutes": 52,
        "channelName": "CodeHelp - by Babbar",
        "index": 84
      }
    ]
  },
  "ai_python_project": {
    "playlistId": "PL7yh-TELLS1G9mmnBN3ZSY8hYgJ5kBOg-",
    "playlistUrl": "https://www.youtube.com/playlist?list=PL7yh-TELLS1G9mmnBN3ZSY8hYgJ5kBOg-",
    "playlistTitle": "Python AI Projects",
    "channelName": "NeuralNine",
    "totalVideos": 54,
    "videos": [
      {
        "videoId": "QM5XDc4NQJo",
        "title": "Generating Poetic Texts with Recurrent Neural Networks in Python",
        "url": "https://www.youtube.com/watch?v=QM5XDc4NQJo",
        "duration": "41:06",
        "durationMinutes": 41,
        "channelName": "NeuralNine",
        "index": 1
      },
      {
        "videoId": "t0EzVCvQjGE",
        "title": "Image Classification with Neural Networks in Python",
        "url": "https://www.youtube.com/watch?v=t0EzVCvQjGE",
        "duration": "31:53",
        "durationMinutes": 32,
        "channelName": "NeuralNine",
        "index": 2
      },
      {
        "videoId": "tXuvh5_Xyrw",
        "title": "Simple Sentiment Text Analysis in Python",
        "url": "https://www.youtube.com/watch?v=tXuvh5_Xyrw",
        "duration": "16:11",
        "durationMinutes": 16,
        "channelName": "NeuralNine",
        "index": 3
      },
      {
        "videoId": "CeTR_-ALdRw",
        "title": "Building A Camera Classifier in Python",
        "url": "https://www.youtube.com/watch?v=CeTR_-ALdRw",
        "duration": "47:11",
        "durationMinutes": 47,
        "channelName": "NeuralNine",
        "index": 4
      },
      {
        "videoId": "z4DQYprjPSs",
        "title": "Summarize News Articles with Machine Learning in Python",
        "url": "https://www.youtube.com/watch?v=z4DQYprjPSs",
        "duration": "25:47",
        "durationMinutes": 26,
        "channelName": "NeuralNine",
        "index": 5
      },
      {
        "videoId": "pgZcP852dMg",
        "title": "Twitter Sentiment Analysis in Python",
        "url": "https://www.youtube.com/watch?v=pgZcP852dMg",
        "duration": "22:25",
        "durationMinutes": 22,
        "channelName": "NeuralNine",
        "index": 6
      },
      {
        "videoId": "1lwddP0KUEg",
        "title": "Intelligent AI Chatbot in Python",
        "url": "https://www.youtube.com/watch?v=1lwddP0KUEg",
        "duration": "35:42",
        "durationMinutes": 36,
        "channelName": "NeuralNine",
        "index": 7
      },
      {
        "videoId": "Cy155O5R1Oo",
        "title": "Self-Driving AI Car Simulation in Python",
        "url": "https://www.youtube.com/watch?v=Cy155O5R1Oo",
        "duration": "11:52",
        "durationMinutes": 12,
        "channelName": "NeuralNine",
        "index": 8
      },
      {
        "videoId": "G1cDLqhhBsU",
        "title": "Coding Alexa Skills in Python",
        "url": "https://www.youtube.com/watch?v=G1cDLqhhBsU",
        "duration": "25:30",
        "durationMinutes": 26,
        "channelName": "NeuralNine",
        "index": 9
      },
      {
        "videoId": "Nyw922bqYAQ",
        "title": "Simple Virtual Assistant in Python",
        "url": "https://www.youtube.com/watch?v=Nyw922bqYAQ",
        "duration": "18:58",
        "durationMinutes": 19,
        "channelName": "NeuralNine",
        "index": 10
      },
      {
        "videoId": "SXsyLdKkKX0",
        "title": "Intelligent Voice Assistant in Python",
        "url": "https://www.youtube.com/watch?v=SXsyLdKkKX0",
        "duration": "24:43",
        "durationMinutes": 25,
        "channelName": "NeuralNine",
        "index": 11
      },
      {
        "videoId": "Y47kjQvffPo",
        "title": "Financial AI Assistant in Python",
        "url": "https://www.youtube.com/watch?v=Y47kjQvffPo",
        "duration": "36:54",
        "durationMinutes": 37,
        "channelName": "NeuralNine",
        "index": 12
      },
      {
        "videoId": "b_T-brYofN4",
        "title": "Sudoku Solver in Python",
        "url": "https://www.youtube.com/watch?v=b_T-brYofN4",
        "duration": "19:22",
        "durationMinutes": 19,
        "channelName": "NeuralNine",
        "index": 13
      },
      {
        "videoId": "urlkrueSXpI",
        "title": "Intelligent Discord AI Chatbot in Python",
        "url": "https://www.youtube.com/watch?v=urlkrueSXpI",
        "duration": "18:58",
        "durationMinutes": 19,
        "channelName": "NeuralNine",
        "index": 14
      },
      {
        "videoId": "oNjQpq8QuAo",
        "title": "Colorize Black & White Images in Python",
        "url": "https://www.youtube.com/watch?v=oNjQpq8QuAo",
        "duration": "21:27",
        "durationMinutes": 21,
        "channelName": "NeuralNine",
        "index": 15
      },
      {
        "videoId": "lE9eZ-FGwoE",
        "title": "Live Object Detection in Python",
        "url": "https://www.youtube.com/watch?v=lE9eZ-FGwoE",
        "duration": "25:06",
        "durationMinutes": 25,
        "channelName": "NeuralNine",
        "index": 16
      },
      {
        "videoId": "bte8Er0QhDg",
        "title": "Neural Network Python Project - Handwritten Digit Recognition",
        "url": "https://www.youtube.com/watch?v=bte8Er0QhDg",
        "duration": "22:48",
        "durationMinutes": 23,
        "channelName": "NeuralNine",
        "index": 17
      },
      {
        "videoId": "b3dAioTSSa4",
        "title": "Intelligent Telegram AI Classifies Images in Python",
        "url": "https://www.youtube.com/watch?v=b3dAioTSSa4",
        "duration": "26:01",
        "durationMinutes": 26,
        "channelName": "NeuralNine",
        "index": 18
      },
      {
        "videoId": "N5itzndigIY",
        "title": "Counting My Bicep Curl Reps in Python with AI",
        "url": "https://www.youtube.com/watch?v=N5itzndigIY",
        "duration": "41:42",
        "durationMinutes": 42,
        "channelName": "NeuralNine",
        "index": 19
      },
      {
        "videoId": "IIvfqfKkiio",
        "title": "Fingerprint Matching in Python",
        "url": "https://www.youtube.com/watch?v=IIvfqfKkiio",
        "duration": "23:46",
        "durationMinutes": 24,
        "channelName": "NeuralNine",
        "index": 20
      },
      {
        "videoId": "F62wb_jfUUw",
        "title": "Voice Assistant with Wake Word in Python",
        "url": "https://www.youtube.com/watch?v=F62wb_jfUUw",
        "duration": "20:19",
        "durationMinutes": 20,
        "channelName": "NeuralNine",
        "index": 21
      },
      {
        "videoId": "Wqmtf9SA_kk",
        "title": "House Price Prediction in Python - Full Machine Learning Project",
        "url": "https://www.youtube.com/watch?v=Wqmtf9SA_kk",
        "duration": "40:40",
        "durationMinutes": 41,
        "channelName": "NeuralNine",
        "index": 22
      },
      {
        "videoId": "AN1V6eYwr3g",
        "title": "Predicting CS:GO Round Winner with Machine Learning",
        "url": "https://www.youtube.com/watch?v=AN1V6eYwr3g",
        "duration": "37:05",
        "durationMinutes": 37,
        "channelName": "NeuralNine",
        "index": 23
      },
      {
        "videoId": "A1eU51jPpXQ",
        "title": "Laptop Price Prediction with Python",
        "url": "https://www.youtube.com/watch?v=A1eU51jPpXQ",
        "duration": "44:17",
        "durationMinutes": 44,
        "channelName": "NeuralNine",
        "index": 24
      },
      {
        "videoId": "tEV_Jtmx2cc",
        "title": "Text Generation AI - Next Word Prediction in Python",
        "url": "https://www.youtube.com/watch?v=tEV_Jtmx2cc",
        "duration": "36:12",
        "durationMinutes": 36,
        "channelName": "NeuralNine",
        "index": 25
      },
      {
        "videoId": "ZE2DANLfBIs",
        "title": "Fake News Detection in Python",
        "url": "https://www.youtube.com/watch?v=ZE2DANLfBIs",
        "duration": "13:54",
        "durationMinutes": 14,
        "channelName": "NeuralNine",
        "index": 26
      },
      {
        "videoId": "cwwqDn57LUk",
        "title": "AI Custom Drawings Classifier with Python",
        "url": "https://www.youtube.com/watch?v=cwwqDn57LUk",
        "duration": "57:08",
        "durationMinutes": 57,
        "channelName": "NeuralNine",
        "index": 27
      },
      {
        "videoId": "pQvkoaevVMk",
        "title": "Live Face Recognition in Python",
        "url": "https://www.youtube.com/watch?v=pQvkoaevVMk",
        "duration": "16:16",
        "durationMinutes": 16,
        "channelName": "NeuralNine",
        "index": 28
      },
      {
        "videoId": "UkvFsyPk6LY",
        "title": "Generate AI Images with OpenAI DALL-E in Python",
        "url": "https://www.youtube.com/watch?v=UkvFsyPk6LY",
        "duration": "17:57",
        "durationMinutes": 18,
        "channelName": "NeuralNine",
        "index": 29
      },
      {
        "videoId": "b8hHuxJCkN8",
        "title": "GPT-3.5 vs GPT-4: Which AI is Better at Complex Machine Learning Tasks?",
        "url": "https://www.youtube.com/watch?v=b8hHuxJCkN8",
        "duration": "34:46",
        "durationMinutes": 35,
        "channelName": "NeuralNine",
        "index": 30
      },
      {
        "videoId": "YLa_KkehvGw",
        "title": "Deep Reinforcement Learning with OpenAI Gym in Python",
        "url": "https://www.youtube.com/watch?v=YLa_KkehvGw",
        "duration": "20:48",
        "durationMinutes": 21,
        "channelName": "NeuralNine",
        "index": 31
      },
      {
        "videoId": "8MIsNGNYNw4",
        "title": "Easiest Way To Install Stable Diffusion & Generate AI Images",
        "url": "https://www.youtube.com/watch?v=8MIsNGNYNw4",
        "duration": "16:37",
        "durationMinutes": 17,
        "channelName": "NeuralNine",
        "index": 32
      },
      {
        "videoId": "gsfbWn4Gy5Q",
        "title": "Gradient Descent From Scratch in Python - Visual Explanation",
        "url": "https://www.youtube.com/watch?v=gsfbWn4Gy5Q",
        "duration": "28:44",
        "durationMinutes": 29,
        "channelName": "NeuralNine",
        "index": 33
      },
      {
        "videoId": "UAdX0cGuC28",
        "title": "Transcribe Audio Files with OpenAI Whisper",
        "url": "https://www.youtube.com/watch?v=UAdX0cGuC28",
        "duration": "6:14",
        "durationMinutes": 6,
        "channelName": "NeuralNine",
        "index": 34
      },
      {
        "videoId": "YcSTKEHS9Es",
        "title": "OpenAI Embeddings For Recommendations Systems",
        "url": "https://www.youtube.com/watch?v=YcSTKEHS9Es",
        "duration": "20:55",
        "durationMinutes": 21,
        "channelName": "NeuralNine",
        "index": 35
      },
      {
        "videoId": "qNISzZoqpI0",
        "title": "GPT Function Calling: Absolute Game Changer",
        "url": "https://www.youtube.com/watch?v=qNISzZoqpI0",
        "duration": "24:16",
        "durationMinutes": 24,
        "channelName": "NeuralNine",
        "index": 36
      },
      {
        "videoId": "_Syn5SpWgZ0",
        "title": "Modern Machine Learning Apps with Streamlit - No HTML, CSS, JS",
        "url": "https://www.youtube.com/watch?v=_Syn5SpWgZ0",
        "duration": "23:40",
        "durationMinutes": 24,
        "channelName": "NeuralNine",
        "index": 37
      },
      {
        "videoId": "9y9YYhCuLro",
        "title": "Financial Stock Assistant Chatbot with ChatGPT in Python",
        "url": "https://www.youtube.com/watch?v=9y9YYhCuLro",
        "duration": "47:27",
        "durationMinutes": 47,
        "channelName": "NeuralNine",
        "index": 38
      },
      {
        "videoId": "dhoKFqhVJu0",
        "title": "Income Prediction Machine Learning Project in Python",
        "url": "https://www.youtube.com/watch?v=dhoKFqhVJu0",
        "duration": "38:19",
        "durationMinutes": 38,
        "channelName": "NeuralNine",
        "index": 39
      },
      {
        "videoId": "vBlO87ZAiiw",
        "title": "PyTorch Project: Handwritten Digit Recognition",
        "url": "https://www.youtube.com/watch?v=vBlO87ZAiiw",
        "duration": "33:00",
        "durationMinutes": 33,
        "channelName": "NeuralNine",
        "index": 40
      },
      {
        "videoId": "3DGLznJorT8",
        "title": "Build Machine Learning Applications Easily with Gradio in Python",
        "url": "https://www.youtube.com/watch?v=3DGLznJorT8",
        "duration": "17:18",
        "durationMinutes": 17,
        "channelName": "NeuralNine",
        "index": 41
      },
      {
        "videoId": "CtzfbUwrYGI",
        "title": "Image Classification CNN in PyTorch",
        "url": "https://www.youtube.com/watch?v=CtzfbUwrYGI",
        "duration": "30:29",
        "durationMinutes": 30,
        "channelName": "NeuralNine",
        "index": 42
      },
      {
        "videoId": "a040VmmO-AY",
        "title": "Advanced AI Chatbot in Python -  PyTorch Tutorial",
        "url": "https://www.youtube.com/watch?v=a040VmmO-AY",
        "duration": "1:00:09",
        "durationMinutes": 60,
        "channelName": "NeuralNine",
        "index": 43
      },
      {
        "videoId": "M9GtHb32F8w",
        "title": "Wikipedia RAG System in Python - Beginner Tutorial with LlamaIndex",
        "url": "https://www.youtube.com/watch?v=M9GtHb32F8w",
        "duration": "21:14",
        "durationMinutes": 21,
        "channelName": "NeuralNine",
        "index": 44
      },
      {
        "videoId": "9mLzD997JsU",
        "title": "Coding Local AI Agent in Python (Ollama + LangGraph)",
        "url": "https://www.youtube.com/watch?v=9mLzD997JsU",
        "duration": "50:43",
        "durationMinutes": 51,
        "channelName": "NeuralNine",
        "index": 45
      },
      {
        "videoId": "mGJ6OZmR-Xk",
        "title": "Brain Tumor Classifier in Python - Machine Learning Project",
        "url": "https://www.youtube.com/watch?v=mGJ6OZmR-Xk",
        "duration": "19:03",
        "durationMinutes": 19,
        "channelName": "NeuralNine",
        "index": 46
      },
      {
        "videoId": "wR9G1pEj_mY",
        "title": "Secure GenAI Applications in Python - Full Example Project",
        "url": "https://www.youtube.com/watch?v=wR9G1pEj_mY",
        "duration": "40:51",
        "durationMinutes": 41,
        "channelName": "NeuralNine",
        "index": 47
      },
      {
        "videoId": "tSWnB3meAKs",
        "title": "Composing Bach-Like Music with Neural Networks in Python (Tensorflow)",
        "url": "https://www.youtube.com/watch?v=tSWnB3meAKs",
        "duration": "38:53",
        "durationMinutes": 39,
        "channelName": "NeuralNine",
        "index": 48
      },
      {
        "videoId": "yvXcu38rBU4",
        "title": "Coding A Next-Gen Search Engine in Python",
        "url": "https://www.youtube.com/watch?v=yvXcu38rBU4",
        "duration": "41:33",
        "durationMinutes": 42,
        "channelName": "NeuralNine",
        "index": 49
      },
      {
        "videoId": "7gO0YEZWu-E",
        "title": "Real-Time AI Voice Chatbot in Python: Full Machine Learning Project",
        "url": "https://www.youtube.com/watch?v=7gO0YEZWu-E",
        "duration": "39:03",
        "durationMinutes": 39,
        "channelName": "NeuralNine",
        "index": 50
      },
      {
        "videoId": "AE_6F8cuXsA",
        "title": "Advanced AI Stock Analysis Assistant in Python",
        "url": "https://www.youtube.com/watch?v=AE_6F8cuXsA",
        "duration": "36:52",
        "durationMinutes": 37,
        "channelName": "NeuralNine",
        "index": 51
      },
      {
        "videoId": "ir5X7DeahRM",
        "title": "Advanced Document Extraction in Python with Gemini",
        "url": "https://www.youtube.com/watch?v=ir5X7DeahRM",
        "duration": "20:52",
        "durationMinutes": 21,
        "channelName": "NeuralNine",
        "index": 52
      },
      {
        "videoId": "6chRtu94NTY",
        "title": "Image Search Engine in Python - Multimodal Embeddings",
        "url": "https://www.youtube.com/watch?v=6chRtu94NTY",
        "duration": "33:12",
        "durationMinutes": 33,
        "channelName": "NeuralNine",
        "index": 53
      },
      {
        "videoId": "EKzZEOrpRPE",
        "title": "From 15GB to 4.7GB: Quantizing AI Models Locally",
        "url": "https://www.youtube.com/watch?v=EKzZEOrpRPE",
        "duration": "13:42",
        "durationMinutes": 14,
        "channelName": "NeuralNine",
        "index": 54
      }
    ]
  },
  "cad_basics": {
    "playlistId": "PL7dokn2PxZQLzNZ6MrQREwGpKhfWmUxaa",
    "playlistUrl": "https://www.youtube.com/playlist?list=PL7dokn2PxZQLzNZ6MrQREwGpKhfWmUxaa",
    "playlistTitle": "AutoCAD 2D Exercises Tutorials",
    "channelName": "Anket Kamtekar",
    "totalVideos": 79,
    "videos": [
      {
        "videoId": "B3UozAoME-M",
        "title": "AutocAD 2D Practice Drawing / Exercise 1 / Basic & Advance Tutorial",
        "url": "https://www.youtube.com/watch?v=B3UozAoME-M",
        "duration": "13:43",
        "durationMinutes": 14,
        "channelName": "Anket Kamtekar",
        "index": 1
      },
      {
        "videoId": "tuIhHt4LIZc",
        "title": "AutocAD 2D Practice Drawing / Exercise 2 / Basic & Advance Tutorial",
        "url": "https://www.youtube.com/watch?v=tuIhHt4LIZc",
        "duration": "15:29",
        "durationMinutes": 15,
        "channelName": "Anket Kamtekar",
        "index": 2
      },
      {
        "videoId": "i053dyL2DT0",
        "title": "AutocAD 2D Practice Drawing / Exercise 5 / Basic & Advance Tutorial",
        "url": "https://www.youtube.com/watch?v=i053dyL2DT0",
        "duration": "14:26",
        "durationMinutes": 14,
        "channelName": "Anket Kamtekar",
        "index": 3
      },
      {
        "videoId": "5UwXSbV5EVY",
        "title": "AutoCAD 2018 - Restore Menubars , Toolbars , Ribbon - Tab's - Panel's & Status Bar",
        "url": "https://www.youtube.com/watch?v=5UwXSbV5EVY",
        "duration": "6:08",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 4
      },
      {
        "videoId": "dE3fa-MPsCg",
        "title": "AutocAD 2D Practice Drawing / Exercise 6 / Crane Hook /Basic & Advance Tutorial",
        "url": "https://www.youtube.com/watch?v=dE3fa-MPsCg",
        "duration": "13:02",
        "durationMinutes": 13,
        "channelName": "Anket Kamtekar",
        "index": 5
      },
      {
        "videoId": "PSSINkPjLt8",
        "title": "How To Create AutoCAD CLASSIC WORKSPACE In AutoCAD 2018",
        "url": "https://www.youtube.com/watch?v=PSSINkPjLt8",
        "duration": "4:21",
        "durationMinutes": 4,
        "channelName": "Anket Kamtekar",
        "index": 6
      },
      {
        "videoId": "LvDTACwxNvY",
        "title": "AutocAD 2D Practice Drawing / Exercise 4 / Basic & Advance Tutorial",
        "url": "https://www.youtube.com/watch?v=LvDTACwxNvY",
        "duration": "15:46",
        "durationMinutes": 16,
        "channelName": "Anket Kamtekar",
        "index": 7
      },
      {
        "videoId": "WtDTYip2cZQ",
        "title": "AutocAD 2D Practice Drawing / Exercise 3 / Basic & Advance Tutorial",
        "url": "https://www.youtube.com/watch?v=WtDTYip2cZQ",
        "duration": "12:30",
        "durationMinutes": 13,
        "channelName": "Anket Kamtekar",
        "index": 8
      },
      {
        "videoId": "MsxAPMbVjfw",
        "title": "AutoCAD 2D Drafting Exercise # 1- Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=MsxAPMbVjfw",
        "duration": "10:46",
        "durationMinutes": 11,
        "channelName": "Anket Kamtekar",
        "index": 9
      },
      {
        "videoId": "Gy3IozbQlLk",
        "title": "AutoCAD 2D Drafting Exercise # 2 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=Gy3IozbQlLk",
        "duration": "8:03",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 10
      },
      {
        "videoId": "44NDo37bRcQ",
        "title": "AutoCAD 2D Drafting Exercise # 3 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=44NDo37bRcQ",
        "duration": "10:23",
        "durationMinutes": 10,
        "channelName": "Anket Kamtekar",
        "index": 11
      },
      {
        "videoId": "j5uL0NEqFDs",
        "title": "AutoCAD 2D Drafting Exercise # 4- Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=j5uL0NEqFDs",
        "duration": "7:09",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 12
      },
      {
        "videoId": "sL71uqo803w",
        "title": "AutoCAD 2D Drafting Exercise # 5 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=sL71uqo803w",
        "duration": "8:42",
        "durationMinutes": 9,
        "channelName": "Anket Kamtekar",
        "index": 13
      },
      {
        "videoId": "c_qr51xX_us",
        "title": "AutoCAD 2D Drafting Exercise # 6 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=c_qr51xX_us",
        "duration": "6:33",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 14
      },
      {
        "videoId": "YM6aRWOw2vc",
        "title": "AutoCAD 2D Drafting Exercise # 7 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=YM6aRWOw2vc",
        "duration": "15:43",
        "durationMinutes": 16,
        "channelName": "Anket Kamtekar",
        "index": 15
      },
      {
        "videoId": "e2to04BGhfg",
        "title": "AutoCAD 2D Drafting Exercise # 8 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=e2to04BGhfg",
        "duration": "8:08",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 16
      },
      {
        "videoId": "U13N3kO8SrU",
        "title": "AutoCAD 2D Drafting Exercise # 9 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=U13N3kO8SrU",
        "duration": "6:29",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 17
      },
      {
        "videoId": "owi0eGWEszY",
        "title": "AutoCAD 2D Drafting Exercise # 10 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=owi0eGWEszY",
        "duration": "6:03",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 18
      },
      {
        "videoId": "pWxt7sVDwHw",
        "title": "AutoCAD 2D Drafting Exercise # 11 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=pWxt7sVDwHw",
        "duration": "5:06",
        "durationMinutes": 5,
        "channelName": "Anket Kamtekar",
        "index": 19
      },
      {
        "videoId": "jCYiwQXRi6k",
        "title": "AutoCAD 2D Drafting Exercise # 12 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=jCYiwQXRi6k",
        "duration": "10:58",
        "durationMinutes": 11,
        "channelName": "Anket Kamtekar",
        "index": 20
      },
      {
        "videoId": "6GVz-4-S1l0",
        "title": "AutoCAD 2D Drafting Exercise # 13 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=6GVz-4-S1l0",
        "duration": "11:12",
        "durationMinutes": 11,
        "channelName": "Anket Kamtekar",
        "index": 21
      },
      {
        "videoId": "uMP6kgKAyGE",
        "title": "AutoCAD 2D Drafting Exercise # 14 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=uMP6kgKAyGE",
        "duration": "8:58",
        "durationMinutes": 9,
        "channelName": "Anket Kamtekar",
        "index": 22
      },
      {
        "videoId": "e9eW5LyN2yc",
        "title": "AutoCAD 2D Drafting Exercise # 15 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=e9eW5LyN2yc",
        "duration": "7:02",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 23
      },
      {
        "videoId": "2hxHMEaKyvo",
        "title": "AutoCAD 2D Drafting Exercise # 16 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=2hxHMEaKyvo",
        "duration": "6:42",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 24
      },
      {
        "videoId": "UUwIdQlrTB0",
        "title": "AutoCAD 2D Drafting Exercise # 17 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=UUwIdQlrTB0",
        "duration": "6:48",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 25
      },
      {
        "videoId": "KLicV0_hJxw",
        "title": "AutoCAD 2D Drafting Exercise # 18 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=KLicV0_hJxw",
        "duration": "7:24",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 26
      },
      {
        "videoId": "Iw9MgqbGIGs",
        "title": "AutoCAD 2D Drafting Exercise # 19 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=Iw9MgqbGIGs",
        "duration": "7:07",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 27
      },
      {
        "videoId": "-OLw95YnOPM",
        "title": "AutoCAD 2D Drafting Exercise # 20 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=-OLw95YnOPM",
        "duration": "7:27",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 28
      },
      {
        "videoId": "ug_P0h2mIJI",
        "title": "AutoCAD 2D Drafting Exercise # 21 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=ug_P0h2mIJI",
        "duration": "8:21",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 29
      },
      {
        "videoId": "I8A--0kQ0AU",
        "title": "AutoCAD 2D Drafting Exercise # 22 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=I8A--0kQ0AU",
        "duration": "5:50",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 30
      },
      {
        "videoId": "NFm1-ncBLkk",
        "title": "AutoCAD 2D Drafting Exercise # 23 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=NFm1-ncBLkk",
        "duration": "7:11",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 31
      },
      {
        "videoId": "WJwhcShDuPY",
        "title": "AutoCAD 2D Drafting Exercise # 24 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=WJwhcShDuPY",
        "duration": "6:27",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 32
      },
      {
        "videoId": "xAAQFGIq4x0",
        "title": "AutoCAD 2D Drafting Exercise # 25 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=xAAQFGIq4x0",
        "duration": "10:39",
        "durationMinutes": 11,
        "channelName": "Anket Kamtekar",
        "index": 33
      },
      {
        "videoId": "0OTW5k3rKcM",
        "title": "AutoCAD 2D Drafting Exercise # 26 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=0OTW5k3rKcM",
        "duration": "8:01",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 34
      },
      {
        "videoId": "Z3yLPYCEP6U",
        "title": "AutoCAD 2D Drafting Exercise # 27 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=Z3yLPYCEP6U",
        "duration": "7:06",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 35
      },
      {
        "videoId": "PjVCBM_DjD8",
        "title": "AutoCAD 2D Drafting Exercise # 28 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=PjVCBM_DjD8",
        "duration": "6:27",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 36
      },
      {
        "videoId": "0VcUJYLO8SY",
        "title": "AutoCAD 2D Drafting Exercise # 29 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=0VcUJYLO8SY",
        "duration": "7:06",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 37
      },
      {
        "videoId": "4phpYVRfjbc",
        "title": "AutoCAD 2D Drafting Exercise # 30 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=4phpYVRfjbc",
        "duration": "7:34",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 38
      },
      {
        "videoId": "HXub9s5UH2w",
        "title": "AutoCAD 2D Drafting Exercise # 31 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=HXub9s5UH2w",
        "duration": "6:44",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 39
      },
      {
        "videoId": "Fala4N-rgbY",
        "title": "AutoCAD 2D Drafting Exercise # 32 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=Fala4N-rgbY",
        "duration": "8:28",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 40
      },
      {
        "videoId": "HNcR8AFwgKk",
        "title": "AutoCAD 2D Drafting Exercise # 33 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=HNcR8AFwgKk",
        "duration": "7:37",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 41
      },
      {
        "videoId": "I3giivFH4pE",
        "title": "AutoCAD 2D Drafting Exercise # 34 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=I3giivFH4pE",
        "duration": "8:59",
        "durationMinutes": 9,
        "channelName": "Anket Kamtekar",
        "index": 42
      },
      {
        "videoId": "JYw8QkuBEog",
        "title": "AutoCAD 2D Drafting Exercise # 35 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=JYw8QkuBEog",
        "duration": "7:55",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 43
      },
      {
        "videoId": "k7zwkpJ6VrY",
        "title": "AutoCAD 2D Drafting Exercise # 36 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=k7zwkpJ6VrY",
        "duration": "10:01",
        "durationMinutes": 10,
        "channelName": "Anket Kamtekar",
        "index": 44
      },
      {
        "videoId": "EMI3J70o2Vo",
        "title": "AutoCAD 2D Drafting Exercise # 37 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=EMI3J70o2Vo",
        "duration": "8:54",
        "durationMinutes": 9,
        "channelName": "Anket Kamtekar",
        "index": 45
      },
      {
        "videoId": "sB-kFU376TE",
        "title": "AutoCAD 2D Drafting Exercise # 38 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=sB-kFU376TE",
        "duration": "9:06",
        "durationMinutes": 9,
        "channelName": "Anket Kamtekar",
        "index": 46
      },
      {
        "videoId": "1Yg67p1gBKY",
        "title": "AutoCAD 2D Drafting Exercise # 39 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=1Yg67p1gBKY",
        "duration": "6:08",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 47
      },
      {
        "videoId": "CkmOlDYo9KM",
        "title": "AutoCAD 2D Drafting Exercise # 40 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=CkmOlDYo9KM",
        "duration": "8:22",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 48
      },
      {
        "videoId": "yGhgPNguRpg",
        "title": "AutoCAD 2D Drafting Exercise # 41 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=yGhgPNguRpg",
        "duration": "6:57",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 49
      },
      {
        "videoId": "CC34bLXBCnA",
        "title": "AutoCAD 2D Drafting Exercise # 42 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=CC34bLXBCnA",
        "duration": "7:54",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 50
      },
      {
        "videoId": "OCzP2n_TsHQ",
        "title": "AutoCAD 2D Drafting Exercise # 43 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=OCzP2n_TsHQ",
        "duration": "9:29",
        "durationMinutes": 9,
        "channelName": "Anket Kamtekar",
        "index": 51
      },
      {
        "videoId": "XTKhrjeOWI8",
        "title": "AutoCAD 2D Drafting Exercise # 44 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=XTKhrjeOWI8",
        "duration": "6:50",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 52
      },
      {
        "videoId": "Mq6H1CsNHRM",
        "title": "AutoCAD 2D Drafting Exercise # 45 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=Mq6H1CsNHRM",
        "duration": "5:33",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 53
      },
      {
        "videoId": "uVTrBiAmxbw",
        "title": "AutoCAD 2D Drafting Exercise # 46 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=uVTrBiAmxbw",
        "duration": "7:04",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 54
      },
      {
        "videoId": "Bf7jOMPZ-N0",
        "title": "AutoCAD 2D Drafting Exercise # 47 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=Bf7jOMPZ-N0",
        "duration": "7:29",
        "durationMinutes": 7,
        "channelName": "Anket Kamtekar",
        "index": 55
      },
      {
        "videoId": "uS1LzPEoS5M",
        "title": "AutoCAD 2D Drafting Exercise # 48 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=uS1LzPEoS5M",
        "duration": "9:30",
        "durationMinutes": 10,
        "channelName": "Anket Kamtekar",
        "index": 56
      },
      {
        "videoId": "VnyZMuZ1kDM",
        "title": "AutoCAD 2D Drafting Exercise # 49 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=VnyZMuZ1kDM",
        "duration": "11:10",
        "durationMinutes": 11,
        "channelName": "Anket Kamtekar",
        "index": 57
      },
      {
        "videoId": "pyHXUcQrdxs",
        "title": "AutoCAD 2D Drafting Exercise # 50 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=pyHXUcQrdxs",
        "duration": "10:06",
        "durationMinutes": 10,
        "channelName": "Anket Kamtekar",
        "index": 58
      },
      {
        "videoId": "rhvVn34BoTs",
        "title": "AutoCAD 2D Drafting Exercise # 51 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=rhvVn34BoTs",
        "duration": "8:14",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 59
      },
      {
        "videoId": "eQfni3KNq5Y",
        "title": "AutoCAD 2D Drafting Exercise # 52 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=eQfni3KNq5Y",
        "duration": "11:07",
        "durationMinutes": 11,
        "channelName": "Anket Kamtekar",
        "index": 60
      },
      {
        "videoId": "vLLo1vTP15Q",
        "title": "AutoCAD 2D Drafting Exercise # 53 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=vLLo1vTP15Q",
        "duration": "8:09",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 61
      },
      {
        "videoId": "2rrLcjLraPA",
        "title": "AutoCAD 2D Drafting Exercise # 54 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=2rrLcjLraPA",
        "duration": "10:06",
        "durationMinutes": 10,
        "channelName": "Anket Kamtekar",
        "index": 62
      },
      {
        "videoId": "rlVfLu0Ul7c",
        "title": "AutoCAD 2D Drafting Exercise # 55 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=rlVfLu0Ul7c",
        "duration": "11:18",
        "durationMinutes": 11,
        "channelName": "Anket Kamtekar",
        "index": 63
      },
      {
        "videoId": "M6sxBrOaGlg",
        "title": "AutoCAD Snapper 2D Drafting Exercise # 56 -  Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=M6sxBrOaGlg",
        "duration": "10:59",
        "durationMinutes": 11,
        "channelName": "Anket Kamtekar",
        "index": 64
      },
      {
        "videoId": "MALFs-ZlRaE",
        "title": "AutoCAD 2D Drafting Exercise # 57 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=MALFs-ZlRaE",
        "duration": "10:44",
        "durationMinutes": 11,
        "channelName": "Anket Kamtekar",
        "index": 65
      },
      {
        "videoId": "zlnumvO9SDU",
        "title": "AutoCAD 2D Drafting Exercise # 58 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=zlnumvO9SDU",
        "duration": "9:41",
        "durationMinutes": 10,
        "channelName": "Anket Kamtekar",
        "index": 66
      },
      {
        "videoId": "zmDXZQgvHjM",
        "title": "AutoCAD 2D Drafting Exercise # 59 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=zmDXZQgvHjM",
        "duration": "12:13",
        "durationMinutes": 12,
        "channelName": "Anket Kamtekar",
        "index": 67
      },
      {
        "videoId": "zyI446uFQpc",
        "title": "AutoCAD 2D Drafting Exercise # 60 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=zyI446uFQpc",
        "duration": "11:05",
        "durationMinutes": 11,
        "channelName": "Anket Kamtekar",
        "index": 68
      },
      {
        "videoId": "-znj6Oyv0F0",
        "title": "AutoCAD 2D Drafting Exercise # 61 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=-znj6Oyv0F0",
        "duration": "10:49",
        "durationMinutes": 11,
        "channelName": "Anket Kamtekar",
        "index": 69
      },
      {
        "videoId": "DPG-FQdTNyg",
        "title": "AutoCAD 2D Drafting Exercise # 62 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=DPG-FQdTNyg",
        "duration": "5:16",
        "durationMinutes": 5,
        "channelName": "Anket Kamtekar",
        "index": 70
      },
      {
        "videoId": "2SFGtYeVX6Y",
        "title": "AutoCAD 2D Drafting Exercise # 63 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=2SFGtYeVX6Y",
        "duration": "6:05",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 71
      },
      {
        "videoId": "Wu8vD1cVRm4",
        "title": "AutoCAD 2D Drafting Exercise # 64 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=Wu8vD1cVRm4",
        "duration": "4:02",
        "durationMinutes": 4,
        "channelName": "Anket Kamtekar",
        "index": 72
      },
      {
        "videoId": "DAcz4pI4z7M",
        "title": "AutoCAD 2D Drafting Exercise # 65 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=DAcz4pI4z7M",
        "duration": "6:17",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 73
      },
      {
        "videoId": "pb0YoCdcnUM",
        "title": "AutoCAD 2D Drafting Exercise # 66 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=pb0YoCdcnUM",
        "duration": "5:14",
        "durationMinutes": 5,
        "channelName": "Anket Kamtekar",
        "index": 74
      },
      {
        "videoId": "dXIHwX-nhAU",
        "title": "AutoCAD 2D Drafting Exercise # 67 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=dXIHwX-nhAU",
        "duration": "5:01",
        "durationMinutes": 5,
        "channelName": "Anket Kamtekar",
        "index": 75
      },
      {
        "videoId": "JLEjdeNoglg",
        "title": "AutoCAD 2D Drafting Exercise # 68 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=JLEjdeNoglg",
        "duration": "5:56",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 76
      },
      {
        "videoId": "rJUp9eX_BKo",
        "title": "AutoCAD 2D Drafting Exercise # 69 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=rJUp9eX_BKo",
        "duration": "5:09",
        "durationMinutes": 5,
        "channelName": "Anket Kamtekar",
        "index": 77
      },
      {
        "videoId": "uKBChzp4YD8",
        "title": "AutoCAD 2D Drafting Exercise # 70 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=uKBChzp4YD8",
        "duration": "8:19",
        "durationMinutes": 8,
        "channelName": "Anket Kamtekar",
        "index": 78
      },
      {
        "videoId": "D2f0hevMxdo",
        "title": "AutoCAD 2D Drafting Exercise # 71 - Basic to Advance in Hindi",
        "url": "https://www.youtube.com/watch?v=D2f0hevMxdo",
        "duration": "5:56",
        "durationMinutes": 6,
        "channelName": "Anket Kamtekar",
        "index": 79
      }
    ]
  },
  "eng_problemsolving": {
    "playlistId": "PLJhTWoCm8I6DWVkMUmmG2P5cuzpguBn_A",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLJhTWoCm8I6DWVkMUmmG2P5cuzpguBn_A",
    "playlistTitle": "Problem-Solving with Pseudo-code and Flowcharts Playlist",
    "channelName": "Access 2 Learn",
    "totalVideos": 26,
    "videos": [
      {
        "videoId": "DOfSbyLblw4",
        "title": "Signing Up with Lucid Chart to Create All Types of Charts and Diagrams",
        "url": "https://www.youtube.com/watch?v=DOfSbyLblw4",
        "duration": "2:20",
        "durationMinutes": 2,
        "channelName": "Access 2 Learn",
        "index": 1
      },
      {
        "videoId": "aPy95PzaPJk",
        "title": "Getting Started with Lucid Chart",
        "url": "https://www.youtube.com/watch?v=aPy95PzaPJk",
        "duration": "6:36",
        "durationMinutes": 7,
        "channelName": "Access 2 Learn",
        "index": 2
      },
      {
        "videoId": "08S2UaLnRgM",
        "title": "Creating Your First Simple Flowchart",
        "url": "https://www.youtube.com/watch?v=08S2UaLnRgM",
        "duration": "4:50",
        "durationMinutes": 5,
        "channelName": "Access 2 Learn",
        "index": 3
      },
      {
        "videoId": "kNyJv0Yxcx4",
        "title": "Getting inputs with a Flowchart",
        "url": "https://www.youtube.com/watch?v=kNyJv0Yxcx4",
        "duration": "3:44",
        "durationMinutes": 4,
        "channelName": "Access 2 Learn",
        "index": 4
      },
      {
        "videoId": "WJYywFN3mYc",
        "title": "Making Simple Decisions in a Flowchart",
        "url": "https://www.youtube.com/watch?v=WJYywFN3mYc",
        "duration": "6:01",
        "durationMinutes": 6,
        "channelName": "Access 2 Learn",
        "index": 5
      },
      {
        "videoId": "xC8h8ALwPvs",
        "title": "Making If-Else Style Decisions in a Flowchart",
        "url": "https://www.youtube.com/watch?v=xC8h8ALwPvs",
        "duration": "3:19",
        "durationMinutes": 3,
        "channelName": "Access 2 Learn",
        "index": 6
      },
      {
        "videoId": "cKtJRUG2wpY",
        "title": "Flowcharts - Using Variables in Decisions",
        "url": "https://www.youtube.com/watch?v=cKtJRUG2wpY",
        "duration": "6:52",
        "durationMinutes": 7,
        "channelName": "Access 2 Learn",
        "index": 7
      },
      {
        "videoId": "KtlU-EiQ3EA",
        "title": "Creating Nested Decisions in Flowcharts",
        "url": "https://www.youtube.com/watch?v=KtlU-EiQ3EA",
        "duration": "4:36",
        "durationMinutes": 5,
        "channelName": "Access 2 Learn",
        "index": 8
      },
      {
        "videoId": "eZwLNFmyTBs",
        "title": "Boolean Operators in Flowcharts",
        "url": "https://www.youtube.com/watch?v=eZwLNFmyTBs",
        "duration": "4:27",
        "durationMinutes": 4,
        "channelName": "Access 2 Learn",
        "index": 9
      },
      {
        "videoId": "BLlIdpgNVOU",
        "title": "What Makes a Good Decision Decision in a Flowchart",
        "url": "https://www.youtube.com/watch?v=BLlIdpgNVOU",
        "duration": "5:45",
        "durationMinutes": 6,
        "channelName": "Access 2 Learn",
        "index": 10
      },
      {
        "videoId": "wxvguFRrtIc",
        "title": "Creating a Counting Loop in a Flowchart",
        "url": "https://www.youtube.com/watch?v=wxvguFRrtIc",
        "duration": "4:55",
        "durationMinutes": 5,
        "channelName": "Access 2 Learn",
        "index": 11
      },
      {
        "videoId": "-vUSXXwdtp0",
        "title": "Creating a Conditional Loop with a Flowchart",
        "url": "https://www.youtube.com/watch?v=-vUSXXwdtp0",
        "duration": "4:13",
        "durationMinutes": 4,
        "channelName": "Access 2 Learn",
        "index": 12
      },
      {
        "videoId": "RyJS5Z5ZAJM",
        "title": "Learning How to Use a Predefined Process in a Flowchart",
        "url": "https://www.youtube.com/watch?v=RyJS5Z5ZAJM",
        "duration": "3:52",
        "durationMinutes": 4,
        "channelName": "Access 2 Learn",
        "index": 13
      },
      {
        "videoId": "GuJVVKUOCV0",
        "title": "Putting Everything Together to Build an App Design with a Flowchart",
        "url": "https://www.youtube.com/watch?v=GuJVVKUOCV0",
        "duration": "7:40",
        "durationMinutes": 8,
        "channelName": "Access 2 Learn",
        "index": 14
      },
      {
        "videoId": "xzN6rrZGsFQ",
        "title": "What is Pseudocode? An Introduction.",
        "url": "https://www.youtube.com/watch?v=xzN6rrZGsFQ",
        "duration": "4:10",
        "durationMinutes": 4,
        "channelName": "Access 2 Learn",
        "index": 15
      },
      {
        "videoId": "e-DmMVq_OGM",
        "title": "How to Write a Simple Sequence in Pseudocode",
        "url": "https://www.youtube.com/watch?v=e-DmMVq_OGM",
        "duration": "3:31",
        "durationMinutes": 4,
        "channelName": "Access 2 Learn",
        "index": 16
      },
      {
        "videoId": "F8b0ENBTaWY",
        "title": "Working with Variables in Pseudocode",
        "url": "https://www.youtube.com/watch?v=F8b0ENBTaWY",
        "duration": "3:56",
        "durationMinutes": 4,
        "channelName": "Access 2 Learn",
        "index": 17
      },
      {
        "videoId": "EHdlcT9UzpQ",
        "title": "How to Use Multiple Variables in Pseudocode",
        "url": "https://www.youtube.com/watch?v=EHdlcT9UzpQ",
        "duration": "4:04",
        "durationMinutes": 4,
        "channelName": "Access 2 Learn",
        "index": 18
      },
      {
        "videoId": "sd2nlCkA114",
        "title": "Making Decisions in Pseudocode",
        "url": "https://www.youtube.com/watch?v=sd2nlCkA114",
        "duration": "3:19",
        "durationMinutes": 3,
        "channelName": "Access 2 Learn",
        "index": 19
      },
      {
        "videoId": "9U6lsT8f-hI",
        "title": "If Else Statements in Pseudocode",
        "url": "https://www.youtube.com/watch?v=9U6lsT8f-hI",
        "duration": "2:49",
        "durationMinutes": 3,
        "channelName": "Access 2 Learn",
        "index": 20
      },
      {
        "videoId": "41dJqoKFR70",
        "title": "Nested Conditions within Pseudocode",
        "url": "https://www.youtube.com/watch?v=41dJqoKFR70",
        "duration": "5:14",
        "durationMinutes": 5,
        "channelName": "Access 2 Learn",
        "index": 21
      },
      {
        "videoId": "FNRzIM6AN9A",
        "title": "Boolean And and Or Operators in Pseudocode",
        "url": "https://www.youtube.com/watch?v=FNRzIM6AN9A",
        "duration": "3:30",
        "durationMinutes": 4,
        "channelName": "Access 2 Learn",
        "index": 22
      },
      {
        "videoId": "-cnJzNNJPIw",
        "title": "Using Sequences of Conditional Statements in Pseudocode",
        "url": "https://www.youtube.com/watch?v=-cnJzNNJPIw",
        "duration": "5:09",
        "durationMinutes": 5,
        "channelName": "Access 2 Learn",
        "index": 23
      },
      {
        "videoId": "ghah9bOPTH8",
        "title": "Creating and Understanding Conditional Loops in Pseudocode",
        "url": "https://www.youtube.com/watch?v=ghah9bOPTH8",
        "duration": "5:05",
        "durationMinutes": 5,
        "channelName": "Access 2 Learn",
        "index": 24
      },
      {
        "videoId": "w0iQ3-HvijA",
        "title": "Creating Counting Loops in Pseudocode",
        "url": "https://www.youtube.com/watch?v=w0iQ3-HvijA",
        "duration": "4:13",
        "durationMinutes": 4,
        "channelName": "Access 2 Learn",
        "index": 25
      },
      {
        "videoId": "JqbixImpG6o",
        "title": "Creating and Calling Predefined Processes in Pseudocode",
        "url": "https://www.youtube.com/watch?v=JqbixImpG6o",
        "duration": "6:46",
        "durationMinutes": 7,
        "channelName": "Access 2 Learn",
        "index": 26
      }
    ]
  },
  "tech_docs": {
    "playlistId": "PLA0zku5VPP14yfyR4JxKEnMtoOIlT9MKh",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLA0zku5VPP14yfyR4JxKEnMtoOIlT9MKh",
    "playlistTitle": "Technical Writing",
    "channelName": "Professor Gentry",
    "totalVideos": 18,
    "videos": [
      {
        "videoId": "PazZpw90Vs4",
        "title": "Technical Writing - Chapter 1",
        "url": "https://www.youtube.com/watch?v=PazZpw90Vs4",
        "duration": "12:56",
        "durationMinutes": 13,
        "channelName": "Professor Gentry",
        "index": 1
      },
      {
        "videoId": "rUClPFMy0fA",
        "title": "Technical Writing - Chapter 2",
        "url": "https://www.youtube.com/watch?v=rUClPFMy0fA",
        "duration": "15:55",
        "durationMinutes": 16,
        "channelName": "Professor Gentry",
        "index": 2
      },
      {
        "videoId": "BKBGzsgRruA",
        "title": "Technical Writing - Chapter 3 Lecture",
        "url": "https://www.youtube.com/watch?v=BKBGzsgRruA",
        "duration": "17:31",
        "durationMinutes": 18,
        "channelName": "Professor Gentry",
        "index": 3
      },
      {
        "videoId": "h4qNFW3KI74",
        "title": "Technical Writing - Chapter 4 Lecture",
        "url": "https://www.youtube.com/watch?v=h4qNFW3KI74",
        "duration": "12:46",
        "durationMinutes": 13,
        "channelName": "Professor Gentry",
        "index": 4
      },
      {
        "videoId": "4VIi84V67AY",
        "title": "Technical Writing - Chapter 5 Lecture",
        "url": "https://www.youtube.com/watch?v=4VIi84V67AY",
        "duration": "17:59",
        "durationMinutes": 18,
        "channelName": "Professor Gentry",
        "index": 5
      },
      {
        "videoId": "QBsUF4YgCmQ",
        "title": "Technical Writing - Chapter 6 Lecture",
        "url": "https://www.youtube.com/watch?v=QBsUF4YgCmQ",
        "duration": "16:10",
        "durationMinutes": 16,
        "channelName": "Professor Gentry",
        "index": 6
      },
      {
        "videoId": "Riz6nEyE3y8",
        "title": "Technical Writing -  Chapter 7 Lecture",
        "url": "https://www.youtube.com/watch?v=Riz6nEyE3y8",
        "duration": "15:37",
        "durationMinutes": 16,
        "channelName": "Professor Gentry",
        "index": 7
      },
      {
        "videoId": "HRYac3_EoxA",
        "title": "Technical Writing - Chapter 8 Lecture",
        "url": "https://www.youtube.com/watch?v=HRYac3_EoxA",
        "duration": "11:10",
        "durationMinutes": 11,
        "channelName": "Professor Gentry",
        "index": 8
      },
      {
        "videoId": "buBEC866_vk",
        "title": "Technical Writing - Chapter 9 Lecture Video",
        "url": "https://www.youtube.com/watch?v=buBEC866_vk",
        "duration": "11:10",
        "durationMinutes": 11,
        "channelName": "Professor Gentry",
        "index": 9
      },
      {
        "videoId": "CUDA0gueaEo",
        "title": "Technical Writing - Chapter 10 Lecture Video",
        "url": "https://www.youtube.com/watch?v=CUDA0gueaEo",
        "duration": "7:10",
        "durationMinutes": 7,
        "channelName": "Professor Gentry",
        "index": 10
      },
      {
        "videoId": "iF6g0UTaP6Y",
        "title": "Technical Writing - Chapter 11 Lecture Video",
        "url": "https://www.youtube.com/watch?v=iF6g0UTaP6Y",
        "duration": "15:08",
        "durationMinutes": 15,
        "channelName": "Professor Gentry",
        "index": 11
      },
      {
        "videoId": "-1jz0s0qm0g",
        "title": "Technical Writing -   Chapter 12 Lecture Video",
        "url": "https://www.youtube.com/watch?v=-1jz0s0qm0g",
        "duration": "22:37",
        "durationMinutes": 23,
        "channelName": "Professor Gentry",
        "index": 12
      },
      {
        "videoId": "BRJneKRH2Ow",
        "title": "Technical Writing - Chapter 13 Lecture Video",
        "url": "https://www.youtube.com/watch?v=BRJneKRH2Ow",
        "duration": "8:43",
        "durationMinutes": 9,
        "channelName": "Professor Gentry",
        "index": 13
      },
      {
        "videoId": "wv0M5dyLxTs",
        "title": "Technical Writing - Chapter 14 Lecture Video",
        "url": "https://www.youtube.com/watch?v=wv0M5dyLxTs",
        "duration": "9:51",
        "durationMinutes": 10,
        "channelName": "Professor Gentry",
        "index": 14
      },
      {
        "videoId": "c58284qrx6Q",
        "title": "Technical Writing -    Chapter 15",
        "url": "https://www.youtube.com/watch?v=c58284qrx6Q",
        "duration": "9:33",
        "durationMinutes": 10,
        "channelName": "Professor Gentry",
        "index": 15
      },
      {
        "videoId": "jip7uL43Bn0",
        "title": "Technical Writing - Chapter 16",
        "url": "https://www.youtube.com/watch?v=jip7uL43Bn0",
        "duration": "9:53",
        "durationMinutes": 10,
        "channelName": "Professor Gentry",
        "index": 16
      },
      {
        "videoId": "I0stySHMFG0",
        "title": "Technical Writing - Final Project Instructions",
        "url": "https://www.youtube.com/watch?v=I0stySHMFG0",
        "duration": "9:01",
        "durationMinutes": 9,
        "channelName": "Professor Gentry",
        "index": 17
      },
      {
        "videoId": "L3FshLyLImE",
        "title": "Technical Writing - Final Presentation Video",
        "url": "https://www.youtube.com/watch?v=L3FshLyLImE",
        "duration": "2:23",
        "durationMinutes": 2,
        "channelName": "Professor Gentry",
        "index": 18
      }
    ]
  },
  "domain_matlab": {
    "playlistId": "PL7CAABC40B2825C8B",
    "playlistUrl": "https://www.youtube.com/playlist?list=PL7CAABC40B2825C8B",
    "playlistTitle": "MATLAB Tutorials: Getting Started with MATLAB",
    "channelName": "MATLAB",
    "totalVideos": 36,
    "videos": [
      {
        "videoId": "OHxR8iMHDWw",
        "title": "Getting Started with MATLAB",
        "url": "https://www.youtube.com/watch?v=OHxR8iMHDWw",
        "duration": "10:01",
        "durationMinutes": 10,
        "channelName": "MATLAB",
        "index": 1
      },
      {
        "videoId": "F9js5H2XfOE",
        "title": "Working in the Development Environment",
        "url": "https://www.youtube.com/watch?v=F9js5H2XfOE",
        "duration": "4:50",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 2
      },
      {
        "videoId": "zr_aB7V79DE",
        "title": "How to Write a MATLAB Program - MATLAB Tutorial",
        "url": "https://www.youtube.com/watch?v=zr_aB7V79DE",
        "duration": "14:03",
        "durationMinutes": 14,
        "channelName": "MATLAB",
        "index": 3
      },
      {
        "videoId": "GtmUXVzw4lQ",
        "title": "How to Use Basic Plotting Functions",
        "url": "https://www.youtube.com/watch?v=GtmUXVzw4lQ",
        "duration": "3:00",
        "durationMinutes": 3,
        "channelName": "MATLAB",
        "index": 4
      },
      {
        "videoId": "q8lUOI0uqTo",
        "title": "Working with Arrays in MATLAB",
        "url": "https://www.youtube.com/watch?v=q8lUOI0uqTo",
        "duration": "8:21",
        "durationMinutes": 8,
        "channelName": "MATLAB",
        "index": 5
      },
      {
        "videoId": "ZK0ig6NozqU",
        "title": "Introducing Structures and Cell Arrays",
        "url": "https://www.youtube.com/watch?v=ZK0ig6NozqU",
        "duration": "5:09",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 6
      },
      {
        "videoId": "9P3PVLjW0bw",
        "title": "How to Extract Data Points from an Image",
        "url": "https://www.youtube.com/watch?v=9P3PVLjW0bw",
        "duration": "3:23",
        "durationMinutes": 3,
        "channelName": "MATLAB",
        "index": 7
      },
      {
        "videoId": "dXo191HvvY0",
        "title": "How to Speed Up MATLAB Code",
        "url": "https://www.youtube.com/watch?v=dXo191HvvY0",
        "duration": "5:58",
        "durationMinutes": 6,
        "channelName": "MATLAB",
        "index": 8
      },
      {
        "videoId": "hUXTyPYRidM",
        "title": "How to Use Live Scripts in MATLAB",
        "url": "https://www.youtube.com/watch?v=hUXTyPYRidM",
        "duration": "3:42",
        "durationMinutes": 4,
        "channelName": "MATLAB",
        "index": 9
      },
      {
        "videoId": "0ikk_VEBkJw",
        "title": "Using Monte Carlo Simulations to Make Probability Decisions",
        "url": "https://www.youtube.com/watch?v=0ikk_VEBkJw",
        "duration": "4:13",
        "durationMinutes": 4,
        "channelName": "MATLAB",
        "index": 10
      },
      {
        "videoId": "y5PoByl4LgA",
        "title": "How to Analyze IoT Data in ThingSpeak",
        "url": "https://www.youtube.com/watch?v=y5PoByl4LgA",
        "duration": "5:12",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 11
      },
      {
        "videoId": "LHEZqpvE7D0",
        "title": "How to Call Python from MATLAB",
        "url": "https://www.youtube.com/watch?v=LHEZqpvE7D0",
        "duration": "3:05",
        "durationMinutes": 3,
        "channelName": "MATLAB",
        "index": 12
      },
      {
        "videoId": "OocdPu1Tcrg",
        "title": "How to Call MATLAB from Python",
        "url": "https://www.youtube.com/watch?v=OocdPu1Tcrg",
        "duration": "5:47",
        "durationMinutes": 6,
        "channelName": "MATLAB",
        "index": 13
      },
      {
        "videoId": "HHpmRjQAiRs",
        "title": "How to Segment Images Using Color Thresholding",
        "url": "https://www.youtube.com/watch?v=HHpmRjQAiRs",
        "duration": "2:23",
        "durationMinutes": 2,
        "channelName": "MATLAB",
        "index": 14
      },
      {
        "videoId": "0hArv-UBKQQ",
        "title": "How to Import Excel Data into MATLAB",
        "url": "https://www.youtube.com/watch?v=0hArv-UBKQQ",
        "duration": "4:03",
        "durationMinutes": 4,
        "channelName": "MATLAB",
        "index": 15
      },
      {
        "videoId": "V2e0cygY9Vg",
        "title": "How To Label Data For Deep Learning",
        "url": "https://www.youtube.com/watch?v=V2e0cygY9Vg",
        "duration": "5:01",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 16
      },
      {
        "videoId": "kM2qL__YxBQ",
        "title": "How to Bring Data from MATLAB Into Simulink | Hear from MATLAB and Simulink Developers",
        "url": "https://www.youtube.com/watch?v=kM2qL__YxBQ",
        "duration": "7:48",
        "durationMinutes": 8,
        "channelName": "MATLAB",
        "index": 17
      },
      {
        "videoId": "Y36D1fJZkT0",
        "title": "How to Use Custom Automation Algorithms for Data Labeling",
        "url": "https://www.youtube.com/watch?v=Y36D1fJZkT0",
        "duration": "5:17",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 18
      },
      {
        "videoId": "lyLffjAwOyQ",
        "title": "How to Optimize Control System Parameters in Simulink",
        "url": "https://www.youtube.com/watch?v=lyLffjAwOyQ",
        "duration": "3:44",
        "durationMinutes": 4,
        "channelName": "MATLAB",
        "index": 19
      },
      {
        "videoId": "CsqtMGDnMBw",
        "title": "How to Preprocess Time Series Data with MATLAB",
        "url": "https://www.youtube.com/watch?v=CsqtMGDnMBw",
        "duration": "5:44",
        "durationMinutes": 6,
        "channelName": "MATLAB",
        "index": 20
      },
      {
        "videoId": "hcg-nJ7pfX4",
        "title": "How to Tune the Parameters of Algorithms Running on Hardware",
        "url": "https://www.youtube.com/watch?v=hcg-nJ7pfX4",
        "duration": "4:13",
        "durationMinutes": 4,
        "channelName": "MATLAB",
        "index": 21
      },
      {
        "videoId": "iI6T7quAqXw",
        "title": "How to Use for-Loops to Visualize Data in MATLAB",
        "url": "https://www.youtube.com/watch?v=iI6T7quAqXw",
        "duration": "4:13",
        "durationMinutes": 4,
        "channelName": "MATLAB",
        "index": 22
      },
      {
        "videoId": "4MRXkC7HjzY",
        "title": "How to Create an Object Class in MATLAB",
        "url": "https://www.youtube.com/watch?v=4MRXkC7HjzY",
        "duration": "5:03",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 23
      },
      {
        "videoId": "LCk9gV0ooxI",
        "title": "How to Collect Sensor Data on Your iPhone or Android Device Using MATLAB Mobile",
        "url": "https://www.youtube.com/watch?v=LCk9gV0ooxI",
        "duration": "5:11",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 24
      },
      {
        "videoId": "HmfwKoFHrO4",
        "title": "How to Use Lookup Tables with Simulink",
        "url": "https://www.youtube.com/watch?v=HmfwKoFHrO4",
        "duration": "5:00",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 25
      },
      {
        "videoId": "kz4zYECb8AA",
        "title": "How to Implement Object-Oriented Programming Principles in MATLAB",
        "url": "https://www.youtube.com/watch?v=kz4zYECb8AA",
        "duration": "5:29",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 26
      },
      {
        "videoId": "pLYZRCY-RO8",
        "title": "How to Interact with Simulink Models from MATLAB Scripts",
        "url": "https://www.youtube.com/watch?v=pLYZRCY-RO8",
        "duration": "4:18",
        "durationMinutes": 4,
        "channelName": "MATLAB",
        "index": 27
      },
      {
        "videoId": "-EQI2Osbeug",
        "title": "How to Improve Simulation Performance Using the Solver Profiler",
        "url": "https://www.youtube.com/watch?v=-EQI2Osbeug",
        "duration": "5:19",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 28
      },
      {
        "videoId": "yYyRUH1idWg",
        "title": "How to Solve Math Problems Using Symbolic Math Toolbox",
        "url": "https://www.youtube.com/watch?v=yYyRUH1idWg",
        "duration": "3:46",
        "durationMinutes": 4,
        "channelName": "MATLAB",
        "index": 29
      },
      {
        "videoId": "O7A27uMduo0",
        "title": "How to Use Source Control in MATLAB with GitHub",
        "url": "https://www.youtube.com/watch?v=O7A27uMduo0",
        "duration": "4:45",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 30
      },
      {
        "videoId": "LWnZXSuRt0I",
        "title": "How to Use Buses in Simulink",
        "url": "https://www.youtube.com/watch?v=LWnZXSuRt0I",
        "duration": "4:29",
        "durationMinutes": 4,
        "channelName": "MATLAB",
        "index": 31
      },
      {
        "videoId": "57GxzjSaKhA",
        "title": "Build a Solar Tracking System Using Simulink and ThingSpeak for Arduino",
        "url": "https://www.youtube.com/watch?v=57GxzjSaKhA",
        "duration": "4:59",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 32
      },
      {
        "videoId": "G9THGoGjNlo",
        "title": "How to Visualize Multivariable Functions in MATLAB",
        "url": "https://www.youtube.com/watch?v=G9THGoGjNlo",
        "duration": "5:04",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 33
      },
      {
        "videoId": "_qq2gVlmu1k",
        "title": "Update Your Campus-Wide License",
        "url": "https://www.youtube.com/watch?v=_qq2gVlmu1k",
        "duration": "2:31",
        "durationMinutes": 3,
        "channelName": "MATLAB",
        "index": 34
      },
      {
        "videoId": "R6Zt0DwOWRg",
        "title": "Install an Individual License",
        "url": "https://www.youtube.com/watch?v=R6Zt0DwOWRg",
        "duration": "4:56",
        "durationMinutes": 5,
        "channelName": "MATLAB",
        "index": 35
      },
      {
        "videoId": "-0K7Bhk0bAU",
        "title": "Create a MathWorks Account (Using a MATLAB portal)",
        "url": "https://www.youtube.com/watch?v=-0K7Bhk0bAU",
        "duration": "3:16",
        "durationMinutes": 3,
        "channelName": "MATLAB",
        "index": 36
      }
    ]
  },
  "cloud_computing": {
    "playlistId": "PLt1SIbA8guuvfvUDVLpJepmbnYpOfYCIB",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLt1SIbA8guuvfvUDVLpJepmbnYpOfYCIB",
    "playlistTitle": "AWS Certified Cloud Practitioner",
    "channelName": "Stephane Maarek",
    "totalVideos": 29,
    "videos": [
      {
        "videoId": "kvP_7jT-ImY",
        "title": "NEW AWS Certified Cloud Practitioner Course - 10 HOURS of VIDEO",
        "url": "https://www.youtube.com/watch?v=kvP_7jT-ImY",
        "duration": "0:57",
        "durationMinutes": 1,
        "channelName": "Stephane Maarek",
        "index": 1
      },
      {
        "videoId": "BxHaLBRZWyc",
        "title": "AWS Cloud Introduction",
        "url": "https://www.youtube.com/watch?v=BxHaLBRZWyc",
        "duration": "6:54",
        "durationMinutes": 7,
        "channelName": "Stephane Maarek",
        "index": 2
      },
      {
        "videoId": "eo0sp1xzYCY",
        "title": "Amazon EC2 Basics Introduction",
        "url": "https://www.youtube.com/watch?v=eo0sp1xzYCY",
        "duration": "4:18",
        "durationMinutes": 4,
        "channelName": "Stephane Maarek",
        "index": 3
      },
      {
        "videoId": "APTSi8pZVdQ",
        "title": "AWS IAM MFA Introduction",
        "url": "https://www.youtube.com/watch?v=APTSi8pZVdQ",
        "duration": "4:34",
        "durationMinutes": 5,
        "channelName": "Stephane Maarek",
        "index": 4
      },
      {
        "videoId": "KFtXnCmYx3s",
        "title": "What is Cloud Computing?",
        "url": "https://www.youtube.com/watch?v=KFtXnCmYx3s",
        "duration": "8:08",
        "durationMinutes": 8,
        "channelName": "Stephane Maarek",
        "index": 5
      },
      {
        "videoId": "AB7282pigCQ",
        "title": "The Different Types of Cloud Computing",
        "url": "https://www.youtube.com/watch?v=AB7282pigCQ",
        "duration": "3:39",
        "durationMinutes": 4,
        "channelName": "Stephane Maarek",
        "index": 6
      },
      {
        "videoId": "7DLD443HTM4",
        "title": "AWS IAM Introduction - Users, Groups, Policies",
        "url": "https://www.youtube.com/watch?v=7DLD443HTM4",
        "duration": "3:37",
        "durationMinutes": 4,
        "channelName": "Stephane Maarek",
        "index": 7
      },
      {
        "videoId": "M92fQXvvIf0",
        "title": "AWS IAM Introduction - Roles",
        "url": "https://www.youtube.com/watch?v=M92fQXvvIf0",
        "duration": "1:54",
        "durationMinutes": 2,
        "channelName": "Stephane Maarek",
        "index": 8
      },
      {
        "videoId": "fvz0cphjHjg",
        "title": "AWS Budget Setup Tutorial",
        "url": "https://www.youtube.com/watch?v=fvz0cphjHjg",
        "duration": "3:28",
        "durationMinutes": 3,
        "channelName": "Stephane Maarek",
        "index": 9
      },
      {
        "videoId": "vQiX170k_jk",
        "title": "AWS Console & Services Introduction",
        "url": "https://www.youtube.com/watch?v=vQiX170k_jk",
        "duration": "3:25",
        "durationMinutes": 3,
        "channelName": "Stephane Maarek",
        "index": 10
      },
      {
        "videoId": "HlEv_9-VSxM",
        "title": "AWS Shared Responsibility Model Introduction",
        "url": "https://www.youtube.com/watch?v=HlEv_9-VSxM",
        "duration": "1:51",
        "durationMinutes": 2,
        "channelName": "Stephane Maarek",
        "index": 11
      },
      {
        "videoId": "9R3v3lhfkTk",
        "title": "IAM Users & Groups Tutorial",
        "url": "https://www.youtube.com/watch?v=9R3v3lhfkTk",
        "duration": "6:19",
        "durationMinutes": 6,
        "channelName": "Stephane Maarek",
        "index": 12
      },
      {
        "videoId": "NvogZVWtg5c",
        "title": "IAM Policies Tutorial",
        "url": "https://www.youtube.com/watch?v=NvogZVWtg5c",
        "duration": "5:39",
        "durationMinutes": 6,
        "channelName": "Stephane Maarek",
        "index": 13
      },
      {
        "videoId": "lN14z07twFw",
        "title": "IAM MFA Tutorial",
        "url": "https://www.youtube.com/watch?v=lN14z07twFw",
        "duration": "4:58",
        "durationMinutes": 5,
        "channelName": "Stephane Maarek",
        "index": 14
      },
      {
        "videoId": "lAkadozQwdo",
        "title": "IAM Roles Tutorial",
        "url": "https://www.youtube.com/watch?v=lAkadozQwdo",
        "duration": "2:04",
        "durationMinutes": 2,
        "channelName": "Stephane Maarek",
        "index": 15
      },
      {
        "videoId": "9QGDssApT2w",
        "title": "Security Groups & Classic Ports Introduction",
        "url": "https://www.youtube.com/watch?v=9QGDssApT2w",
        "duration": "4:40",
        "durationMinutes": 5,
        "channelName": "Stephane Maarek",
        "index": 16
      },
      {
        "videoId": "30IWN2lhpE8",
        "title": "Traditional Servers & IT Introduction",
        "url": "https://www.youtube.com/watch?v=30IWN2lhpE8",
        "duration": "6:44",
        "durationMinutes": 7,
        "channelName": "Stephane Maarek",
        "index": 17
      },
      {
        "videoId": "D9a8rm0a2mI",
        "title": "Shared Responsibility Model for IAM Explained",
        "url": "https://www.youtube.com/watch?v=D9a8rm0a2mI",
        "duration": "1:46",
        "durationMinutes": 2,
        "channelName": "Stephane Maarek",
        "index": 18
      },
      {
        "videoId": "zJUG55Oq7x8",
        "title": "Shared Responsibility Model for EC2 Explained",
        "url": "https://www.youtube.com/watch?v=zJUG55Oq7x8",
        "duration": "1:40",
        "durationMinutes": 2,
        "channelName": "Stephane Maarek",
        "index": 19
      },
      {
        "videoId": "quvVrmAjxzQ",
        "title": "IAM Security Tools Tutorial",
        "url": "https://www.youtube.com/watch?v=quvVrmAjxzQ",
        "duration": "2:40",
        "durationMinutes": 3,
        "channelName": "Stephane Maarek",
        "index": 20
      },
      {
        "videoId": "KJ2Z0akeATM",
        "title": "IAM Security Tools Introduction",
        "url": "https://www.youtube.com/watch?v=KJ2Z0akeATM",
        "duration": "1:09",
        "durationMinutes": 1,
        "channelName": "Stephane Maarek",
        "index": 21
      },
      {
        "videoId": "TlCuOjviOhk",
        "title": "IAM Roles on EC2 Instances Tutorial",
        "url": "https://www.youtube.com/watch?v=TlCuOjviOhk",
        "duration": "4:34",
        "durationMinutes": 5,
        "channelName": "Stephane Maarek",
        "index": 22
      },
      {
        "videoId": "WVsgOGdaQwM",
        "title": "IAM Policies Introduction",
        "url": "https://www.youtube.com/watch?v=WVsgOGdaQwM",
        "duration": "3:05",
        "durationMinutes": 3,
        "channelName": "Stephane Maarek",
        "index": 23
      },
      {
        "videoId": "BmkVTOsUadE",
        "title": "IAM Best Practices & Guidelines",
        "url": "https://www.youtube.com/watch?v=BmkVTOsUadE",
        "duration": "1:45",
        "durationMinutes": 2,
        "channelName": "Stephane Maarek",
        "index": 24
      },
      {
        "videoId": "lxSNeF7BAII",
        "title": "EC2 Instance Connect Tutorial",
        "url": "https://www.youtube.com/watch?v=lxSNeF7BAII",
        "duration": "2:44",
        "durationMinutes": 3,
        "channelName": "Stephane Maarek",
        "index": 25
      },
      {
        "videoId": "BmJjQE-l4Jc",
        "title": "AWS CloudShell Tutorial",
        "url": "https://www.youtube.com/watch?v=BmJjQE-l4Jc",
        "duration": "4:08",
        "durationMinutes": 4,
        "channelName": "Stephane Maarek",
        "index": 26
      },
      {
        "videoId": "Rp-A84oh4G8",
        "title": "AWS CLI Tutorial",
        "url": "https://www.youtube.com/watch?v=Rp-A84oh4G8",
        "duration": "3:57",
        "durationMinutes": 4,
        "channelName": "Stephane Maarek",
        "index": 27
      },
      {
        "videoId": "tDchQ0nv7Q4",
        "title": "AWS Access Keys, CLI and SDK Introduction",
        "url": "https://www.youtube.com/watch?v=tDchQ0nv7Q4",
        "duration": "4:19",
        "durationMinutes": 4,
        "channelName": "Stephane Maarek",
        "index": 28
      },
      {
        "videoId": "wNDOErA8WTY",
        "title": "EC2 Instance Purchasing Options Overview",
        "url": "https://www.youtube.com/watch?v=wNDOErA8WTY",
        "duration": "10:06",
        "durationMinutes": 10,
        "channelName": "Stephane Maarek",
        "index": 29
      }
    ]
  },
  "eng_project": {
    "playlistId": "PLOAuB8dR35oeyKU0ojIxD8Muf6Mwc8ugW",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLOAuB8dR35oeyKU0ojIxD8Muf6Mwc8ugW",
    "playlistTitle": "Project Management",
    "channelName": "Engineer4Free",
    "totalVideos": 56,
    "videos": [
      {
        "videoId": "NcOmJSrXYoQ",
        "title": "How to draw a Gantt chart",
        "url": "https://www.youtube.com/watch?v=NcOmJSrXYoQ",
        "duration": "2:31",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 1
      },
      {
        "videoId": "cBa8YPJvTn0",
        "title": "How to draw a Gantt chart with more complicated predecessors",
        "url": "https://www.youtube.com/watch?v=cBa8YPJvTn0",
        "duration": "3:01",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 2
      },
      {
        "videoId": "ZXSC71Cvznk",
        "title": "Advantages & disadvantages of Gantt charts",
        "url": "https://www.youtube.com/watch?v=ZXSC71Cvznk",
        "duration": "3:41",
        "durationMinutes": 4,
        "channelName": "Engineer4Free",
        "index": 3
      },
      {
        "videoId": "TmXBZk6y1lU",
        "title": "How to draw a PDM network diagram",
        "url": "https://www.youtube.com/watch?v=TmXBZk6y1lU",
        "duration": "3:29",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 4
      },
      {
        "videoId": "WVHvsw7rakI",
        "title": "Construct a PDM network diagram when given a table of dependencies",
        "url": "https://www.youtube.com/watch?v=WVHvsw7rakI",
        "duration": "3:06",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 5
      },
      {
        "videoId": "22CN6Xtv-aQ",
        "title": "Construct a table of dependencies when given a PDM network diagram",
        "url": "https://www.youtube.com/watch?v=22CN6Xtv-aQ",
        "duration": "2:43",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 6
      },
      {
        "videoId": "GRlXRYok3oQ",
        "title": "Determine the Early Start (ES) and Early Finish (EF) of activities in a PDM network diagram",
        "url": "https://www.youtube.com/watch?v=GRlXRYok3oQ",
        "duration": "5:38",
        "durationMinutes": 6,
        "channelName": "Engineer4Free",
        "index": 7
      },
      {
        "videoId": "bobDz_Bh3tI",
        "title": "Determine Late Start (LS) and Late Finish (LF) of acitivies in PDM network diagram",
        "url": "https://www.youtube.com/watch?v=bobDz_Bh3tI",
        "duration": "4:00",
        "durationMinutes": 4,
        "channelName": "Engineer4Free",
        "index": 8
      },
      {
        "videoId": "4oDLMs11Exs",
        "title": "Use forward and backward pass to determine project duration and critical path",
        "url": "https://www.youtube.com/watch?v=4oDLMs11Exs",
        "duration": "7:26",
        "durationMinutes": 7,
        "channelName": "Engineer4Free",
        "index": 9
      },
      {
        "videoId": "TDriHWnHkrE",
        "title": "Introduction to CPM network diagrams",
        "url": "https://www.youtube.com/watch?v=TDriHWnHkrE",
        "duration": "7:37",
        "durationMinutes": 8,
        "channelName": "Engineer4Free",
        "index": 10
      },
      {
        "videoId": "gEBMPP0SOnU",
        "title": "How to draw a CPM network diagram",
        "url": "https://www.youtube.com/watch?v=gEBMPP0SOnU",
        "duration": "4:15",
        "durationMinutes": 4,
        "channelName": "Engineer4Free",
        "index": 11
      },
      {
        "videoId": "qPl9W5XIEgM",
        "title": "CPM vs PDM network diagram example",
        "url": "https://www.youtube.com/watch?v=qPl9W5XIEgM",
        "duration": "7:01",
        "durationMinutes": 7,
        "channelName": "Engineer4Free",
        "index": 12
      },
      {
        "videoId": "jmCc5VIMOro",
        "title": "What is Total Float (Total Slack) and how to calculate it in a network diagram",
        "url": "https://www.youtube.com/watch?v=jmCc5VIMOro",
        "duration": "4:02",
        "durationMinutes": 4,
        "channelName": "Engineer4Free",
        "index": 13
      },
      {
        "videoId": "ErsolVw9UKE",
        "title": "What is Free Float (Free Slack) and how to calculate it in a network diagram",
        "url": "https://www.youtube.com/watch?v=ErsolVw9UKE",
        "duration": "6:26",
        "durationMinutes": 6,
        "channelName": "Engineer4Free",
        "index": 14
      },
      {
        "videoId": "NDa-Fq5jeuM",
        "title": "Determine Total Float & Free Float (AKA \"Slack\") of activities in a network diagram",
        "url": "https://www.youtube.com/watch?v=NDa-Fq5jeuM",
        "duration": "7:14",
        "durationMinutes": 7,
        "channelName": "Engineer4Free",
        "index": 15
      },
      {
        "videoId": "NUBGTbWywjk",
        "title": "Lag in network diagrams explained (Project Management)",
        "url": "https://www.youtube.com/watch?v=NUBGTbWywjk",
        "duration": "2:19",
        "durationMinutes": 2,
        "channelName": "Engineer4Free",
        "index": 16
      },
      {
        "videoId": "P-5e0OgH9NE",
        "title": "Logical relationships in network diagrams illustrated",
        "url": "https://www.youtube.com/watch?v=P-5e0OgH9NE",
        "duration": "9:32",
        "durationMinutes": 10,
        "channelName": "Engineer4Free",
        "index": 17
      },
      {
        "videoId": "G5sz_ucbb9A",
        "title": "Finish to Start (FS) network diagram example with lag",
        "url": "https://www.youtube.com/watch?v=G5sz_ucbb9A",
        "duration": "3:06",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 18
      },
      {
        "videoId": "lMWi96SjZ1Y",
        "title": "Start to Start (SS) network diagram example with lag",
        "url": "https://www.youtube.com/watch?v=lMWi96SjZ1Y",
        "duration": "5:34",
        "durationMinutes": 6,
        "channelName": "Engineer4Free",
        "index": 19
      },
      {
        "videoId": "AGYdLUaZvDk",
        "title": "Finish to Finish (FF) network diagram example with lag",
        "url": "https://www.youtube.com/watch?v=AGYdLUaZvDk",
        "duration": "6:14",
        "durationMinutes": 6,
        "channelName": "Engineer4Free",
        "index": 20
      },
      {
        "videoId": "Ex_wD26Ixbc",
        "title": "Start to Finish (SF) network diagram example with lag",
        "url": "https://www.youtube.com/watch?v=Ex_wD26Ixbc",
        "duration": "4:51",
        "durationMinutes": 5,
        "channelName": "Engineer4Free",
        "index": 21
      },
      {
        "videoId": "qTErIV6OqLg",
        "title": "Difficult network diagram example with lag solved",
        "url": "https://www.youtube.com/watch?v=qTErIV6OqLg",
        "duration": "12:37",
        "durationMinutes": 13,
        "channelName": "Engineer4Free",
        "index": 22
      },
      {
        "videoId": "4h09ZT0lT8M",
        "title": "What is a work breakdown structure (WBS)",
        "url": "https://www.youtube.com/watch?v=4h09ZT0lT8M",
        "duration": "3:22",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 23
      },
      {
        "videoId": "Ao8X0nsmqoo",
        "title": "Introduction to PMI numbering system for a work breakdown structure",
        "url": "https://www.youtube.com/watch?v=Ao8X0nsmqoo",
        "duration": "3:27",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 24
      },
      {
        "videoId": "NwyCTXQraLk",
        "title": "Resource histogram explained for project management",
        "url": "https://www.youtube.com/watch?v=NwyCTXQraLk",
        "duration": "4:57",
        "durationMinutes": 5,
        "channelName": "Engineer4Free",
        "index": 25
      },
      {
        "videoId": "sy4D-dYcmT4",
        "title": "Resource constraining example with resource histogram",
        "url": "https://www.youtube.com/watch?v=sy4D-dYcmT4",
        "duration": "4:34",
        "durationMinutes": 5,
        "channelName": "Engineer4Free",
        "index": 26
      },
      {
        "videoId": "yLPzSyBQ3-k",
        "title": "Project crashing explained",
        "url": "https://www.youtube.com/watch?v=yLPzSyBQ3-k",
        "duration": "5:59",
        "durationMinutes": 6,
        "channelName": "Engineer4Free",
        "index": 27
      },
      {
        "videoId": "ZOW2QU_sbJ4",
        "title": "Project crashing full example (part 1/2)",
        "url": "https://www.youtube.com/watch?v=ZOW2QU_sbJ4",
        "duration": "9:36",
        "durationMinutes": 10,
        "channelName": "Engineer4Free",
        "index": 28
      },
      {
        "videoId": "0oBUxrpzWhM",
        "title": "Project crashing full example (part 2/2)",
        "url": "https://www.youtube.com/watch?v=0oBUxrpzWhM",
        "duration": "9:24",
        "durationMinutes": 9,
        "channelName": "Engineer4Free",
        "index": 29
      },
      {
        "videoId": "nazqFo0OqVg",
        "title": "How to draw project S-curve for cumulative costs",
        "url": "https://www.youtube.com/watch?v=nazqFo0OqVg",
        "duration": "6:36",
        "durationMinutes": 7,
        "channelName": "Engineer4Free",
        "index": 30
      },
      {
        "videoId": "1KsuD0fx5Rk",
        "title": "How to draw project S-curve for percent complete",
        "url": "https://www.youtube.com/watch?v=1KsuD0fx5Rk",
        "duration": "3:10",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 31
      },
      {
        "videoId": "uyia1SIjiXM",
        "title": "Compare baseline S-curves for Early Start and Late Start",
        "url": "https://www.youtube.com/watch?v=uyia1SIjiXM",
        "duration": "8:45",
        "durationMinutes": 9,
        "channelName": "Engineer4Free",
        "index": 32
      },
      {
        "videoId": "skb-m8UOKqg",
        "title": "Earned value analysis explained for project management",
        "url": "https://www.youtube.com/watch?v=skb-m8UOKqg",
        "duration": "3:05",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 33
      },
      {
        "videoId": "46FHU8zpNlQ",
        "title": "Cost Performance Index (CPI) and Cost Varience (CV) explained",
        "url": "https://www.youtube.com/watch?v=46FHU8zpNlQ",
        "duration": "2:05",
        "durationMinutes": 2,
        "channelName": "Engineer4Free",
        "index": 34
      },
      {
        "videoId": "O6vr0_ZiMBo",
        "title": "Schedule Performance Index (SPI) and Schedule Variance (SV) explained",
        "url": "https://www.youtube.com/watch?v=O6vr0_ZiMBo",
        "duration": "2:25",
        "durationMinutes": 2,
        "channelName": "Engineer4Free",
        "index": 35
      },
      {
        "videoId": "z7b3SYQuqJM",
        "title": "Earned value analysis worked example",
        "url": "https://www.youtube.com/watch?v=z7b3SYQuqJM",
        "duration": "10:32",
        "durationMinutes": 11,
        "channelName": "Engineer4Free",
        "index": 36
      },
      {
        "videoId": "ZX3Q_xAmrPs",
        "title": "How to interpret an earned value graph",
        "url": "https://www.youtube.com/watch?v=ZX3Q_xAmrPs",
        "duration": "7:49",
        "durationMinutes": 8,
        "channelName": "Engineer4Free",
        "index": 37
      },
      {
        "videoId": "R5ysPoPmYdo",
        "title": "How to make predictions using earned value analysis",
        "url": "https://www.youtube.com/watch?v=R5ysPoPmYdo",
        "duration": "4:21",
        "durationMinutes": 4,
        "channelName": "Engineer4Free",
        "index": 38
      },
      {
        "videoId": "_-rrXdPal8U",
        "title": "How to calculate expected duration, variance, and standard deviation of an activity",
        "url": "https://www.youtube.com/watch?v=_-rrXdPal8U",
        "duration": "3:00",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 39
      },
      {
        "videoId": "K9W2pjbKQC8",
        "title": "How to draw an ADM network diagram for PERT problems",
        "url": "https://www.youtube.com/watch?v=K9W2pjbKQC8",
        "duration": "3:28",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 40
      },
      {
        "videoId": "kEBEfZWXsHU",
        "title": "Complete the forward and backward pass of an ADM network diagram for PERT problems",
        "url": "https://www.youtube.com/watch?v=kEBEfZWXsHU",
        "duration": "3:45",
        "durationMinutes": 4,
        "channelName": "Engineer4Free",
        "index": 41
      },
      {
        "videoId": "USkCBZ_hNxM",
        "title": "How to calculate the expected duration, variance, and standard deviation for the entire project",
        "url": "https://www.youtube.com/watch?v=USkCBZ_hNxM",
        "duration": "3:16",
        "durationMinutes": 3,
        "channelName": "Engineer4Free",
        "index": 42
      },
      {
        "videoId": "dOWQDAcYhPo",
        "title": "What is the probability that a project will finish early or late (PERT)",
        "url": "https://www.youtube.com/watch?v=dOWQDAcYhPo",
        "duration": "7:03",
        "durationMinutes": 7,
        "channelName": "Engineer4Free",
        "index": 43
      },
      {
        "videoId": "xBGJEXPGtvE",
        "title": "What is the probability that an activity will finish early, late, or during some time interval",
        "url": "https://www.youtube.com/watch?v=xBGJEXPGtvE",
        "duration": "8:29",
        "durationMinutes": 8,
        "channelName": "Engineer4Free",
        "index": 44
      },
      {
        "videoId": "WauaFBwTi6c",
        "title": "How to estimate project completion date with at least 95 percent confidence level",
        "url": "https://www.youtube.com/watch?v=WauaFBwTi6c",
        "duration": "5:31",
        "durationMinutes": 6,
        "channelName": "Engineer4Free",
        "index": 45
      },
      {
        "videoId": "o56m8CisD4A",
        "title": "What is the probability that a node will have a certain float slack in PERT problems",
        "url": "https://www.youtube.com/watch?v=o56m8CisD4A",
        "duration": "5:30",
        "durationMinutes": 6,
        "channelName": "Engineer4Free",
        "index": 46
      },
      {
        "videoId": "R5IUNGnM2Fo",
        "title": "How to Draw a Gantt Chart - Example #1",
        "url": "https://www.youtube.com/watch?v=R5IUNGnM2Fo",
        "duration": "4:36",
        "durationMinutes": 5,
        "channelName": "Engineer4Free",
        "index": 47
      },
      {
        "videoId": "2-Zcaq2YFS8",
        "title": "Network Diagram & Gantt Chart - Start with 0 or 1",
        "url": "https://www.youtube.com/watch?v=2-Zcaq2YFS8",
        "duration": "12:04",
        "durationMinutes": 12,
        "channelName": "Engineer4Free",
        "index": 48
      },
      {
        "videoId": "cYz0RMJVNK8",
        "title": "Critical Path of a Project with Multiple Initial Activities",
        "url": "https://www.youtube.com/watch?v=cYz0RMJVNK8",
        "duration": "7:59",
        "durationMinutes": 8,
        "channelName": "Engineer4Free",
        "index": 49
      },
      {
        "videoId": "EvmIJ51NsOg",
        "title": "How to Draw a Gantt Chart - Example #2",
        "url": "https://www.youtube.com/watch?v=EvmIJ51NsOg",
        "duration": "4:13",
        "durationMinutes": 4,
        "channelName": "Engineer4Free",
        "index": 50
      },
      {
        "videoId": "R31K0CMoOho",
        "title": "Critical Path of a Project with Multiple Finishing Activities",
        "url": "https://www.youtube.com/watch?v=R31K0CMoOho",
        "duration": "9:15",
        "durationMinutes": 9,
        "channelName": "Engineer4Free",
        "index": 51
      },
      {
        "videoId": "1sMJ0Dd7U_8",
        "title": "How to Draw a Gantt Chart - Example #3",
        "url": "https://www.youtube.com/watch?v=1sMJ0Dd7U_8",
        "duration": "4:41",
        "durationMinutes": 5,
        "channelName": "Engineer4Free",
        "index": 52
      },
      {
        "videoId": "Xql2U8Gzghw",
        "title": "Critical Path of a Project With Multiple Starts & Finishing Activities",
        "url": "https://www.youtube.com/watch?v=Xql2U8Gzghw",
        "duration": "9:31",
        "durationMinutes": 10,
        "channelName": "Engineer4Free",
        "index": 53
      },
      {
        "videoId": "D9xNrD3APg4",
        "title": "How to Draw a Gantt Chart - Example #4",
        "url": "https://www.youtube.com/watch?v=D9xNrD3APg4",
        "duration": "4:25",
        "durationMinutes": 4,
        "channelName": "Engineer4Free",
        "index": 54
      },
      {
        "videoId": "Yzmpp49KKg0",
        "title": "Multiple Critical Paths Network Diagram",
        "url": "https://www.youtube.com/watch?v=Yzmpp49KKg0",
        "duration": "8:15",
        "durationMinutes": 8,
        "channelName": "Engineer4Free",
        "index": 55
      },
      {
        "videoId": "rxE5kCYYwVs",
        "title": "Gantt Chart and Network Diagram Software",
        "url": "https://www.youtube.com/watch?v=rxE5kCYYwVs",
        "duration": "5:22",
        "durationMinutes": 5,
        "channelName": "Engineer4Free",
        "index": 56
      }
    ]
  },
  "stats_python": {
    "playlistId": "PLiC1doDIe9rCYWmH9wIEYEXXaJ4KAi3jc",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLiC1doDIe9rCYWmH9wIEYEXXaJ4KAi3jc",
    "playlistTitle": "Python for Data Analysis",
    "channelName": "DataDaft",
    "totalVideos": 30,
    "videos": [
      {
        "videoId": "2_6O39UdFi0",
        "title": "Python for Data Analysis: Getting Started",
        "url": "https://www.youtube.com/watch?v=2_6O39UdFi0",
        "duration": "9:52",
        "durationMinutes": 10,
        "channelName": "DataDaft",
        "index": 1
      },
      {
        "videoId": "ita82szjz-A",
        "title": "Python for Data Analysis: Basic Math Operations",
        "url": "https://www.youtube.com/watch?v=ita82szjz-A",
        "duration": "10:32",
        "durationMinutes": 11,
        "channelName": "DataDaft",
        "index": 2
      },
      {
        "videoId": "feHvG3_POW0",
        "title": "Python for Data Analysis: Basic Data Types",
        "url": "https://www.youtube.com/watch?v=feHvG3_POW0",
        "duration": "13:00",
        "durationMinutes": 13,
        "channelName": "DataDaft",
        "index": 3
      },
      {
        "videoId": "V3CQqY5GcGc",
        "title": "Python for Data Analysis: Variables",
        "url": "https://www.youtube.com/watch?v=V3CQqY5GcGc",
        "duration": "8:39",
        "durationMinutes": 9,
        "channelName": "DataDaft",
        "index": 4
      },
      {
        "videoId": "lWO8Zw3I1EU",
        "title": "Python for Data Analysis: Lists",
        "url": "https://www.youtube.com/watch?v=lWO8Zw3I1EU",
        "duration": "21:36",
        "durationMinutes": 22,
        "channelName": "DataDaft",
        "index": 5
      },
      {
        "videoId": "htYih9S85Wc",
        "title": "Python for Data Analysis: Tuples and Strings",
        "url": "https://www.youtube.com/watch?v=htYih9S85Wc",
        "duration": "14:09",
        "durationMinutes": 14,
        "channelName": "DataDaft",
        "index": 6
      },
      {
        "videoId": "sZ_KUpt-zus",
        "title": "Python for Data Analysis: Dictionaries and Sets",
        "url": "https://www.youtube.com/watch?v=sZ_KUpt-zus",
        "duration": "14:04",
        "durationMinutes": 14,
        "channelName": "DataDaft",
        "index": 7
      },
      {
        "videoId": "KJlHh8mBQyY",
        "title": "Python for Data Analysis: Numpy Arrays",
        "url": "https://www.youtube.com/watch?v=KJlHh8mBQyY",
        "duration": "18:36",
        "durationMinutes": 19,
        "channelName": "DataDaft",
        "index": 8
      },
      {
        "videoId": "Dp7mmXLfzD8",
        "title": "Python for Data Analysis: Pandas Data Frames",
        "url": "https://www.youtube.com/watch?v=Dp7mmXLfzD8",
        "duration": "22:59",
        "durationMinutes": 23,
        "channelName": "DataDaft",
        "index": 9
      },
      {
        "videoId": "RYbITgaJYX0",
        "title": "Python for Data Analysis: Reading and Writing Data",
        "url": "https://www.youtube.com/watch?v=RYbITgaJYX0",
        "duration": "13:47",
        "durationMinutes": 14,
        "channelName": "DataDaft",
        "index": 10
      },
      {
        "videoId": "sd0UDj1kmW4",
        "title": "Python for Data Analysis: Control Flow (if, else, for, while)",
        "url": "https://www.youtube.com/watch?v=sd0UDj1kmW4",
        "duration": "20:30",
        "durationMinutes": 21,
        "channelName": "DataDaft",
        "index": 11
      },
      {
        "videoId": "2i4osD9l-Ls",
        "title": "Python for Data Analysis: Functions",
        "url": "https://www.youtube.com/watch?v=2i4osD9l-Ls",
        "duration": "17:26",
        "durationMinutes": 17,
        "channelName": "DataDaft",
        "index": 12
      },
      {
        "videoId": "sOA-P4sYKuc",
        "title": "Python for Data Analysis: List Comprehensions",
        "url": "https://www.youtube.com/watch?v=sOA-P4sYKuc",
        "duration": "17:10",
        "durationMinutes": 17,
        "channelName": "DataDaft",
        "index": 13
      },
      {
        "videoId": "IxxGqoOksJ4",
        "title": "Python for Data Analysis: Exploring and Cleaning Data",
        "url": "https://www.youtube.com/watch?v=IxxGqoOksJ4",
        "duration": "28:22",
        "durationMinutes": 28,
        "channelName": "DataDaft",
        "index": 14
      },
      {
        "videoId": "w7zFa3RAdcs",
        "title": "Python for Data Analysis: Working With Text Data",
        "url": "https://www.youtube.com/watch?v=w7zFa3RAdcs",
        "duration": "25:17",
        "durationMinutes": 25,
        "channelName": "DataDaft",
        "index": 15
      },
      {
        "videoId": "Y1mXf0rXm04",
        "title": "Python for Data Analysis: Preparing Numeric Data",
        "url": "https://www.youtube.com/watch?v=Y1mXf0rXm04",
        "duration": "23:44",
        "durationMinutes": 24,
        "channelName": "DataDaft",
        "index": 16
      },
      {
        "videoId": "fpf0p7-xdbo",
        "title": "Python for Data Analysis: Dealing With Dates",
        "url": "https://www.youtube.com/watch?v=fpf0p7-xdbo",
        "duration": "11:05",
        "durationMinutes": 11,
        "channelName": "DataDaft",
        "index": 17
      },
      {
        "videoId": "cYYeWeRxzOo",
        "title": "Python for Data Analysis: Joining Data",
        "url": "https://www.youtube.com/watch?v=cYYeWeRxzOo",
        "duration": "10:26",
        "durationMinutes": 10,
        "channelName": "DataDaft",
        "index": 18
      },
      {
        "videoId": "UGV-GMIHLdY",
        "title": "Python for Data Analysis: Frequency Tables",
        "url": "https://www.youtube.com/watch?v=UGV-GMIHLdY",
        "duration": "13:17",
        "durationMinutes": 13,
        "channelName": "DataDaft",
        "index": 19
      },
      {
        "videoId": "7CCi_aawEKQ",
        "title": "Python for Data Analysis: Plotting With Pandas",
        "url": "https://www.youtube.com/watch?v=7CCi_aawEKQ",
        "duration": "13:37",
        "durationMinutes": 14,
        "channelName": "DataDaft",
        "index": 20
      },
      {
        "videoId": "3mELSEnGBvA",
        "title": "Python for Data Analysis: Descriptive Statistics",
        "url": "https://www.youtube.com/watch?v=3mELSEnGBvA",
        "duration": "16:30",
        "durationMinutes": 17,
        "channelName": "DataDaft",
        "index": 21
      },
      {
        "videoId": "uial-2girHQ",
        "title": "Python for Data Analysis: Probability Distributions",
        "url": "https://www.youtube.com/watch?v=uial-2girHQ",
        "duration": "32:47",
        "durationMinutes": 33,
        "channelName": "DataDaft",
        "index": 22
      },
      {
        "videoId": "4I2ifomFOec",
        "title": "Python for Data Analysis: Confidence Intervals",
        "url": "https://www.youtube.com/watch?v=4I2ifomFOec",
        "duration": "26:24",
        "durationMinutes": 26,
        "channelName": "DataDaft",
        "index": 23
      },
      {
        "videoId": "CIbJSX-biu0",
        "title": "Python for Data Analysis: Hypothesis Testing and T-Tests",
        "url": "https://www.youtube.com/watch?v=CIbJSX-biu0",
        "duration": "20:07",
        "durationMinutes": 20,
        "channelName": "DataDaft",
        "index": 24
      },
      {
        "videoId": "QE0v3HHcKbs",
        "title": "Python for Data Analysis: Chi-Squared Tests",
        "url": "https://www.youtube.com/watch?v=QE0v3HHcKbs",
        "duration": "17:32",
        "durationMinutes": 18,
        "channelName": "DataDaft",
        "index": 25
      },
      {
        "videoId": "EWYzeZbchR0",
        "title": "Python for Data Analysis: ANOVA",
        "url": "https://www.youtube.com/watch?v=EWYzeZbchR0",
        "duration": "15:40",
        "durationMinutes": 16,
        "channelName": "DataDaft",
        "index": 26
      },
      {
        "videoId": "O0HQnTJhr70",
        "title": "Python for Data Analysis: Linear Regression",
        "url": "https://www.youtube.com/watch?v=O0HQnTJhr70",
        "duration": "28:28",
        "durationMinutes": 28,
        "channelName": "DataDaft",
        "index": 27
      },
      {
        "videoId": "mD10zW8g8Ms",
        "title": "Python for Data Analysis: Logistic Regression",
        "url": "https://www.youtube.com/watch?v=mD10zW8g8Ms",
        "duration": "19:06",
        "durationMinutes": 19,
        "channelName": "DataDaft",
        "index": 28
      },
      {
        "videoId": "C4jDRRzm2aM",
        "title": "Python for Data Analysis: Decision Trees",
        "url": "https://www.youtube.com/watch?v=C4jDRRzm2aM",
        "duration": "13:06",
        "durationMinutes": 13,
        "channelName": "DataDaft",
        "index": 29
      },
      {
        "videoId": "wNIix0YRoOY",
        "title": "Python for Data Analysis: Random Forests",
        "url": "https://www.youtube.com/watch?v=wNIix0YRoOY",
        "duration": "17:20",
        "durationMinutes": 17,
        "channelName": "DataDaft",
        "index": 30
      }
    ]
  },
  "data_cleaning": {
    "playlistId": "PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS",
    "playlistUrl": "https://www.youtube.com/playlist?list=PL-osiE80TeTsWmV9i9c58mdDCSskIFdDS",
    "playlistTitle": "Pandas Tutorials",
    "channelName": "Corey Schafer",
    "totalVideos": 11,
    "videos": [
      {
        "videoId": "ZyhVh-qRZPA",
        "title": "Python Pandas Tutorial (Part 1): Getting Started with Data Analysis - Installation and Loading Data",
        "url": "https://www.youtube.com/watch?v=ZyhVh-qRZPA",
        "duration": "23:01",
        "durationMinutes": 23,
        "channelName": "Corey Schafer",
        "index": 1
      },
      {
        "videoId": "zmdjNSmRXF4",
        "title": "Python Pandas Tutorial (Part 2): DataFrame and Series Basics - Selecting Rows and Columns",
        "url": "https://www.youtube.com/watch?v=zmdjNSmRXF4",
        "duration": "33:35",
        "durationMinutes": 34,
        "channelName": "Corey Schafer",
        "index": 2
      },
      {
        "videoId": "W9XjRYFkkyw",
        "title": "Python Pandas Tutorial (Part 3): Indexes - How to Set, Reset, and Use Indexes",
        "url": "https://www.youtube.com/watch?v=W9XjRYFkkyw",
        "duration": "17:27",
        "durationMinutes": 17,
        "channelName": "Corey Schafer",
        "index": 3
      },
      {
        "videoId": "Lw2rlcxScZY",
        "title": "Python Pandas Tutorial (Part 4): Filtering - Using Conditionals to Filter Rows and Columns",
        "url": "https://www.youtube.com/watch?v=Lw2rlcxScZY",
        "duration": "23:04",
        "durationMinutes": 23,
        "channelName": "Corey Schafer",
        "index": 4
      },
      {
        "videoId": "DCDe29sIKcE",
        "title": "Python Pandas Tutorial (Part 5): Updating Rows and Columns - Modifying Data Within DataFrames",
        "url": "https://www.youtube.com/watch?v=DCDe29sIKcE",
        "duration": "40:03",
        "durationMinutes": 40,
        "channelName": "Corey Schafer",
        "index": 5
      },
      {
        "videoId": "HQ6XO9eT-fc",
        "title": "Python Pandas Tutorial (Part 6): Add/Remove Rows and Columns From DataFrames",
        "url": "https://www.youtube.com/watch?v=HQ6XO9eT-fc",
        "duration": "16:55",
        "durationMinutes": 17,
        "channelName": "Corey Schafer",
        "index": 6
      },
      {
        "videoId": "T11QYVfZoD0",
        "title": "Python Pandas Tutorial (Part 7): Sorting Data",
        "url": "https://www.youtube.com/watch?v=T11QYVfZoD0",
        "duration": "15:40",
        "durationMinutes": 16,
        "channelName": "Corey Schafer",
        "index": 7
      },
      {
        "videoId": "txMdrV1Ut64",
        "title": "Python Pandas Tutorial (Part 8): Grouping and Aggregating - Analyzing and Exploring Your Data",
        "url": "https://www.youtube.com/watch?v=txMdrV1Ut64",
        "duration": "49:06",
        "durationMinutes": 49,
        "channelName": "Corey Schafer",
        "index": 8
      },
      {
        "videoId": "KdmPHEnPJPs",
        "title": "Python Pandas Tutorial (Part 9): Cleaning Data - Casting Datatypes and Handling Missing Values",
        "url": "https://www.youtube.com/watch?v=KdmPHEnPJPs",
        "duration": "31:54",
        "durationMinutes": 32,
        "channelName": "Corey Schafer",
        "index": 9
      },
      {
        "videoId": "UFuo7EHI8zc",
        "title": "Python Pandas Tutorial (Part 10): Working with Dates and Time Series Data",
        "url": "https://www.youtube.com/watch?v=UFuo7EHI8zc",
        "duration": "35:41",
        "durationMinutes": 36,
        "channelName": "Corey Schafer",
        "index": 10
      },
      {
        "videoId": "N6hyN6BW6ao",
        "title": "Python Pandas Tutorial (Part 11): Reading/Writing Data to Different Sources - Excel, JSON, SQL, Etc",
        "url": "https://www.youtube.com/watch?v=N6hyN6BW6ao",
        "duration": "32:45",
        "durationMinutes": 33,
        "channelName": "Corey Schafer",
        "index": 11
      }
    ]
  },
  "data_viz": {
    "playlistId": "PL9n0l8rSshSnragNblKDBsT8Xu3otp3jA",
    "playlistUrl": "https://www.youtube.com/playlist?list=PL9n0l8rSshSnragNblKDBsT8Xu3otp3jA",
    "playlistTitle": "Data Analysis & Visualisation for Beginners (Pandas , Numpy , Matplotlib , Seaborn)",
    "channelName": "The Silicon Guy",
    "totalVideos": 31,
    "videos": [
      {
        "videoId": "aYmcRnmZVGQ",
        "title": "Part 1 : Numpy Introduction and Basic Operations | Numpy Tutorial",
        "url": "https://www.youtube.com/watch?v=aYmcRnmZVGQ",
        "duration": "4:41",
        "durationMinutes": 5,
        "channelName": "The Silicon Guy",
        "index": 1
      },
      {
        "videoId": "tuvF6yt4vJs",
        "title": "Part 2 : Numpy Functions Tutorial np.ones, np.zeros, np.empty | Numpy Tutorial",
        "url": "https://www.youtube.com/watch?v=tuvF6yt4vJs",
        "duration": "3:36",
        "durationMinutes": 4,
        "channelName": "The Silicon Guy",
        "index": 2
      },
      {
        "videoId": "Q51ShODK_aI",
        "title": "Part 3 : Numpy Functions - np.arange(), np.flatten(), np.ravel() | Numpy Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=Q51ShODK_aI",
        "duration": "5:18",
        "durationMinutes": 5,
        "channelName": "The Silicon Guy",
        "index": 3
      },
      {
        "videoId": "dmjtZL9k4hg",
        "title": "Part : 4 Numpy Array Slicing Operations | Numpy Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=dmjtZL9k4hg",
        "duration": "5:24",
        "durationMinutes": 5,
        "channelName": "The Silicon Guy",
        "index": 4
      },
      {
        "videoId": "ILj0XRFJrmY",
        "title": "Part 5 : Numpy Mathematical Operations | Numpy Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=ILj0XRFJrmY",
        "duration": "5:38",
        "durationMinutes": 6,
        "channelName": "The Silicon Guy",
        "index": 5
      },
      {
        "videoId": "AFfp6zbWrt8",
        "title": "Part 6 : Numpy Trigonometric Operations | Numpy Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=AFfp6zbWrt8",
        "duration": "4:50",
        "durationMinutes": 5,
        "channelName": "The Silicon Guy",
        "index": 6
      },
      {
        "videoId": "BlVgUAIU5cM",
        "title": "Part 7 : Numpy Random Operations | Numpy Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=BlVgUAIU5cM",
        "duration": "4:07",
        "durationMinutes": 4,
        "channelName": "The Silicon Guy",
        "index": 7
      },
      {
        "videoId": "Ju4H0mqP5tg",
        "title": "Part 8 : Numpy String Operations | np.char |  Numpy Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=Ju4H0mqP5tg",
        "duration": "3:53",
        "durationMinutes": 4,
        "channelName": "The Silicon Guy",
        "index": 8
      },
      {
        "videoId": "bahRPkGMmos",
        "title": "Part 1 - Pandas Series with Lists/Dictionaries | Pandas Complete Tutorial Playlist",
        "url": "https://www.youtube.com/watch?v=bahRPkGMmos",
        "duration": "8:16",
        "durationMinutes": 8,
        "channelName": "The Silicon Guy",
        "index": 9
      },
      {
        "videoId": "lTqPY4NAFlM",
        "title": "Part 2 - Pandas DataFrame and Reading CSV Files | Pandas Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=lTqPY4NAFlM",
        "duration": "6:45",
        "durationMinutes": 7,
        "channelName": "The Silicon Guy",
        "index": 10
      },
      {
        "videoId": "6S8hItfxw80",
        "title": "Part 3 - Pandas DataFrame Functions | df.head() | df.tail() | Pandas Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=6S8hItfxw80",
        "duration": "8:58",
        "durationMinutes": 9,
        "channelName": "The Silicon Guy",
        "index": 11
      },
      {
        "videoId": "pzJj9uGk7jc",
        "title": "Part 4 - Handling the Null Values | Pandas Complete Tutorial | Missing Values",
        "url": "https://www.youtube.com/watch?v=pzJj9uGk7jc",
        "duration": "7:08",
        "durationMinutes": 7,
        "channelName": "The Silicon Guy",
        "index": 12
      },
      {
        "videoId": "hjfdzjcXKlI",
        "title": "Part 5 - Filling the Null Values | df.fillna() | Pandas Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=hjfdzjcXKlI",
        "duration": "8:26",
        "durationMinutes": 8,
        "channelName": "The Silicon Guy",
        "index": 13
      },
      {
        "videoId": "Lf0rqNMWLmU",
        "title": "Part 6 - replace() Function in Pandas | Pandas Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=Lf0rqNMWLmU",
        "duration": "8:55",
        "durationMinutes": 9,
        "channelName": "The Silicon Guy",
        "index": 14
      },
      {
        "videoId": "WgPd_oU3Cy4",
        "title": "Part 7 - loc() and iloc() function in Pandas | Pandas Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=WgPd_oU3Cy4",
        "duration": "10:29",
        "durationMinutes": 10,
        "channelName": "The Silicon Guy",
        "index": 15
      },
      {
        "videoId": "wr-4NYGzB2o",
        "title": "Part 8 - groupby() and merge() function in Pandas | Pandas Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=wr-4NYGzB2o",
        "duration": "11:05",
        "durationMinutes": 11,
        "channelName": "The Silicon Guy",
        "index": 16
      },
      {
        "videoId": "po7QkERIpaE",
        "title": "Part 9 - append() function in Pandas | Pandas Complete Tutorial | Data Analysis Library",
        "url": "https://www.youtube.com/watch?v=po7QkERIpaE",
        "duration": "4:51",
        "durationMinutes": 5,
        "channelName": "The Silicon Guy",
        "index": 17
      },
      {
        "videoId": "d8WxmhDlQ54",
        "title": "Part 10 - Pivot Table in Pandas | Complete Tutorial of Pandas | Data Analysis Library",
        "url": "https://www.youtube.com/watch?v=d8WxmhDlQ54",
        "duration": "5:04",
        "durationMinutes": 5,
        "channelName": "The Silicon Guy",
        "index": 18
      },
      {
        "videoId": "G0ICwVsH8MQ",
        "title": "Line Plot in Seaborn | Part 1 | Seaborn Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=G0ICwVsH8MQ",
        "duration": "15:14",
        "durationMinutes": 15,
        "channelName": "The Silicon Guy",
        "index": 19
      },
      {
        "videoId": "hRvA6Hao29U",
        "title": "Dist Plot | Part 2 | Complete Seaborn Tutorial | Beginner to Advanced",
        "url": "https://www.youtube.com/watch?v=hRvA6Hao29U",
        "duration": "12:42",
        "durationMinutes": 13,
        "channelName": "The Silicon Guy",
        "index": 20
      },
      {
        "videoId": "AD-GjfyAslg",
        "title": "Scatter Plot | Part 3 | Complete Seaborn Tutorial | Beginner to Advanced",
        "url": "https://www.youtube.com/watch?v=AD-GjfyAslg",
        "duration": "7:27",
        "durationMinutes": 7,
        "channelName": "The Silicon Guy",
        "index": 21
      },
      {
        "videoId": "xVP17KndejM",
        "title": "Bar Plot | Part 4 | Complete Seaborn Tutorial | Beginner to Advanced",
        "url": "https://www.youtube.com/watch?v=xVP17KndejM",
        "duration": "8:08",
        "durationMinutes": 8,
        "channelName": "The Silicon Guy",
        "index": 22
      },
      {
        "videoId": "TE_SgpmvM6I",
        "title": "Heatmaps in Seaborn | Part 5 | Complete Seaborn Series",
        "url": "https://www.youtube.com/watch?v=TE_SgpmvM6I",
        "duration": "12:28",
        "durationMinutes": 12,
        "channelName": "The Silicon Guy",
        "index": 23
      },
      {
        "videoId": "wBa7ZJWT9ys",
        "title": "Matplotlib Complete Tutorial Playlist | Part 0 | Introduction",
        "url": "https://www.youtube.com/watch?v=wBa7ZJWT9ys",
        "duration": "3:33",
        "durationMinutes": 4,
        "channelName": "The Silicon Guy",
        "index": 24
      },
      {
        "videoId": "VG0_ZYqnN3A",
        "title": "Scatter Plot in Matplotlib | Complete Tutorial Playlist | Data Visualisation",
        "url": "https://www.youtube.com/watch?v=VG0_ZYqnN3A",
        "duration": "15:20",
        "durationMinutes": 15,
        "channelName": "The Silicon Guy",
        "index": 25
      },
      {
        "videoId": "Tw5ZU9rR7rQ",
        "title": "Line Plot in Matplotlib | Complete Tutorial | Data Visualisation and Analysis",
        "url": "https://www.youtube.com/watch?v=Tw5ZU9rR7rQ",
        "duration": "8:44",
        "durationMinutes": 9,
        "channelName": "The Silicon Guy",
        "index": 26
      },
      {
        "videoId": "g_dy3Jb-Kc0",
        "title": "Bar Plot in Matplotlib | Complete Data Visualisation Playlist | Fully Explained",
        "url": "https://www.youtube.com/watch?v=g_dy3Jb-Kc0",
        "duration": "14:49",
        "durationMinutes": 15,
        "channelName": "The Silicon Guy",
        "index": 27
      },
      {
        "videoId": "Uz5HzirbaHM",
        "title": "Hist Plot in Matplotlib | Complete Tutorial of Data Visualisation using Matplotlib",
        "url": "https://www.youtube.com/watch?v=Uz5HzirbaHM",
        "duration": "12:05",
        "durationMinutes": 12,
        "channelName": "The Silicon Guy",
        "index": 28
      },
      {
        "videoId": "BMZFPhDaYhM",
        "title": "Pie Plot in Matplotlib | Complete Tutorial of Data Visualisation | Full Explanation",
        "url": "https://www.youtube.com/watch?v=BMZFPhDaYhM",
        "duration": "11:04",
        "durationMinutes": 11,
        "channelName": "The Silicon Guy",
        "index": 29
      },
      {
        "videoId": "4EhfRypBr-U",
        "title": "Subplot Tutorial and Saving Graphs in Matplotlib | Complete Tutorial",
        "url": "https://www.youtube.com/watch?v=4EhfRypBr-U",
        "duration": "7:14",
        "durationMinutes": 7,
        "channelName": "The Silicon Guy",
        "index": 30
      },
      {
        "videoId": "WCZ_syEPUEU",
        "title": "Showing Images in Matplotlib | Imshow Function | Complete Matplotlib Series",
        "url": "https://www.youtube.com/watch?v=WCZ_syEPUEU",
        "duration": "6:35",
        "durationMinutes": 7,
        "channelName": "The Silicon Guy",
        "index": 31
      }
    ]
  },
  "eda": {
    "playlistId": "PLWKjhJtqVAblvI1i46ScbKV2jH1gdL7VQ",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLWKjhJtqVAblvI1i46ScbKV2jH1gdL7VQ",
    "playlistTitle": "Data Analysis with Python Course",
    "channelName": "freeCodeCamp.org",
    "totalVideos": 6,
    "videos": [
      {
        "videoId": "EsDFiZPljYo",
        "title": "Data Analysis with Python: Part 1 of 6 (Live Course)",
        "url": "https://www.youtube.com/watch?v=EsDFiZPljYo",
        "duration": "1:09:15",
        "durationMinutes": 69,
        "channelName": "freeCodeCamp.org",
        "index": 1
      },
      {
        "videoId": "JOKJ6g3gUFE",
        "title": "Data Analysis with Python: Part 2 of 6 - Python Functions and Working with Files (Live Course)",
        "url": "https://www.youtube.com/watch?v=JOKJ6g3gUFE",
        "duration": "2:12:48",
        "durationMinutes": 133,
        "channelName": "freeCodeCamp.org",
        "index": 2
      },
      {
        "videoId": "NlZXAytUeeE",
        "title": "Data Analysis with Python: Part 3 of 6 Numerical Computing with Numpy (Live Course)",
        "url": "https://www.youtube.com/watch?v=NlZXAytUeeE",
        "duration": "2:05:14",
        "durationMinutes": 125,
        "channelName": "freeCodeCamp.org",
        "index": 3
      },
      {
        "videoId": "b2mLDkMSyn4",
        "title": "Data Analysis with Python: Part 4 of 6 - Analyzing tabular data with Pandas",
        "url": "https://www.youtube.com/watch?v=b2mLDkMSyn4",
        "duration": "2:03:55",
        "durationMinutes": 124,
        "channelName": "freeCodeCamp.org",
        "index": 4
      },
      {
        "videoId": "bybjFBOBJlg",
        "title": "Data Analysis with Python: Part 5 of 6 - Visualization with Matplotlib and Seaborn (Live Course)",
        "url": "https://www.youtube.com/watch?v=bybjFBOBJlg",
        "duration": "2:16:52",
        "durationMinutes": 137,
        "channelName": "freeCodeCamp.org",
        "index": 5
      },
      {
        "videoId": "XRKIa4k0h2E",
        "title": "Data Analysis with Python: Part 6 of 6 - Exploratory Data Analysis - A Case Study [Live Course]",
        "url": "https://www.youtube.com/watch?v=XRKIa4k0h2E",
        "duration": "2:18:16",
        "durationMinutes": 138,
        "channelName": "freeCodeCamp.org",
        "index": 6
      }
    ]
  },
  "stats_model": {
    "playlistId": "PLblh5JKOoLUIzaEkCLIUxQFjPIlapw8nU",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLblh5JKOoLUIzaEkCLIUxQFjPIlapw8nU",
    "playlistTitle": "Linear Regression and Linear Models",
    "channelName": "StatQuest with Josh Starmer",
    "totalVideos": 9,
    "videos": [
      {
        "videoId": "aFDOzpTeg0s",
        "title": "The Essence of Linear Regression!!!",
        "url": "https://www.youtube.com/watch?v=aFDOzpTeg0s",
        "duration": "32:01",
        "durationMinutes": 32,
        "channelName": "StatQuest with Josh Starmer",
        "index": 1
      },
      {
        "videoId": "2AQKmw14mHM",
        "title": "R-squared, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=2AQKmw14mHM",
        "duration": "11:01",
        "durationMinutes": 11,
        "channelName": "StatQuest with Josh Starmer",
        "index": 2
      },
      {
        "videoId": "PaFPbb66DxQ",
        "title": "The Main Ideas of Fitting a Line to Data (The Main Ideas of Least Squares and Linear Regression.)",
        "url": "https://www.youtube.com/watch?v=PaFPbb66DxQ",
        "duration": "9:22",
        "durationMinutes": 9,
        "channelName": "StatQuest with Josh Starmer",
        "index": 3
      },
      {
        "videoId": "7ArmBVF2dCs",
        "title": "Linear Regression, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=7ArmBVF2dCs",
        "duration": "27:27",
        "durationMinutes": 27,
        "channelName": "StatQuest with Josh Starmer",
        "index": 4
      },
      {
        "videoId": "zITIFTsivN8",
        "title": "Multiple Regression, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=zITIFTsivN8",
        "duration": "5:25",
        "durationMinutes": 5,
        "channelName": "StatQuest with Josh Starmer",
        "index": 5
      },
      {
        "videoId": "NF5_btOaCig",
        "title": "Using Linear Models for t-tests and ANOVA, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=NF5_btOaCig",
        "duration": "11:38",
        "durationMinutes": 12,
        "channelName": "StatQuest with Josh Starmer",
        "index": 6
      },
      {
        "videoId": "CqLGvwi-5Pc",
        "title": "Design Matrices For Linear Models, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=CqLGvwi-5Pc",
        "duration": "14:40",
        "durationMinutes": 15,
        "channelName": "StatQuest with Josh Starmer",
        "index": 7
      },
      {
        "videoId": "u1cc1r_Y7M0",
        "title": "Linear Regression in R, Step-by-Step",
        "url": "https://www.youtube.com/watch?v=u1cc1r_Y7M0",
        "duration": "5:01",
        "durationMinutes": 5,
        "channelName": "StatQuest with Josh Starmer",
        "index": 8
      },
      {
        "videoId": "hokALdIst8k",
        "title": "Multiple Regression in R, Step-by-Step!!!",
        "url": "https://www.youtube.com/watch?v=hokALdIst8k",
        "duration": "7:43",
        "durationMinutes": 8,
        "channelName": "StatQuest with Josh Starmer",
        "index": 9
      }
    ]
  },
  "adv_analytics": {
    "playlistId": "PLunlGNVWDAaadOxGTeoPK5SAc4sOx7Ss2",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLunlGNVWDAaadOxGTeoPK5SAc4sOx7Ss2",
    "playlistTitle": "Complete Time Series Analysis Course for Data Analysts and Data Scientist | Time Series Forecasting",
    "channelName": "Tech Classes",
    "totalVideos": 14,
    "videos": [
      {
        "videoId": "qnAWC-18gfI",
        "title": "Time Series Analysis for Data Analysts | Data Scientists | Complete Syllabus | Part 1",
        "url": "https://www.youtube.com/watch?v=qnAWC-18gfI",
        "duration": "11:28",
        "durationMinutes": 11,
        "channelName": "Tech Classes",
        "index": 1
      },
      {
        "videoId": "r5Zqu1wwLLM",
        "title": "Time Series Data | Time Series Analysis | Data Analysts | Data Scientists | Part 2",
        "url": "https://www.youtube.com/watch?v=r5Zqu1wwLLM",
        "duration": "10:55",
        "durationMinutes": 11,
        "channelName": "Tech Classes",
        "index": 2
      },
      {
        "videoId": "XXPBcxlJtQk",
        "title": "Classical Time Series Decomposition | Additive | Multiplicative | Trend | Seasonality | Residual",
        "url": "https://www.youtube.com/watch?v=XXPBcxlJtQk",
        "duration": "15:09",
        "durationMinutes": 15,
        "channelName": "Tech Classes",
        "index": 3
      },
      {
        "videoId": "-tDK3tinctU",
        "title": "STL Decomposition using LOESS | Time Series Decomposition | Time Series Analysis | Part 4",
        "url": "https://www.youtube.com/watch?v=-tDK3tinctU",
        "duration": "6:23",
        "durationMinutes": 6,
        "channelName": "Tech Classes",
        "index": 4
      },
      {
        "videoId": "Da-nWryjdrw",
        "title": "Stationarity in Time Series Analysis | Weak and Strict Stationarity | Part 5",
        "url": "https://www.youtube.com/watch?v=Da-nWryjdrw",
        "duration": "14:01",
        "durationMinutes": 14,
        "channelName": "Tech Classes",
        "index": 5
      },
      {
        "videoId": "7-Jy9NZxrb4",
        "title": "ADF | KPSS | KS Tests | Stationarity Tests in Time Series Analysis | Part 6 | Python",
        "url": "https://www.youtube.com/watch?v=7-Jy9NZxrb4",
        "duration": "14:24",
        "durationMinutes": 14,
        "channelName": "Tech Classes",
        "index": 6
      },
      {
        "videoId": "eC2tS8-a9Ak",
        "title": "Making Time Series Data, Stationary | Differencing | Transformation | Detrending | Part 7 | Python",
        "url": "https://www.youtube.com/watch?v=eC2tS8-a9Ak",
        "duration": "17:43",
        "durationMinutes": 18,
        "channelName": "Tech Classes",
        "index": 7
      },
      {
        "videoId": "0a5eXomavzw",
        "title": "White Noise | Random Walk | Ljung Box Test | Time Series Analysis | Part 8",
        "url": "https://www.youtube.com/watch?v=0a5eXomavzw",
        "duration": "7:46",
        "durationMinutes": 8,
        "channelName": "Tech Classes",
        "index": 8
      },
      {
        "videoId": "zB4nuPKCRmI",
        "title": "All Forecasting Models in ONE Video | AR | MA | ARMA | ARIMA | SARIMA | VAR | VMA | VARIMA | Part 9",
        "url": "https://www.youtube.com/watch?v=zB4nuPKCRmI",
        "duration": "32:48",
        "durationMinutes": 33,
        "channelName": "Tech Classes",
        "index": 9
      },
      {
        "videoId": "jqJVOECJUYQ",
        "title": "Moving Average | Exponential Smoothing | Weighted Moving Average | Time Series Analysis | Part 10",
        "url": "https://www.youtube.com/watch?v=jqJVOECJUYQ",
        "duration": "13:30",
        "durationMinutes": 14,
        "channelName": "Tech Classes",
        "index": 10
      },
      {
        "videoId": "EU8yO5WIOrg",
        "title": "Autocorrelation (ACF) | Partial Autocorrelation (PACF) | With Examples and Python Implementation",
        "url": "https://www.youtube.com/watch?v=EU8yO5WIOrg",
        "duration": "14:33",
        "durationMinutes": 15,
        "channelName": "Tech Classes",
        "index": 11
      },
      {
        "videoId": "UAWrbUbQtp8",
        "title": "Model Evaluation Metrics | MAE | MAPE | MSE | RMSE | AIC | BIC | Part 12",
        "url": "https://www.youtube.com/watch?v=UAWrbUbQtp8",
        "duration": "9:00",
        "durationMinutes": 9,
        "channelName": "Tech Classes",
        "index": 12
      },
      {
        "videoId": "A3fowDMo8mM",
        "title": "Complete Time Series Analysis for Data Science | Data Analysis | Full Crash Course | Statistics",
        "url": "https://www.youtube.com/watch?v=A3fowDMo8mM",
        "duration": "2:54:34",
        "durationMinutes": 175,
        "channelName": "Tech Classes",
        "index": 13
      },
      {
        "videoId": "IY8HZ2Z_sn4",
        "title": "Data Analyst Portfolio Project | Stock Analysis Forecasting | Time Series Analysis | End-to-End",
        "url": "https://www.youtube.com/watch?v=IY8HZ2Z_sn4",
        "duration": "37:59",
        "durationMinutes": 38,
        "channelName": "Tech Classes",
        "index": 14
      }
    ]
  },
  "ds_project": {
    "playlistId": "PLZoTAELRMXVPS-dOaVbAux22vzqdgoGhG",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLZoTAELRMXVPS-dOaVbAux22vzqdgoGhG",
    "playlistTitle": "End To End Data Science Playlist- Get Prepared With Industry Ready Projects",
    "channelName": "Krish Naik",
    "totalVideos": 21,
    "videos": [
      {
        "videoId": "S_F_c9e2bz4",
        "title": "Now you Can Crack Any ML Interviews- Announcing 7 Days End To End ML Project With Deployment",
        "url": "https://www.youtube.com/watch?v=S_F_c9e2bz4",
        "duration": "4:25",
        "durationMinutes": 4,
        "channelName": "Krish Naik",
        "index": 1
      },
      {
        "videoId": "Rv6UFGNmNZg",
        "title": "Tutorial 1- End To End ML Project With Deployment-Github And Code Set Up",
        "url": "https://www.youtube.com/watch?v=Rv6UFGNmNZg",
        "duration": "39:01",
        "durationMinutes": 39,
        "channelName": "Krish Naik",
        "index": 2
      },
      {
        "videoId": "sDWL30CzJT8",
        "title": "Tutorial 2- End To End ML Project With Deployment-Project Structure, Logging And Exception Handling",
        "url": "https://www.youtube.com/watch?v=sDWL30CzJT8",
        "duration": "33:43",
        "durationMinutes": 34,
        "channelName": "Krish Naik",
        "index": 3
      },
      {
        "videoId": "gqqGdu1P2FM",
        "title": "Tutorial 3-End To End ML Project With Deployment-Project Problem Statement,EDA And Model Training",
        "url": "https://www.youtube.com/watch?v=gqqGdu1P2FM",
        "duration": "38:57",
        "durationMinutes": 39,
        "channelName": "Krish Naik",
        "index": 4
      },
      {
        "videoId": "_0v1UK7smBc",
        "title": "Tutorial 4-End To End ML Project With Deployment- Data Ingestion Implementation Line By Line",
        "url": "https://www.youtube.com/watch?v=_0v1UK7smBc",
        "duration": "26:33",
        "durationMinutes": 27,
        "channelName": "Krish Naik",
        "index": 5
      },
      {
        "videoId": "Zs2BZkgoivM",
        "title": "Tutorial 5-End To End ML Project-Data Transformation Implementation Using Pipelines",
        "url": "https://www.youtube.com/watch?v=Zs2BZkgoivM",
        "duration": "33:37",
        "durationMinutes": 34,
        "channelName": "Krish Naik",
        "index": 6
      },
      {
        "videoId": "EAWR1kFtEGo",
        "title": "Tutorial 6-End To End ML Project-Model Training And Model Evaluating Component",
        "url": "https://www.youtube.com/watch?v=EAWR1kFtEGo",
        "duration": "26:16",
        "durationMinutes": 26,
        "channelName": "Krish Naik",
        "index": 7
      },
      {
        "videoId": "oMZA8v4JECY",
        "title": "Tutorial 7-End To End ML Project-Model Hyperparameter Tuning",
        "url": "https://www.youtube.com/watch?v=oMZA8v4JECY",
        "duration": "8:05",
        "durationMinutes": 8,
        "channelName": "Krish Naik",
        "index": 8
      },
      {
        "videoId": "d6Jw5hGb65Y",
        "title": "Tutorial 8-End To End ML Project-Create Prediction Pipeline Using Flask Web APP",
        "url": "https://www.youtube.com/watch?v=d6Jw5hGb65Y",
        "duration": "28:08",
        "durationMinutes": 28,
        "channelName": "Krish Naik",
        "index": 9
      },
      {
        "videoId": "gbJn2Ls2QsI",
        "title": "Tutorial 9-End To End ML Project-Deployment In AWS Cloud Using CICD Pipelines",
        "url": "https://www.youtube.com/watch?v=gbJn2Ls2QsI",
        "duration": "17:57",
        "durationMinutes": 18,
        "channelName": "Krish Naik",
        "index": 10
      },
      {
        "videoId": "SkzmbeYCtiU",
        "title": "Tutorial 10- Deployment Of ML Application In Azure Cloud Using Github Actions",
        "url": "https://www.youtube.com/watch?v=SkzmbeYCtiU",
        "duration": "13:28",
        "durationMinutes": 13,
        "channelName": "Krish Naik",
        "index": 11
      },
      {
        "videoId": "Xniji2m85LY",
        "title": "Tutorial 11- How To Deploy End To End ML Projects In Production AWS Cloud Using CI CD Pipeline",
        "url": "https://www.youtube.com/watch?v=Xniji2m85LY",
        "duration": "45:35",
        "durationMinutes": 46,
        "channelName": "Krish Naik",
        "index": 12
      },
      {
        "videoId": "g687fRBNNGo",
        "title": "Tutorial 12- Step By Step Production Grade Machine Learning Projects Deployment Azure Web App MLOPS",
        "url": "https://www.youtube.com/watch?v=g687fRBNNGo",
        "duration": "26:16",
        "durationMinutes": 26,
        "channelName": "Krish Naik",
        "index": 13
      },
      {
        "videoId": "p1bfK8ZJgkE",
        "title": "End To End Deep Learning Project Using MLOPS DVC Pipeline With Deployments Azure And AWS- Krish Naik",
        "url": "https://www.youtube.com/watch?v=p1bfK8ZJgkE",
        "duration": "3:51:00",
        "durationMinutes": 231,
        "channelName": "Krish Naik",
        "index": 14
      },
      {
        "videoId": "p7V4Aa7qEpw",
        "title": "End To End NLP Project Implementation With Deployment Github Action- Text Summarization- Krish Naik",
        "url": "https://www.youtube.com/watch?v=p7V4Aa7qEpw",
        "duration": "3:38:04",
        "durationMinutes": 218,
        "channelName": "Krish Naik",
        "index": 15
      },
      {
        "videoId": "Le-A72NjaWs",
        "title": "End To End Machine Learning Project Implementation Using AWS Sagemaker",
        "url": "https://www.youtube.com/watch?v=Le-A72NjaWs",
        "duration": "40:25",
        "durationMinutes": 40,
        "channelName": "Krish Naik",
        "index": 16
      },
      {
        "videoId": "r8l31swbU1g",
        "title": "End To End Cell Segmentation Using Yolo V8 With Deployment- PArt 1",
        "url": "https://www.youtube.com/watch?v=r8l31swbU1g",
        "duration": "37:44",
        "durationMinutes": 38,
        "channelName": "Krish Naik",
        "index": 17
      },
      {
        "videoId": "eiK-6ZhphiA",
        "title": "End To End Cell Segmentation Using Yolo V8 With Deployment- Part 2",
        "url": "https://www.youtube.com/watch?v=eiK-6ZhphiA",
        "duration": "1:50:30",
        "durationMinutes": 111,
        "channelName": "Krish Naik",
        "index": 18
      },
      {
        "videoId": "_FpT1cwcSLg",
        "title": "Getting Started With LangChain In 20 Minutes- Build Celebrity Search Application",
        "url": "https://www.youtube.com/watch?v=_FpT1cwcSLg",
        "duration": "43:23",
        "durationMinutes": 43,
        "channelName": "Krish Naik",
        "index": 19
      },
      {
        "videoId": "tv7rn5AsxFY",
        "title": "Build Python LLM apps in minutes Using Chainlit ⚡️",
        "url": "https://www.youtube.com/watch?v=tv7rn5AsxFY",
        "duration": "13:51",
        "durationMinutes": 14,
        "channelName": "Krish Naik",
        "index": 20
      },
      {
        "videoId": "pxk1Fr33-L4",
        "title": "End To End MLOPS Data Science Project Implementation With Deployment",
        "url": "https://www.youtube.com/watch?v=pxk1Fr33-L4",
        "duration": "2:32:35",
        "durationMinutes": 153,
        "channelName": "Krish Naik",
        "index": 21
      }
    ]
  },
  "lab_safety": {
    "playlistId": "PL4qaj9envIYnBaQSPpcOMUqWiQUAgPoMq",
    "playlistUrl": "https://www.youtube.com/playlist?list=PL4qaj9envIYnBaQSPpcOMUqWiQUAgPoMq",
    "playlistTitle": "Lab Safety",
    "channelName": "BioNetwork",
    "totalVideos": 7,
    "videos": [
      {
        "videoId": "GjAD83B4JaY",
        "title": "Proper Dress and PPE / Lab Safety Video Part 1",
        "url": "https://www.youtube.com/watch?v=GjAD83B4JaY",
        "duration": "3:09",
        "durationMinutes": 3,
        "channelName": "BioNetwork",
        "index": 1
      },
      {
        "videoId": "IiHEYtnKfF0",
        "title": "Safety Equipment / Lab Safety Video Part 2",
        "url": "https://www.youtube.com/watch?v=IiHEYtnKfF0",
        "duration": "3:50",
        "durationMinutes": 4,
        "channelName": "BioNetwork",
        "index": 2
      },
      {
        "videoId": "e7VkIuiT1kU",
        "title": "Behavior / Lab Safety Video Part 3",
        "url": "https://www.youtube.com/watch?v=e7VkIuiT1kU",
        "duration": "1:59",
        "durationMinutes": 2,
        "channelName": "BioNetwork",
        "index": 3
      },
      {
        "videoId": "8queMM7VVfw",
        "title": "Chemical Hazards / Lab Safety Video Part 4",
        "url": "https://www.youtube.com/watch?v=8queMM7VVfw",
        "duration": "3:55",
        "durationMinutes": 4,
        "channelName": "BioNetwork",
        "index": 4
      },
      {
        "videoId": "uiB8qnlZTAM",
        "title": "Safe Chemical Handling / Lab Safety Video Part 5",
        "url": "https://www.youtube.com/watch?v=uiB8qnlZTAM",
        "duration": "3:45",
        "durationMinutes": 4,
        "channelName": "BioNetwork",
        "index": 5
      },
      {
        "videoId": "q8UiamEWz4Q",
        "title": "Other General Hazards / Lab Safety Video Part 6",
        "url": "https://www.youtube.com/watch?v=q8UiamEWz4Q",
        "duration": "2:39",
        "durationMinutes": 3,
        "channelName": "BioNetwork",
        "index": 6
      },
      {
        "videoId": "0nQOvmE2mZY",
        "title": "Lab Safety Survey",
        "url": "https://www.youtube.com/watch?v=0nQOvmE2mZY",
        "duration": "3:42",
        "durationMinutes": 4,
        "channelName": "BioNetwork",
        "index": 7
      }
    ]
  },
  "sci_comm": {
    "playlistId": "PL8yeejfiNxNBT2rTomRjmWNlgh4DBmHST",
    "playlistUrl": "https://www.youtube.com/playlist?list=PL8yeejfiNxNBT2rTomRjmWNlgh4DBmHST",
    "playlistTitle": "Stanford Scientific Writing Course",
    "channelName": "sciwrite stanford",
    "totalVideos": 46,
    "videos": [
      {
        "videoId": "x33Km7hRzP0",
        "title": "Sainani SciWrite 1.1",
        "url": "https://www.youtube.com/watch?v=x33Km7hRzP0",
        "duration": "12:35",
        "durationMinutes": 13,
        "channelName": "sciwrite stanford",
        "index": 1
      },
      {
        "videoId": "Tf0hJn7XWCs",
        "title": "Sainani SciWrite 1.2",
        "url": "https://www.youtube.com/watch?v=Tf0hJn7XWCs",
        "duration": "7:54",
        "durationMinutes": 8,
        "channelName": "sciwrite stanford",
        "index": 2
      },
      {
        "videoId": "BAuxFWGORAM",
        "title": "Sainani SciWrite 1.3",
        "url": "https://www.youtube.com/watch?v=BAuxFWGORAM",
        "duration": "8:16",
        "durationMinutes": 8,
        "channelName": "sciwrite stanford",
        "index": 3
      },
      {
        "videoId": "5ipMnCBifec",
        "title": "Sainani SciWrite 1.4",
        "url": "https://www.youtube.com/watch?v=5ipMnCBifec",
        "duration": "15:25",
        "durationMinutes": 15,
        "channelName": "sciwrite stanford",
        "index": 4
      },
      {
        "videoId": "w0R3Jr5qFUM",
        "title": "Sainani SciWrite 1.5",
        "url": "https://www.youtube.com/watch?v=w0R3Jr5qFUM",
        "duration": "4:42",
        "durationMinutes": 5,
        "channelName": "sciwrite stanford",
        "index": 5
      },
      {
        "videoId": "68N-xrlzK64",
        "title": "Sainani SciWrite 1.6",
        "url": "https://www.youtube.com/watch?v=68N-xrlzK64",
        "duration": "9:54",
        "durationMinutes": 10,
        "channelName": "sciwrite stanford",
        "index": 6
      },
      {
        "videoId": "aZqjYzW-jtw",
        "title": "Sainani SciWrite 2.1",
        "url": "https://www.youtube.com/watch?v=aZqjYzW-jtw",
        "duration": "15:23",
        "durationMinutes": 15,
        "channelName": "sciwrite stanford",
        "index": 7
      },
      {
        "videoId": "tQHSp5VW63A",
        "title": "Sainani SciWrite 2.2",
        "url": "https://www.youtube.com/watch?v=tQHSp5VW63A",
        "duration": "8:43",
        "durationMinutes": 9,
        "channelName": "sciwrite stanford",
        "index": 8
      },
      {
        "videoId": "XwBzeTfymBU",
        "title": "Sainani SciWrite 2.3",
        "url": "https://www.youtube.com/watch?v=XwBzeTfymBU",
        "duration": "5:10",
        "durationMinutes": 5,
        "channelName": "sciwrite stanford",
        "index": 9
      },
      {
        "videoId": "VnAsdOG_1Tw",
        "title": "Sainani SciWrite 2.4",
        "url": "https://www.youtube.com/watch?v=VnAsdOG_1Tw",
        "duration": "12:09",
        "durationMinutes": 12,
        "channelName": "sciwrite stanford",
        "index": 10
      },
      {
        "videoId": "LP_XGJgzWRo",
        "title": "Sainani SciWrite 2.5",
        "url": "https://www.youtube.com/watch?v=LP_XGJgzWRo",
        "duration": "29:17",
        "durationMinutes": 29,
        "channelName": "sciwrite stanford",
        "index": 11
      },
      {
        "videoId": "odGGS0uXRqs",
        "title": "Sainani SciWrite 2.6",
        "url": "https://www.youtube.com/watch?v=odGGS0uXRqs",
        "duration": "10:28",
        "durationMinutes": 10,
        "channelName": "sciwrite stanford",
        "index": 12
      },
      {
        "videoId": "1stuu97jZjw",
        "title": "Sainani SciWrite 3.1",
        "url": "https://www.youtube.com/watch?v=1stuu97jZjw",
        "duration": "41:00",
        "durationMinutes": 41,
        "channelName": "sciwrite stanford",
        "index": 13
      },
      {
        "videoId": "hdKBmU7PTsY",
        "title": "Sainani SciWrite 3.2",
        "url": "https://www.youtube.com/watch?v=hdKBmU7PTsY",
        "duration": "9:27",
        "durationMinutes": 9,
        "channelName": "sciwrite stanford",
        "index": 14
      },
      {
        "videoId": "ScAyBtAivzk",
        "title": "Sainani SciWrite 3.3",
        "url": "https://www.youtube.com/watch?v=ScAyBtAivzk",
        "duration": "7:55",
        "durationMinutes": 8,
        "channelName": "sciwrite stanford",
        "index": 15
      },
      {
        "videoId": "hOIBDSoxkls",
        "title": "Sainani SciWrite 3.4",
        "url": "https://www.youtube.com/watch?v=hOIBDSoxkls",
        "duration": "24:19",
        "durationMinutes": 24,
        "channelName": "sciwrite stanford",
        "index": 16
      },
      {
        "videoId": "MIQhwBVuEmE",
        "title": "Sainani SciWrite 3.5",
        "url": "https://www.youtube.com/watch?v=MIQhwBVuEmE",
        "duration": "21:02",
        "durationMinutes": 21,
        "channelName": "sciwrite stanford",
        "index": 17
      },
      {
        "videoId": "xweGSvpHuxQ",
        "title": "Sainani SciWrite 3.6",
        "url": "https://www.youtube.com/watch?v=xweGSvpHuxQ",
        "duration": "11:48",
        "durationMinutes": 12,
        "channelName": "sciwrite stanford",
        "index": 18
      },
      {
        "videoId": "UH-VIonXNlk",
        "title": "Sainani SciWrite 4.1",
        "url": "https://www.youtube.com/watch?v=UH-VIonXNlk",
        "duration": "16:55",
        "durationMinutes": 17,
        "channelName": "sciwrite stanford",
        "index": 19
      },
      {
        "videoId": "3GeyoQUDAE4",
        "title": "Sainani SciWrite 4.2",
        "url": "https://www.youtube.com/watch?v=3GeyoQUDAE4",
        "duration": "10:18",
        "durationMinutes": 10,
        "channelName": "sciwrite stanford",
        "index": 20
      },
      {
        "videoId": "KvBEMS6zcGc",
        "title": "Sainani SciWrite 4.3",
        "url": "https://www.youtube.com/watch?v=KvBEMS6zcGc",
        "duration": "15:30",
        "durationMinutes": 16,
        "channelName": "sciwrite stanford",
        "index": 21
      },
      {
        "videoId": "1ediizv2f3s",
        "title": "Sainani SciWrite 4.4",
        "url": "https://www.youtube.com/watch?v=1ediizv2f3s",
        "duration": "9:36",
        "durationMinutes": 10,
        "channelName": "sciwrite stanford",
        "index": 22
      },
      {
        "videoId": "ZURGKkABcRs",
        "title": "Sainani SciWrite 4.5",
        "url": "https://www.youtube.com/watch?v=ZURGKkABcRs",
        "duration": "8:18",
        "durationMinutes": 8,
        "channelName": "sciwrite stanford",
        "index": 23
      },
      {
        "videoId": "TVEVgTTMuow",
        "title": "Sainani SciWrite 4.6",
        "url": "https://www.youtube.com/watch?v=TVEVgTTMuow",
        "duration": "19:35",
        "durationMinutes": 20,
        "channelName": "sciwrite stanford",
        "index": 24
      },
      {
        "videoId": "O4kDqls9pZQ",
        "title": "Sainani SciWrite 4.7",
        "url": "https://www.youtube.com/watch?v=O4kDqls9pZQ",
        "duration": "13:44",
        "durationMinutes": 14,
        "channelName": "sciwrite stanford",
        "index": 25
      },
      {
        "videoId": "sl9o1cVaX2s",
        "title": "Sainani SciWrite 5.1",
        "url": "https://www.youtube.com/watch?v=sl9o1cVaX2s",
        "duration": "41:49",
        "durationMinutes": 42,
        "channelName": "sciwrite stanford",
        "index": 26
      },
      {
        "videoId": "O_BmWssXPhw",
        "title": "Sainani SciWrite 5.2",
        "url": "https://www.youtube.com/watch?v=O_BmWssXPhw",
        "duration": "15:27",
        "durationMinutes": 15,
        "channelName": "sciwrite stanford",
        "index": 27
      },
      {
        "videoId": "GJdrfsnXSrA",
        "title": "Sainani SciWrite 5.3",
        "url": "https://www.youtube.com/watch?v=GJdrfsnXSrA",
        "duration": "10:22",
        "durationMinutes": 10,
        "channelName": "sciwrite stanford",
        "index": 28
      },
      {
        "videoId": "Hmi0T1NCX2w",
        "title": "Sainani SciWrite 5.4",
        "url": "https://www.youtube.com/watch?v=Hmi0T1NCX2w",
        "duration": "28:53",
        "durationMinutes": 29,
        "channelName": "sciwrite stanford",
        "index": 29
      },
      {
        "videoId": "yazUGQdenvc",
        "title": "Sainani SciWrite 5.5",
        "url": "https://www.youtube.com/watch?v=yazUGQdenvc",
        "duration": "22:27",
        "durationMinutes": 22,
        "channelName": "sciwrite stanford",
        "index": 30
      },
      {
        "videoId": "JkXoD7j2M_Q",
        "title": "Sainani SciWrite 5.6",
        "url": "https://www.youtube.com/watch?v=JkXoD7j2M_Q",
        "duration": "12:14",
        "durationMinutes": 12,
        "channelName": "sciwrite stanford",
        "index": 31
      },
      {
        "videoId": "I3-xAnn6KFw",
        "title": "Sainani SciWrite 6.1",
        "url": "https://www.youtube.com/watch?v=I3-xAnn6KFw",
        "duration": "28:25",
        "durationMinutes": 28,
        "channelName": "sciwrite stanford",
        "index": 32
      },
      {
        "videoId": "CEWZgZxi6Hc",
        "title": "Sainani SciWrite 6.2",
        "url": "https://www.youtube.com/watch?v=CEWZgZxi6Hc",
        "duration": "10:02",
        "durationMinutes": 10,
        "channelName": "sciwrite stanford",
        "index": 33
      },
      {
        "videoId": "bprAaHZMASk",
        "title": "Sainani SciWrite 6.3",
        "url": "https://www.youtube.com/watch?v=bprAaHZMASk",
        "duration": "17:49",
        "durationMinutes": 18,
        "channelName": "sciwrite stanford",
        "index": 34
      },
      {
        "videoId": "1Yr1hn7T38U",
        "title": "Sainani SciWrite 6.4",
        "url": "https://www.youtube.com/watch?v=1Yr1hn7T38U",
        "duration": "14:51",
        "durationMinutes": 15,
        "channelName": "sciwrite stanford",
        "index": 35
      },
      {
        "videoId": "WfQiithqyiM",
        "title": "Sainani SciWrite 6.5",
        "url": "https://www.youtube.com/watch?v=WfQiithqyiM",
        "duration": "27:25",
        "durationMinutes": 27,
        "channelName": "sciwrite stanford",
        "index": 36
      },
      {
        "videoId": "4TxceENKu2g",
        "title": "Sainani SciWrite 6.6",
        "url": "https://www.youtube.com/watch?v=4TxceENKu2g",
        "duration": "23:10",
        "durationMinutes": 23,
        "channelName": "sciwrite stanford",
        "index": 37
      },
      {
        "videoId": "x_bBwVRceEU",
        "title": "Sainani SciWrite 6.7",
        "url": "https://www.youtube.com/watch?v=x_bBwVRceEU",
        "duration": "2:57",
        "durationMinutes": 3,
        "channelName": "sciwrite stanford",
        "index": 38
      },
      {
        "videoId": "xZeXnM0n0Js",
        "title": "Sainani SciWrite 7.1",
        "url": "https://www.youtube.com/watch?v=xZeXnM0n0Js",
        "duration": "23:19",
        "durationMinutes": 23,
        "channelName": "sciwrite stanford",
        "index": 39
      },
      {
        "videoId": "R7mYCijlB_E",
        "title": "Sainani SciWrite 7.2",
        "url": "https://www.youtube.com/watch?v=R7mYCijlB_E",
        "duration": "10:48",
        "durationMinutes": 11,
        "channelName": "sciwrite stanford",
        "index": 40
      },
      {
        "videoId": "LdJ-5DRvJIM",
        "title": "Sainani SciWrite 7.3",
        "url": "https://www.youtube.com/watch?v=LdJ-5DRvJIM",
        "duration": "8:51",
        "durationMinutes": 9,
        "channelName": "sciwrite stanford",
        "index": 41
      },
      {
        "videoId": "q7x7Nr2Scic",
        "title": "Sainani SciWrite 8.1",
        "url": "https://www.youtube.com/watch?v=q7x7Nr2Scic",
        "duration": "28:48",
        "durationMinutes": 29,
        "channelName": "sciwrite stanford",
        "index": 42
      },
      {
        "videoId": "ivJE190h858",
        "title": "Sainani SciWrite 8.2",
        "url": "https://www.youtube.com/watch?v=ivJE190h858",
        "duration": "16:02",
        "durationMinutes": 16,
        "channelName": "sciwrite stanford",
        "index": 43
      },
      {
        "videoId": "IKr32bXMwiQ",
        "title": "Sainani SciWrite 8.3",
        "url": "https://www.youtube.com/watch?v=IKr32bXMwiQ",
        "duration": "22:51",
        "durationMinutes": 23,
        "channelName": "sciwrite stanford",
        "index": 44
      },
      {
        "videoId": "kp7zd9sxOg4",
        "title": "SciWrite Demo Edit 8.4",
        "url": "https://www.youtube.com/watch?v=kp7zd9sxOg4",
        "duration": "14:36",
        "durationMinutes": 15,
        "channelName": "sciwrite stanford",
        "index": 45
      },
      {
        "videoId": "4bB0YKIiSPU",
        "title": "Sainani SciWrite 8.6",
        "url": "https://www.youtube.com/watch?v=4bB0YKIiSPU",
        "duration": "2:59",
        "durationMinutes": 3,
        "channelName": "sciwrite stanford",
        "index": 46
      }
    ]
  },
  "microscopy": {
    "playlistId": "PLb0WW0k29aHrb-AnD4FaSRUm6UdZABlTh",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLb0WW0k29aHrb-AnD4FaSRUm6UdZABlTh",
    "playlistTitle": "Microscopy lecture for CSIR NET GATE, ICMR, IIT JAM",
    "channelName": "Shomu's Biology",
    "totalVideos": 9,
    "videos": [
      {
        "videoId": "CVusz4wHaic",
        "title": "Microscopy techniques basics | Microscopy lecture | magnification and resolution of a microscope",
        "url": "https://www.youtube.com/watch?v=CVusz4wHaic",
        "duration": "18:59",
        "durationMinutes": 19,
        "channelName": "Shomu's Biology",
        "index": 1
      },
      {
        "videoId": "fuy0-yT8INU",
        "title": "Bright field microscopy principle and working | light microscopy lecture",
        "url": "https://www.youtube.com/watch?v=fuy0-yT8INU",
        "duration": "16:16",
        "durationMinutes": 16,
        "channelName": "Shomu's Biology",
        "index": 2
      },
      {
        "videoId": "DwHikFg3ObY",
        "title": "Dark field microscopy principle",
        "url": "https://www.youtube.com/watch?v=DwHikFg3ObY",
        "duration": "17:04",
        "durationMinutes": 17,
        "channelName": "Shomu's Biology",
        "index": 3
      },
      {
        "videoId": "0DsHIFNU_uw",
        "title": "Fluorescence microscopy principle and working",
        "url": "https://www.youtube.com/watch?v=0DsHIFNU_uw",
        "duration": "17:03",
        "durationMinutes": 17,
        "channelName": "Shomu's Biology",
        "index": 4
      },
      {
        "videoId": "03TJ_6zwEWk",
        "title": "Confocal microscopy principle tutorial",
        "url": "https://www.youtube.com/watch?v=03TJ_6zwEWk",
        "duration": "12:18",
        "durationMinutes": 12,
        "channelName": "Shomu's Biology",
        "index": 5
      },
      {
        "videoId": "YsHUqfxNj9M",
        "title": "Phase contrast microscopy principle and working",
        "url": "https://www.youtube.com/watch?v=YsHUqfxNj9M",
        "duration": "14:41",
        "durationMinutes": 15,
        "channelName": "Shomu's Biology",
        "index": 6
      },
      {
        "videoId": "NG44AEWHtRQ",
        "title": "Electron microscopy principle explained",
        "url": "https://www.youtube.com/watch?v=NG44AEWHtRQ",
        "duration": "13:41",
        "durationMinutes": 14,
        "channelName": "Shomu's Biology",
        "index": 7
      },
      {
        "videoId": "qsrwpx3K8AI",
        "title": "Transmission electron microscopy principle and working (TEM)",
        "url": "https://www.youtube.com/watch?v=qsrwpx3K8AI",
        "duration": "10:35",
        "durationMinutes": 11,
        "channelName": "Shomu's Biology",
        "index": 8
      },
      {
        "videoId": "DBiEc8KM1e0",
        "title": "Scanning electron microscope principle working (SEM)",
        "url": "https://www.youtube.com/watch?v=DBiEc8KM1e0",
        "duration": "10:28",
        "durationMinutes": 10,
        "channelName": "Shomu's Biology",
        "index": 9
      }
    ]
  },
  "bio_data": {
    "playlistId": "PLwdnzlV3ogoXmoCXczKiu6WGW0r05Zw02",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLwdnzlV3ogoXmoCXczKiu6WGW0r05Zw02",
    "playlistTitle": "Data Analysis for Biologists",
    "channelName": "NPTEL IIT Guwahati",
    "totalVideos": 50,
    "videos": [
      {
        "videoId": "ZU-N7dmmEqI",
        "title": "Data Analysis for Biologists [Intro Video]",
        "url": "https://www.youtube.com/watch?v=ZU-N7dmmEqI",
        "duration": "4:19",
        "durationMinutes": 4,
        "channelName": "NPTEL IIT Guwahati",
        "index": 1
      },
      {
        "videoId": "qjZAfYTxwXI",
        "title": "Lec 1: Rules of probability",
        "url": "https://www.youtube.com/watch?v=qjZAfYTxwXI",
        "duration": "14:05",
        "durationMinutes": 14,
        "channelName": "NPTEL IIT Guwahati",
        "index": 2
      },
      {
        "videoId": "I7Sc-w1Eu5E",
        "title": "Lec 2: Discrete probability distribution",
        "url": "https://www.youtube.com/watch?v=I7Sc-w1Eu5E",
        "duration": "28:50",
        "durationMinutes": 29,
        "channelName": "NPTEL IIT Guwahati",
        "index": 3
      },
      {
        "videoId": "o2LB3KQME3U",
        "title": "Lec 3: Continuous probability distribution",
        "url": "https://www.youtube.com/watch?v=o2LB3KQME3U",
        "duration": "39:27",
        "durationMinutes": 39,
        "channelName": "NPTEL IIT Guwahati",
        "index": 4
      },
      {
        "videoId": "qjO70Iuu-ds",
        "title": "Lec 4: Moments: mean and  variance",
        "url": "https://www.youtube.com/watch?v=qjO70Iuu-ds",
        "duration": "31:40",
        "durationMinutes": 32,
        "channelName": "NPTEL IIT Guwahati",
        "index": 5
      },
      {
        "videoId": "PdRmsqqNcBk",
        "title": "Lec 5: Moments: variance and covariance",
        "url": "https://www.youtube.com/watch?v=PdRmsqqNcBk",
        "duration": "43:01",
        "durationMinutes": 43,
        "channelName": "NPTEL IIT Guwahati",
        "index": 6
      },
      {
        "videoId": "sg2_luvWRxA",
        "title": "Lec 6: Bayes theorem and likelihood",
        "url": "https://www.youtube.com/watch?v=sg2_luvWRxA",
        "duration": "39:49",
        "durationMinutes": 40,
        "channelName": "NPTEL IIT Guwahati",
        "index": 7
      },
      {
        "videoId": "vVemv8WxF0I",
        "title": "Lec 7: Concept of statistical tests",
        "url": "https://www.youtube.com/watch?v=vVemv8WxF0I",
        "duration": "35:47",
        "durationMinutes": 36,
        "channelName": "NPTEL IIT Guwahati",
        "index": 8
      },
      {
        "videoId": "qVCnTGL-U90",
        "title": "Lec 8: Vector and vector operations",
        "url": "https://www.youtube.com/watch?v=qVCnTGL-U90",
        "duration": "33:53",
        "durationMinutes": 34,
        "channelName": "NPTEL IIT Guwahati",
        "index": 9
      },
      {
        "videoId": "SK17H2w3fKA",
        "title": "Lec 9: Matrix and matrix operations",
        "url": "https://www.youtube.com/watch?v=SK17H2w3fKA",
        "duration": "27:48",
        "durationMinutes": 28,
        "channelName": "NPTEL IIT Guwahati",
        "index": 10
      },
      {
        "videoId": "_yAgOEA1Mjg",
        "title": "Lec 10: Determinant and Inverse of a matrix",
        "url": "https://www.youtube.com/watch?v=_yAgOEA1Mjg",
        "duration": "22:28",
        "durationMinutes": 22,
        "channelName": "NPTEL IIT Guwahati",
        "index": 11
      },
      {
        "videoId": "IcTW6Gq5li0",
        "title": "Lec 11: Eigenvalue and eigenvector",
        "url": "https://www.youtube.com/watch?v=IcTW6Gq5li0",
        "duration": "17:28",
        "durationMinutes": 17,
        "channelName": "NPTEL IIT Guwahati",
        "index": 12
      },
      {
        "videoId": "CXVYfVA19Tc",
        "title": "Lec 12: Linear system of equations",
        "url": "https://www.youtube.com/watch?v=CXVYfVA19Tc",
        "duration": "28:54",
        "durationMinutes": 29,
        "channelName": "NPTEL IIT Guwahati",
        "index": 13
      },
      {
        "videoId": "kXiv1TOgeB0",
        "title": "Lec 13: Singular value decomposition",
        "url": "https://www.youtube.com/watch?v=kXiv1TOgeB0",
        "duration": "37:12",
        "durationMinutes": 37,
        "channelName": "NPTEL IIT Guwahati",
        "index": 14
      },
      {
        "videoId": "JgWLtJVJleE",
        "title": "Lec 14: Getting ready with R",
        "url": "https://www.youtube.com/watch?v=JgWLtJVJleE",
        "duration": "31:24",
        "durationMinutes": 31,
        "channelName": "NPTEL IIT Guwahati",
        "index": 15
      },
      {
        "videoId": "BpWqTe5JMcw",
        "title": "Lec 15: Algebraic and logical operations in R",
        "url": "https://www.youtube.com/watch?v=BpWqTe5JMcw",
        "duration": "22:09",
        "durationMinutes": 22,
        "channelName": "NPTEL IIT Guwahati",
        "index": 16
      },
      {
        "videoId": "XK0xcLVikLc",
        "title": "Lec 16: Reading and writing data",
        "url": "https://www.youtube.com/watch?v=XK0xcLVikLc",
        "duration": "41:54",
        "durationMinutes": 42,
        "channelName": "NPTEL IIT Guwahati",
        "index": 17
      },
      {
        "videoId": "rjl34x9TqAQ",
        "title": "Lec 17: Statistics using R – descriptive statistics",
        "url": "https://www.youtube.com/watch?v=rjl34x9TqAQ",
        "duration": "24:13",
        "durationMinutes": 24,
        "channelName": "NPTEL IIT Guwahati",
        "index": 18
      },
      {
        "videoId": "-yH5B1XwtyE",
        "title": "Lec 18: Statistics using R – t-test and ANOVA",
        "url": "https://www.youtube.com/watch?v=-yH5B1XwtyE",
        "duration": "24:43",
        "durationMinutes": 25,
        "channelName": "NPTEL IIT Guwahati",
        "index": 19
      },
      {
        "videoId": "hWVYz1vy0AI",
        "title": "Lec 19: Linear algebra using R",
        "url": "https://www.youtube.com/watch?v=hWVYz1vy0AI",
        "duration": "47:44",
        "durationMinutes": 48,
        "channelName": "NPTEL IIT Guwahati",
        "index": 20
      },
      {
        "videoId": "NL_59Rly_yc",
        "title": "Lec 20: Scatter plot, Line plot & Bar plot",
        "url": "https://www.youtube.com/watch?v=NL_59Rly_yc",
        "duration": "33:11",
        "durationMinutes": 33,
        "channelName": "NPTEL IIT Guwahati",
        "index": 21
      },
      {
        "videoId": "CIRbaT1qo-w",
        "title": "Lec 21: Histogram & Box plot",
        "url": "https://www.youtube.com/watch?v=CIRbaT1qo-w",
        "duration": "37:38",
        "durationMinutes": 38,
        "channelName": "NPTEL IIT Guwahati",
        "index": 22
      },
      {
        "videoId": "viYI5Z-0y4Y",
        "title": "Lec 22: Heatmap and Volcano plot",
        "url": "https://www.youtube.com/watch?v=viYI5Z-0y4Y",
        "duration": "44:51",
        "durationMinutes": 45,
        "channelName": "NPTEL IIT Guwahati",
        "index": 23
      },
      {
        "videoId": "hm1YWK1_KmE",
        "title": "Lec 23: Network visualization",
        "url": "https://www.youtube.com/watch?v=hm1YWK1_KmE",
        "duration": "37:02",
        "durationMinutes": 37,
        "channelName": "NPTEL IIT Guwahati",
        "index": 24
      },
      {
        "videoId": "OdIeG7Bw_Ck",
        "title": "Lec 24: Data visualization using ggplot2 - I",
        "url": "https://www.youtube.com/watch?v=OdIeG7Bw_Ck",
        "duration": "38:34",
        "durationMinutes": 39,
        "channelName": "NPTEL IIT Guwahati",
        "index": 25
      },
      {
        "videoId": "MdN-gd2K0wo",
        "title": "Lec 25: Data visualization using ggplo2 - II",
        "url": "https://www.youtube.com/watch?v=MdN-gd2K0wo",
        "duration": "26:08",
        "durationMinutes": 26,
        "channelName": "NPTEL IIT Guwahati",
        "index": 26
      },
      {
        "videoId": "TWd42yUBZkk",
        "title": "Lec 26: Correlations",
        "url": "https://www.youtube.com/watch?v=TWd42yUBZkk",
        "duration": "44:19",
        "durationMinutes": 44,
        "channelName": "NPTEL IIT Guwahati",
        "index": 27
      },
      {
        "videoId": "B9EzX8YvQFo",
        "title": "Lec 27: Linear regression - I",
        "url": "https://www.youtube.com/watch?v=B9EzX8YvQFo",
        "duration": "25:01",
        "durationMinutes": 25,
        "channelName": "NPTEL IIT Guwahati",
        "index": 28
      },
      {
        "videoId": "3NNmZyAQl2Y",
        "title": "Lec 28: Linear regression - II",
        "url": "https://www.youtube.com/watch?v=3NNmZyAQl2Y",
        "duration": "29:28",
        "durationMinutes": 29,
        "channelName": "NPTEL IIT Guwahati",
        "index": 29
      },
      {
        "videoId": "NJ13Vx7fBNs",
        "title": "Lec 29: Linear regression using R",
        "url": "https://www.youtube.com/watch?v=NJ13Vx7fBNs",
        "duration": "25:17",
        "durationMinutes": 25,
        "channelName": "NPTEL IIT Guwahati",
        "index": 30
      },
      {
        "videoId": "2jCFtUn-rwU",
        "title": "Lec 30: Multiple linear regression",
        "url": "https://www.youtube.com/watch?v=2jCFtUn-rwU",
        "duration": "49:09",
        "durationMinutes": 49,
        "channelName": "NPTEL IIT Guwahati",
        "index": 31
      },
      {
        "videoId": "a8HgWJLHYY4",
        "title": "Lec 31: Multiple linear regression using R",
        "url": "https://www.youtube.com/watch?v=a8HgWJLHYY4",
        "duration": "17:58",
        "durationMinutes": 18,
        "channelName": "NPTEL IIT Guwahati",
        "index": 32
      },
      {
        "videoId": "5uTwrwQxX-8",
        "title": "Lec 32: Nonlinear regression",
        "url": "https://www.youtube.com/watch?v=5uTwrwQxX-8",
        "duration": "27:24",
        "durationMinutes": 27,
        "channelName": "NPTEL IIT Guwahati",
        "index": 33
      },
      {
        "videoId": "v_VoHgaLkwM",
        "title": "Lec 33: Nonlinear regression using R",
        "url": "https://www.youtube.com/watch?v=v_VoHgaLkwM",
        "duration": "27:44",
        "durationMinutes": 28,
        "channelName": "NPTEL IIT Guwahati",
        "index": 34
      },
      {
        "videoId": "6bx_MGQqWBQ",
        "title": "Lec 34: Clustering and classification",
        "url": "https://www.youtube.com/watch?v=6bx_MGQqWBQ",
        "duration": "30:04",
        "durationMinutes": 30,
        "channelName": "NPTEL IIT Guwahati",
        "index": 35
      },
      {
        "videoId": "d_bynTkE9yY",
        "title": "Lec 35: Logistic regression",
        "url": "https://www.youtube.com/watch?v=d_bynTkE9yY",
        "duration": "35:19",
        "durationMinutes": 35,
        "channelName": "NPTEL IIT Guwahati",
        "index": 36
      },
      {
        "videoId": "IXoeM-236Dk",
        "title": "Lec 36: Logistic regression using R",
        "url": "https://www.youtube.com/watch?v=IXoeM-236Dk",
        "duration": "32:08",
        "durationMinutes": 32,
        "channelName": "NPTEL IIT Guwahati",
        "index": 37
      },
      {
        "videoId": "2WmPYROuQKU",
        "title": "Lec 37: Distance mesaures for clustering",
        "url": "https://www.youtube.com/watch?v=2WmPYROuQKU",
        "duration": "23:45",
        "durationMinutes": 24,
        "channelName": "NPTEL IIT Guwahati",
        "index": 38
      },
      {
        "videoId": "z7mlHoV1enk",
        "title": "Lec 38: k-means clustering",
        "url": "https://www.youtube.com/watch?v=z7mlHoV1enk",
        "duration": "19:58",
        "durationMinutes": 20,
        "channelName": "NPTEL IIT Guwahati",
        "index": 39
      },
      {
        "videoId": "GiYomnW7zuM",
        "title": "Lec 39: k-means clustering using R",
        "url": "https://www.youtube.com/watch?v=GiYomnW7zuM",
        "duration": "26:17",
        "durationMinutes": 26,
        "channelName": "NPTEL IIT Guwahati",
        "index": 40
      },
      {
        "videoId": "Ot44DnL7V60",
        "title": "Lec 40: Hierarchical clustering",
        "url": "https://www.youtube.com/watch?v=Ot44DnL7V60",
        "duration": "26:46",
        "durationMinutes": 27,
        "channelName": "NPTEL IIT Guwahati",
        "index": 41
      },
      {
        "videoId": "jnDvlnQyPtk",
        "title": "Lec 41: Hierarchical clustering using R",
        "url": "https://www.youtube.com/watch?v=jnDvlnQyPtk",
        "duration": "15:32",
        "durationMinutes": 16,
        "channelName": "NPTEL IIT Guwahati",
        "index": 42
      },
      {
        "videoId": "_X4mUHtZF4s",
        "title": "Lec 42: Decision tree classifier",
        "url": "https://www.youtube.com/watch?v=_X4mUHtZF4s",
        "duration": "29:04",
        "durationMinutes": 29,
        "channelName": "NPTEL IIT Guwahati",
        "index": 43
      },
      {
        "videoId": "Legthy9H604",
        "title": "Lec 43: Support vector machines",
        "url": "https://www.youtube.com/watch?v=Legthy9H604",
        "duration": "32:14",
        "durationMinutes": 32,
        "channelName": "NPTEL IIT Guwahati",
        "index": 44
      },
      {
        "videoId": "2zBu7M9f9-I",
        "title": "Lec 44: Higher-dimensional data in biology",
        "url": "https://www.youtube.com/watch?v=2zBu7M9f9-I",
        "duration": "27:16",
        "durationMinutes": 27,
        "channelName": "NPTEL IIT Guwahati",
        "index": 45
      },
      {
        "videoId": "Up46jS_Tb1s",
        "title": "Lec 45: Principle component analysis",
        "url": "https://www.youtube.com/watch?v=Up46jS_Tb1s",
        "duration": "42:36",
        "durationMinutes": 43,
        "channelName": "NPTEL IIT Guwahati",
        "index": 46
      },
      {
        "videoId": "nHROosHYwHk",
        "title": "Lec 46: Principle component analysis using R",
        "url": "https://www.youtube.com/watch?v=nHROosHYwHk",
        "duration": "35:48",
        "durationMinutes": 36,
        "channelName": "NPTEL IIT Guwahati",
        "index": 47
      },
      {
        "videoId": "HRbh-t2Uog4",
        "title": "Lec 47: t-SNE",
        "url": "https://www.youtube.com/watch?v=HRbh-t2Uog4",
        "duration": "34:17",
        "durationMinutes": 34,
        "channelName": "NPTEL IIT Guwahati",
        "index": 48
      },
      {
        "videoId": "W1b-SEc64VE",
        "title": "Lec 48: t-SNE using R",
        "url": "https://www.youtube.com/watch?v=W1b-SEc64VE",
        "duration": "24:43",
        "durationMinutes": 25,
        "channelName": "NPTEL IIT Guwahati",
        "index": 49
      },
      {
        "videoId": "SaqJ8x4vQ6U",
        "title": "Lec 49: Diffusion maps",
        "url": "https://www.youtube.com/watch?v=SaqJ8x4vQ6U",
        "duration": "35:38",
        "durationMinutes": 36,
        "channelName": "NPTEL IIT Guwahati",
        "index": 50
      }
    ]
  },
  "lab_instru": {
    "playlistId": "PLsaRQCHmdZTAuxG5X1G9W7zl_p3uwEmY0",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLsaRQCHmdZTAuxG5X1G9W7zl_p3uwEmY0",
    "playlistTitle": "Analytical Instrumentation",
    "channelName": "Practical Ninjas",
    "totalVideos": 10,
    "videos": [
      {
        "videoId": "YI17AmrR5Iw",
        "title": "Analytical Instrumentation 01: Detecting Radiation with Photosensitive Detectors",
        "url": "https://www.youtube.com/watch?v=YI17AmrR5Iw",
        "duration": "6:42",
        "durationMinutes": 7,
        "channelName": "Practical Ninjas",
        "index": 1
      },
      {
        "videoId": "pxDbEkspXs0",
        "title": "Analytical Instrumentation 02: Obtaining Monochromatic Light | Filters & Monochromators Explained\"",
        "url": "https://www.youtube.com/watch?v=pxDbEkspXs0",
        "duration": "7:18",
        "durationMinutes": 7,
        "channelName": "Practical Ninjas",
        "index": 2
      },
      {
        "videoId": "MKFjGIrRKt4",
        "title": "Analytical Instrumentation 03: Mastering Absorption Spectroscopy | UV & Visible Spectroscopy",
        "url": "https://www.youtube.com/watch?v=MKFjGIrRKt4",
        "duration": "4:22",
        "durationMinutes": 4,
        "channelName": "Practical Ninjas",
        "index": 3
      },
      {
        "videoId": "J8Bqyqjlqy0",
        "title": "Analytical Instrumentation 04: Single Beam Photometer Explained | Construction & Working Principles",
        "url": "https://www.youtube.com/watch?v=J8Bqyqjlqy0",
        "duration": "4:12",
        "durationMinutes": 4,
        "channelName": "Practical Ninjas",
        "index": 4
      },
      {
        "videoId": "sVc-XIysw0c",
        "title": "Analytical Instrumentation 05: Double Beam Spectrophotometer | Construction & Working Principles",
        "url": "https://www.youtube.com/watch?v=sVc-XIysw0c",
        "duration": "3:46",
        "durationMinutes": 4,
        "channelName": "Practical Ninjas",
        "index": 5
      },
      {
        "videoId": "CcN8NnGGPhs",
        "title": "Analytical Instrumentation 06: Fluorescence & Phosphorescence Explained | Learn under 5 min",
        "url": "https://www.youtube.com/watch?v=CcN8NnGGPhs",
        "duration": "4:38",
        "durationMinutes": 5,
        "channelName": "Practical Ninjas",
        "index": 6
      },
      {
        "videoId": "B22ZsUOFM98",
        "title": "Analytical Instrumentation 07:  Spectrofluorimeter Construction & Working Principles Explained",
        "url": "https://www.youtube.com/watch?v=B22ZsUOFM98",
        "duration": "3:58",
        "durationMinutes": 4,
        "channelName": "Practical Ninjas",
        "index": 7
      },
      {
        "videoId": "YhAy-exSwZo",
        "title": "Analytical Instrumentation 08: Phosphorescence Spectrometer | Construction & Working Principles",
        "url": "https://www.youtube.com/watch?v=YhAy-exSwZo",
        "duration": "3:44",
        "durationMinutes": 4,
        "channelName": "Practical Ninjas",
        "index": 8
      },
      {
        "videoId": "SsIYDEma_cU",
        "title": "Analytical Instrumentation 09: Basics & Principles of Raman Spectroscopy | Raman Effect Explained",
        "url": "https://www.youtube.com/watch?v=SsIYDEma_cU",
        "duration": "4:37",
        "durationMinutes": 5,
        "channelName": "Practical Ninjas",
        "index": 9
      },
      {
        "videoId": "9DYV25Ki-kc",
        "title": "Analytical Instrumentation 11: Basics & Principles of Atomic Emission Spectroscopy | AES Explained",
        "url": "https://www.youtube.com/watch?v=9DYV25Ki-kc",
        "duration": "3:52",
        "durationMinutes": 4,
        "channelName": "Practical Ninjas",
        "index": 10
      }
    ]
  },
  "biostats": {
    "playlistId": "PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9",
    "playlistTitle": "Statistics Fundamentals",
    "channelName": "StatQuest with Josh Starmer",
    "totalVideos": 62,
    "videos": [
      {
        "videoId": "qBigTkBLU6g",
        "title": "StatQuest: Histograms, Clearly Explained",
        "url": "https://www.youtube.com/watch?v=qBigTkBLU6g",
        "duration": "3:42",
        "durationMinutes": 4,
        "channelName": "StatQuest with Josh Starmer",
        "index": 1
      },
      {
        "videoId": "oI3hZJqXJuc",
        "title": "The Main Ideas behind Probability Distributions",
        "url": "https://www.youtube.com/watch?v=oI3hZJqXJuc",
        "duration": "5:15",
        "durationMinutes": 5,
        "channelName": "StatQuest with Josh Starmer",
        "index": 2
      },
      {
        "videoId": "rzFX5NWojp0",
        "title": "The Normal Distribution, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=rzFX5NWojp0",
        "duration": "5:13",
        "durationMinutes": 5,
        "channelName": "StatQuest with Josh Starmer",
        "index": 3
      },
      {
        "videoId": "-14BImgVENA",
        "title": "The mean, the median, and the mode.",
        "url": "https://www.youtube.com/watch?v=-14BImgVENA",
        "duration": "0:13",
        "durationMinutes": 1,
        "channelName": "StatQuest with Josh Starmer",
        "index": 4
      },
      {
        "videoId": "wtLQUjfomig",
        "title": "The Exponential Distribution",
        "url": "https://www.youtube.com/watch?v=wtLQUjfomig",
        "duration": "0:16",
        "durationMinutes": 1,
        "channelName": "StatQuest with Josh Starmer",
        "index": 5
      },
      {
        "videoId": "vikkiwjQqfU",
        "title": "Population and Estimated Parameters, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=vikkiwjQqfU",
        "duration": "14:31",
        "durationMinutes": 15,
        "channelName": "StatQuest with Josh Starmer",
        "index": 6
      },
      {
        "videoId": "SzZ6GpcfoQY",
        "title": "Calculating the Mean, Variance and Standard Deviation, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=SzZ6GpcfoQY",
        "duration": "14:22",
        "durationMinutes": 14,
        "channelName": "StatQuest with Josh Starmer",
        "index": 7
      },
      {
        "videoId": "yQhTtdq_y9M",
        "title": "What is a (mathematical) model?",
        "url": "https://www.youtube.com/watch?v=yQhTtdq_y9M",
        "duration": "3:45",
        "durationMinutes": 4,
        "channelName": "StatQuest with Josh Starmer",
        "index": 8
      },
      {
        "videoId": "0oc49DyA3hU",
        "title": "Hypothesis Testing and The Null Hypothesis, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=0oc49DyA3hU",
        "duration": "14:41",
        "durationMinutes": 15,
        "channelName": "StatQuest with Josh Starmer",
        "index": 9
      },
      {
        "videoId": "5koKb5B_YWo",
        "title": "Alternative Hypotheses: Main Ideas!!!",
        "url": "https://www.youtube.com/watch?v=5koKb5B_YWo",
        "duration": "9:50",
        "durationMinutes": 10,
        "channelName": "StatQuest with Josh Starmer",
        "index": 10
      },
      {
        "videoId": "vemZtEM63GY",
        "title": "p-values: What they are and how to interpret them",
        "url": "https://www.youtube.com/watch?v=vemZtEM63GY",
        "duration": "11:21",
        "durationMinutes": 11,
        "channelName": "StatQuest with Josh Starmer",
        "index": 11
      },
      {
        "videoId": "udyAvvaMjfM",
        "title": "Fisher's Exact Test and the Hypergeometric Distribution",
        "url": "https://www.youtube.com/watch?v=udyAvvaMjfM",
        "duration": "5:15",
        "durationMinutes": 5,
        "channelName": "StatQuest with Josh Starmer",
        "index": 12
      },
      {
        "videoId": "JQc3yx0-Q9E",
        "title": "How to calculate p-values",
        "url": "https://www.youtube.com/watch?v=JQc3yx0-Q9E",
        "duration": "25:15",
        "durationMinutes": 25,
        "channelName": "StatQuest with Josh Starmer",
        "index": 13
      },
      {
        "videoId": "HDCOUXE3HMM",
        "title": "p-hacking: What it is and how to avoid it!",
        "url": "https://www.youtube.com/watch?v=HDCOUXE3HMM",
        "duration": "13:45",
        "durationMinutes": 14,
        "channelName": "StatQuest with Josh Starmer",
        "index": 14
      },
      {
        "videoId": "L3nlGfSyHV0",
        "title": "False Discovery Rates, FDR, clearly explained",
        "url": "https://www.youtube.com/watch?v=L3nlGfSyHV0",
        "duration": "18:27",
        "durationMinutes": 18,
        "channelName": "StatQuest with Josh Starmer",
        "index": 15
      },
      {
        "videoId": "Rsc5znwR5FA",
        "title": "Statistical Power, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=Rsc5znwR5FA",
        "duration": "8:19",
        "durationMinutes": 8,
        "channelName": "StatQuest with Josh Starmer",
        "index": 16
      },
      {
        "videoId": "VX_M3tIyiYk",
        "title": "Power Analysis, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=VX_M3tIyiYk",
        "duration": "16:45",
        "durationMinutes": 17,
        "channelName": "StatQuest with Josh Starmer",
        "index": 17
      },
      {
        "videoId": "qtaqvPAeEJY",
        "title": "Covariance, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=qtaqvPAeEJY",
        "duration": "22:23",
        "durationMinutes": 22,
        "channelName": "StatQuest with Josh Starmer",
        "index": 18
      },
      {
        "videoId": "xZ_z8KWkhXE",
        "title": "Pearson's Correlation, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=xZ_z8KWkhXE",
        "duration": "19:13",
        "durationMinutes": 19,
        "channelName": "StatQuest with Josh Starmer",
        "index": 19
      },
      {
        "videoId": "_IgyaD7vOOA",
        "title": "Conditional Probabilities, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=_IgyaD7vOOA",
        "duration": "10:56",
        "durationMinutes": 11,
        "channelName": "StatQuest with Josh Starmer",
        "index": 20
      },
      {
        "videoId": "9wCnvr7Xw4E",
        "title": "Bayes' Theorem, Clearly Explained!!!!",
        "url": "https://www.youtube.com/watch?v=9wCnvr7Xw4E",
        "duration": "14:00",
        "durationMinutes": 14,
        "channelName": "StatQuest with Josh Starmer",
        "index": 21
      },
      {
        "videoId": "KLs_7b7SKi4",
        "title": "Expected Values, Main Ideas!!!",
        "url": "https://www.youtube.com/watch?v=KLs_7b7SKi4",
        "duration": "13:39",
        "durationMinutes": 14,
        "channelName": "StatQuest with Josh Starmer",
        "index": 22
      },
      {
        "videoId": "OSPr6G6Ka-U",
        "title": "Expected Values for Continuous Variables!!!",
        "url": "https://www.youtube.com/watch?v=OSPr6G6Ka-U",
        "duration": "19:44",
        "durationMinutes": 20,
        "channelName": "StatQuest with Josh Starmer",
        "index": 23
      },
      {
        "videoId": "J8jNoF-K8E8",
        "title": "The Binomial Distribution and Test, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=J8jNoF-K8E8",
        "duration": "15:47",
        "durationMinutes": 16,
        "channelName": "StatQuest with Josh Starmer",
        "index": 24
      },
      {
        "videoId": "YAlJCEDH2uY",
        "title": "The Central Limit Theorem, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=YAlJCEDH2uY",
        "duration": "7:35",
        "durationMinutes": 8,
        "channelName": "StatQuest with Josh Starmer",
        "index": 25
      },
      {
        "videoId": "Exk0OoRG0PQ",
        "title": "The Difference Between Technical and Biological Replicates",
        "url": "https://www.youtube.com/watch?v=Exk0OoRG0PQ",
        "duration": "5:27",
        "durationMinutes": 5,
        "channelName": "StatQuest with Josh Starmer",
        "index": 26
      },
      {
        "videoId": "67zCIqdeXpo",
        "title": "Sample Size and Effective Sample Size, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=67zCIqdeXpo",
        "duration": "6:33",
        "durationMinutes": 7,
        "channelName": "StatQuest with Josh Starmer",
        "index": 27
      },
      {
        "videoId": "A82brFpdr9g",
        "title": "Standard Deviation vs Standard Error, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=A82brFpdr9g",
        "duration": "2:52",
        "durationMinutes": 3,
        "channelName": "StatQuest with Josh Starmer",
        "index": 28
      },
      {
        "videoId": "XNgt7F6FqDU",
        "title": "The standard error, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=XNgt7F6FqDU",
        "duration": "11:44",
        "durationMinutes": 12,
        "channelName": "StatQuest with Josh Starmer",
        "index": 29
      },
      {
        "videoId": "Xz0x-8-cgaQ",
        "title": "Bootstrapping Main Ideas!!!",
        "url": "https://www.youtube.com/watch?v=Xz0x-8-cgaQ",
        "duration": "9:27",
        "durationMinutes": 9,
        "channelName": "StatQuest with Josh Starmer",
        "index": 30
      },
      {
        "videoId": "N4ZQQqyIf6k",
        "title": "Using Bootstrapping to Calculate p-values!!!",
        "url": "https://www.youtube.com/watch?v=N4ZQQqyIf6k",
        "duration": "8:08",
        "durationMinutes": 8,
        "channelName": "StatQuest with Josh Starmer",
        "index": 31
      },
      {
        "videoId": "RiEZ_hEf96A",
        "title": "Bar Charts Are Better than Pie Charts",
        "url": "https://www.youtube.com/watch?v=RiEZ_hEf96A",
        "duration": "1:45",
        "durationMinutes": 2,
        "channelName": "StatQuest with Josh Starmer",
        "index": 32
      },
      {
        "videoId": "fHLhBnmwUM0",
        "title": "Boxplots are Awesome!!!",
        "url": "https://www.youtube.com/watch?v=fHLhBnmwUM0",
        "duration": "2:33",
        "durationMinutes": 3,
        "channelName": "StatQuest with Josh Starmer",
        "index": 33
      },
      {
        "videoId": "VSi0Z04fWj0",
        "title": "Logs (logarithms), Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=VSi0Z04fWj0",
        "duration": "15:37",
        "durationMinutes": 16,
        "channelName": "StatQuest with Josh Starmer",
        "index": 34
      },
      {
        "videoId": "TqOeMYtOc1w",
        "title": "Confidence Intervals, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=TqOeMYtOc1w",
        "duration": "6:42",
        "durationMinutes": 7,
        "channelName": "StatQuest with Josh Starmer",
        "index": 35
      },
      {
        "videoId": "2AQKmw14mHM",
        "title": "R-squared, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=2AQKmw14mHM",
        "duration": "11:01",
        "durationMinutes": 11,
        "channelName": "StatQuest with Josh Starmer",
        "index": 36
      },
      {
        "videoId": "aFDOzpTeg0s",
        "title": "The Essence of Linear Regression!!!",
        "url": "https://www.youtube.com/watch?v=aFDOzpTeg0s",
        "duration": "32:01",
        "durationMinutes": 32,
        "channelName": "StatQuest with Josh Starmer",
        "index": 37
      },
      {
        "videoId": "PaFPbb66DxQ",
        "title": "The Main Ideas of Fitting a Line to Data (The Main Ideas of Least Squares and Linear Regression.)",
        "url": "https://www.youtube.com/watch?v=PaFPbb66DxQ",
        "duration": "9:22",
        "durationMinutes": 9,
        "channelName": "StatQuest with Josh Starmer",
        "index": 38
      },
      {
        "videoId": "Vf7oJ6z2LCc",
        "title": "Lowess and Loess, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=Vf7oJ6z2LCc",
        "duration": "10:10",
        "durationMinutes": 10,
        "channelName": "StatQuest with Josh Starmer",
        "index": 39
      },
      {
        "videoId": "7ArmBVF2dCs",
        "title": "Linear Regression, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=7ArmBVF2dCs",
        "duration": "27:27",
        "durationMinutes": 27,
        "channelName": "StatQuest with Josh Starmer",
        "index": 40
      },
      {
        "videoId": "u1cc1r_Y7M0",
        "title": "Linear Regression in R, Step-by-Step",
        "url": "https://www.youtube.com/watch?v=u1cc1r_Y7M0",
        "duration": "5:01",
        "durationMinutes": 5,
        "channelName": "StatQuest with Josh Starmer",
        "index": 41
      },
      {
        "videoId": "zITIFTsivN8",
        "title": "Multiple Regression, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=zITIFTsivN8",
        "duration": "5:25",
        "durationMinutes": 5,
        "channelName": "StatQuest with Josh Starmer",
        "index": 42
      },
      {
        "videoId": "hokALdIst8k",
        "title": "Multiple Regression in R, Step-by-Step!!!",
        "url": "https://www.youtube.com/watch?v=hokALdIst8k",
        "duration": "7:43",
        "durationMinutes": 8,
        "channelName": "StatQuest with Josh Starmer",
        "index": 43
      },
      {
        "videoId": "NF5_btOaCig",
        "title": "Using Linear Models for t-tests and ANOVA, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=NF5_btOaCig",
        "duration": "11:38",
        "durationMinutes": 12,
        "channelName": "StatQuest with Josh Starmer",
        "index": 44
      },
      {
        "videoId": "CqLGvwi-5Pc",
        "title": "Design Matrices For Linear Models, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=CqLGvwi-5Pc",
        "duration": "14:40",
        "durationMinutes": 15,
        "channelName": "StatQuest with Josh Starmer",
        "index": 45
      },
      {
        "videoId": "XLCWeSVzHUU",
        "title": "Sampling from a Distribution, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=XLCWeSVzHUU",
        "duration": "3:49",
        "durationMinutes": 4,
        "channelName": "StatQuest with Josh Starmer",
        "index": 46
      },
      {
        "videoId": "i4iUvjsGCMc",
        "title": "Bam!!! Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=i4iUvjsGCMc",
        "duration": "2:49",
        "durationMinutes": 3,
        "channelName": "StatQuest with Josh Starmer",
        "index": 47
      },
      {
        "videoId": "KEofcJ1tfkI",
        "title": "StatQuickie: Thresholds for Significance",
        "url": "https://www.youtube.com/watch?v=KEofcJ1tfkI",
        "duration": "6:40",
        "durationMinutes": 7,
        "channelName": "StatQuest with Josh Starmer",
        "index": 48
      },
      {
        "videoId": "nnBJeb_I-q8",
        "title": "StatQuickie: Which t test to use",
        "url": "https://www.youtube.com/watch?v=nnBJeb_I-q8",
        "duration": "5:10",
        "durationMinutes": 5,
        "channelName": "StatQuest with Josh Starmer",
        "index": 49
      },
      {
        "videoId": "bsZGt-caXO4",
        "title": "StatQuest:  One or Two Tailed P-Values",
        "url": "https://www.youtube.com/watch?v=bsZGt-caXO4",
        "duration": "7:06",
        "durationMinutes": 7,
        "channelName": "StatQuest with Josh Starmer",
        "index": 50
      },
      {
        "videoId": "IFKQLDmRK0Y",
        "title": "Quantiles and Percentiles, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=IFKQLDmRK0Y",
        "duration": "6:30",
        "durationMinutes": 7,
        "channelName": "StatQuest with Josh Starmer",
        "index": 51
      },
      {
        "videoId": "okjYjClSjOg",
        "title": "Quantile-Quantile Plots (QQ plots), Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=okjYjClSjOg",
        "duration": "6:56",
        "durationMinutes": 7,
        "channelName": "StatQuest with Josh Starmer",
        "index": 52
      },
      {
        "videoId": "ecjN6Xpv6SE",
        "title": "Quantile Normalization, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=ecjN6Xpv6SE",
        "duration": "4:52",
        "durationMinutes": 5,
        "channelName": "StatQuest with Josh Starmer",
        "index": 53
      },
      {
        "videoId": "pYxNSUDSFH4",
        "title": "In Statistics, Probability is not Likelihood.",
        "url": "https://www.youtube.com/watch?v=pYxNSUDSFH4",
        "duration": "5:01",
        "durationMinutes": 5,
        "channelName": "StatQuest with Josh Starmer",
        "index": 54
      },
      {
        "videoId": "XepXtl9YKwc",
        "title": "Maximum Likelihood, clearly explained!!!",
        "url": "https://www.youtube.com/watch?v=XepXtl9YKwc",
        "duration": "6:12",
        "durationMinutes": 6,
        "channelName": "StatQuest with Josh Starmer",
        "index": 55
      },
      {
        "videoId": "p3T-_LMrvBc",
        "title": "Maximum Likelihood for the Exponential Distribution, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=p3T-_LMrvBc",
        "duration": "9:39",
        "durationMinutes": 10,
        "channelName": "StatQuest with Josh Starmer",
        "index": 56
      },
      {
        "videoId": "4KKV9yZCoM4",
        "title": "Maximum Likelihood for the Binomial Distribution, Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=4KKV9yZCoM4",
        "duration": "11:24",
        "durationMinutes": 11,
        "channelName": "StatQuest with Josh Starmer",
        "index": 57
      },
      {
        "videoId": "Dn6b9fCIUpM",
        "title": "Maximum Likelihood For the Normal Distribution, step-by-step!!!",
        "url": "https://www.youtube.com/watch?v=Dn6b9fCIUpM",
        "duration": "19:50",
        "durationMinutes": 20,
        "channelName": "StatQuest with Josh Starmer",
        "index": 58
      },
      {
        "videoId": "ARfXDSkQf1Y",
        "title": "Odds and Log(Odds), Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=ARfXDSkQf1Y",
        "duration": "11:31",
        "durationMinutes": 12,
        "channelName": "StatQuest with Josh Starmer",
        "index": 59
      },
      {
        "videoId": "8nm0G-1uJzA",
        "title": "Odds Ratios and Log(Odds Ratios), Clearly Explained!!!",
        "url": "https://www.youtube.com/watch?v=8nm0G-1uJzA",
        "duration": "16:20",
        "durationMinutes": 16,
        "channelName": "StatQuest with Josh Starmer",
        "index": 60
      },
      {
        "videoId": "6fWk_lQ_K5A",
        "title": "Frank Starmer Clearly Explained (How my pop influenced StatQuest!!!)",
        "url": "https://www.youtube.com/watch?v=6fWk_lQ_K5A",
        "duration": "6:28",
        "durationMinutes": 6,
        "channelName": "StatQuest with Josh Starmer",
        "index": 61
      },
      {
        "videoId": "sHRBg6BhKjI",
        "title": "Why Dividing By N Underestimates the Variance",
        "url": "https://www.youtube.com/watch?v=sHRBg6BhKjI",
        "duration": "17:15",
        "durationMinutes": 17,
        "channelName": "StatQuest with Josh Starmer",
        "index": 62
      }
    ]
  },
  "lit_research": {
    "playlistId": "PLF2KCgTC6mbQX8Creoyl4jI8q-xeyfcyj",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLF2KCgTC6mbQX8Creoyl4jI8q-xeyfcyj",
    "playlistTitle": "Lecture Series: Using PubMed to Find High-Quality Literature",
    "channelName": "Welch Medical Library",
    "totalVideos": 6,
    "videos": [
      {
        "videoId": "1otz5qrUbxo",
        "title": "PubMed Overview",
        "url": "https://www.youtube.com/watch?v=1otz5qrUbxo",
        "duration": "5:26",
        "durationMinutes": 5,
        "channelName": "Welch Medical Library",
        "index": 1
      },
      {
        "videoId": "qBV9HsPKXi0",
        "title": "PubMed: Basics of Searching",
        "url": "https://www.youtube.com/watch?v=qBV9HsPKXi0",
        "duration": "10:36",
        "durationMinutes": 11,
        "channelName": "Welch Medical Library",
        "index": 2
      },
      {
        "videoId": "9md0kGzZ8Ak",
        "title": "PubMed: Behind the Scenes",
        "url": "https://www.youtube.com/watch?v=9md0kGzZ8Ak",
        "duration": "11:25",
        "durationMinutes": 11,
        "channelName": "Welch Medical Library",
        "index": 3
      },
      {
        "videoId": "E101qvK8ZJY",
        "title": "PubMed: Filters and Field Tags",
        "url": "https://www.youtube.com/watch?v=E101qvK8ZJY",
        "duration": "11:03",
        "durationMinutes": 11,
        "channelName": "Welch Medical Library",
        "index": 4
      },
      {
        "videoId": "xR_pWVoVM-M",
        "title": "PubMed: Identifying Search Terms",
        "url": "https://www.youtube.com/watch?v=xR_pWVoVM-M",
        "duration": "10:08",
        "durationMinutes": 10,
        "channelName": "Welch Medical Library",
        "index": 5
      },
      {
        "videoId": "xGYFDrORpzA",
        "title": "PubMed: Building a Search",
        "url": "https://www.youtube.com/watch?v=xGYFDrORpzA",
        "duration": "17:14",
        "durationMinutes": 17,
        "channelName": "Welch Medical Library",
        "index": 6
      }
    ]
  },
  "res_method": {
    "playlistId": "PLvcb33xNTVUmfIpA5majoCXgLS5mFOcck",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLvcb33xNTVUmfIpA5majoCXgLS5mFOcck",
    "playlistTitle": "Research Methodology & Design 101",
    "channelName": "Grad Coach",
    "totalVideos": 56,
    "videos": [
      {
        "videoId": "TEqYnV6KWfY",
        "title": "Research Methodology 101: Simple Explainer With Examples (+ FREE Template)",
        "url": "https://www.youtube.com/watch?v=TEqYnV6KWfY",
        "duration": "1:04:04",
        "durationMinutes": 64,
        "channelName": "Grad Coach",
        "index": 1
      },
      {
        "videoId": "hECPeKv5tPM",
        "title": "Qualitative vs Quantitative vs Mixed Methods Research: How To Choose Research Methodology",
        "url": "https://www.youtube.com/watch?v=hECPeKv5tPM",
        "duration": "17:38",
        "durationMinutes": 18,
        "channelName": "Grad Coach",
        "index": 2
      },
      {
        "videoId": "Yoq-x4eVn6A",
        "title": "Saunders' Research Onion Model: Simple Explanation + Examples (Research Methodology 101 Lecture)",
        "url": "https://www.youtube.com/watch?v=Yoq-x4eVn6A",
        "duration": "39:08",
        "durationMinutes": 39,
        "channelName": "Grad Coach",
        "index": 3
      },
      {
        "videoId": "GEf5sGFXmUE",
        "title": "Research Paradigms & Philosophy: Positivism, Interpretivism and Pragmatism Explained (With Examples)",
        "url": "https://www.youtube.com/watch?v=GEf5sGFXmUE",
        "duration": "15:26",
        "durationMinutes": 15,
        "channelName": "Grad Coach",
        "index": 4
      },
      {
        "videoId": "CgrmjGPvFvQ",
        "title": "QUALITATIVE Research Design: Everything You Need To Know (With Examples)",
        "url": "https://www.youtube.com/watch?v=CgrmjGPvFvQ",
        "duration": "10:30",
        "durationMinutes": 11,
        "channelName": "Grad Coach",
        "index": 5
      },
      {
        "videoId": "j9A3ceOBihM",
        "title": "Qualitative Data Analysis 101 Tutorial: 6 Analysis Methods + Examples",
        "url": "https://www.youtube.com/watch?v=j9A3ceOBihM",
        "duration": "25:25",
        "durationMinutes": 25,
        "channelName": "Grad Coach",
        "index": 6
      },
      {
        "videoId": "VQbkw-SI8c4",
        "title": "QUANTITATIVE Research Design: Everything You Need To Know (With Examples)",
        "url": "https://www.youtube.com/watch?v=VQbkw-SI8c4",
        "duration": "11:23",
        "durationMinutes": 11,
        "channelName": "Grad Coach",
        "index": 7
      },
      {
        "videoId": "EUeQRE5UJpg",
        "title": "Quantitative Data Analysis 101 Tutorial: Descriptive vs Inferential Statistics (With Examples)",
        "url": "https://www.youtube.com/watch?v=EUeQRE5UJpg",
        "duration": "28:14",
        "durationMinutes": 28,
        "channelName": "Grad Coach",
        "index": 8
      },
      {
        "videoId": "hn-jyMxou24",
        "title": "How To Write The Research Methodology Chapter: 5 Time-Saving Tips + Examples",
        "url": "https://www.youtube.com/watch?v=hn-jyMxou24",
        "duration": "14:40",
        "durationMinutes": 15,
        "channelName": "Grad Coach",
        "index": 9
      },
      {
        "videoId": "W0vNS1VafXA",
        "title": "How To Write A Methodology Chapter For A Dissertation Or Thesis (4 Steps + Examples)",
        "url": "https://www.youtube.com/watch?v=W0vNS1VafXA",
        "duration": "25:23",
        "durationMinutes": 25,
        "channelName": "Grad Coach",
        "index": 10
      },
      {
        "videoId": "u4w0mC0EH74",
        "title": "Dissertation Methodology Chapter: 6 Costly Mistakes To AVOID (Including Examples)",
        "url": "https://www.youtube.com/watch?v=u4w0mC0EH74",
        "duration": "24:31",
        "durationMinutes": 25,
        "channelName": "Grad Coach",
        "index": 11
      },
      {
        "videoId": "-_Y59g4bRiI",
        "title": "Research Methodology Example: Step-By-Step Chapter Walkthrough (+ FREE Methodology Template)",
        "url": "https://www.youtube.com/watch?v=-_Y59g4bRiI",
        "duration": "29:22",
        "durationMinutes": 29,
        "channelName": "Grad Coach",
        "index": 12
      },
      {
        "videoId": "5vIeDCcApc8",
        "title": "Cross-Sectional Study vs Longitudinal Study: Pros, Cons & How To Choose (With Examples)",
        "url": "https://www.youtube.com/watch?v=5vIeDCcApc8",
        "duration": "6:49",
        "durationMinutes": 7,
        "channelName": "Grad Coach",
        "index": 13
      },
      {
        "videoId": "kwZl6Y58s_s",
        "title": "Primary Sources, Secondary Sources & Tertiary Sources: Explained Simply (With Examples)",
        "url": "https://www.youtube.com/watch?v=kwZl6Y58s_s",
        "duration": "10:30",
        "durationMinutes": 11,
        "channelName": "Grad Coach",
        "index": 14
      },
      {
        "videoId": "fSmedyVv-Us",
        "title": "Sampling Methods 101: Probability & Non-Probability Sampling Explained Simply",
        "url": "https://www.youtube.com/watch?v=fSmedyVv-Us",
        "duration": "18:28",
        "durationMinutes": 18,
        "channelName": "Grad Coach",
        "index": 15
      },
      {
        "videoId": "rmHsva1loi4",
        "title": "Research Limitations & Delimitations: Simple Explainer + Explainer",
        "url": "https://www.youtube.com/watch?v=rmHsva1loi4",
        "duration": "6:04",
        "durationMinutes": 6,
        "channelName": "Grad Coach",
        "index": 16
      },
      {
        "videoId": "YZG7oo4OwOg",
        "title": "Research Bias 101: Selection Bias, Analysis Bias and Procedural Bias Explained (With Examples)",
        "url": "https://www.youtube.com/watch?v=YZG7oo4OwOg",
        "duration": "11:36",
        "durationMinutes": 12,
        "channelName": "Grad Coach",
        "index": 17
      },
      {
        "videoId": "SplCk-t1BeA",
        "title": "Descriptive Statistics: FULL Tutorial - Mean, Median, Mode, Variance & SD (With Examples)",
        "url": "https://www.youtube.com/watch?v=SplCk-t1BeA",
        "duration": "13:25",
        "durationMinutes": 13,
        "channelName": "Grad Coach",
        "index": 18
      },
      {
        "videoId": "6E6pB5JFLgM",
        "title": "Inferential Statistics FULL Tutorial: T-Test, ANOVA, Chi-Square, Correlation & Regression Analysis",
        "url": "https://www.youtube.com/watch?v=6E6pB5JFLgM",
        "duration": "13:03",
        "durationMinutes": 13,
        "channelName": "Grad Coach",
        "index": 19
      },
      {
        "videoId": "42-d2HdbyS8",
        "title": "How To Write A Research Question: Full Explainer With Clear Examples",
        "url": "https://www.youtube.com/watch?v=42-d2HdbyS8",
        "duration": "8:32",
        "durationMinutes": 9,
        "channelName": "Grad Coach",
        "index": 20
      },
      {
        "videoId": "nJza2kfI8GU",
        "title": "What Is Research Methodology? Full Step-By-Step Tutorial/Webinar With Examples + FREE TEMPLATE",
        "url": "https://www.youtube.com/watch?v=nJza2kfI8GU",
        "duration": "35:15",
        "durationMinutes": 35,
        "channelName": "Grad Coach",
        "index": 21
      },
      {
        "videoId": "FLXY1qhiHCM",
        "title": "Research Methodology 101: 4 HACKS to Optimize Your Approach & SAVE You Time",
        "url": "https://www.youtube.com/watch?v=FLXY1qhiHCM",
        "duration": "29:49",
        "durationMinutes": 30,
        "channelName": "Grad Coach",
        "index": 22
      },
      {
        "videoId": "3pjilybtP8g",
        "title": "What Are RESEARCH ETHICS? The 4 Ethical Considerations Explained Simply (With Examples)",
        "url": "https://www.youtube.com/watch?v=3pjilybtP8g",
        "duration": "8:56",
        "durationMinutes": 9,
        "channelName": "Grad Coach",
        "index": 23
      },
      {
        "videoId": "r1mcRvMznM0",
        "title": "Interviewing 101: Structured, Unstructured & Semi-Structured Interviews Explained (With Examples)",
        "url": "https://www.youtube.com/watch?v=r1mcRvMznM0",
        "duration": "7:36",
        "durationMinutes": 8,
        "channelName": "Grad Coach",
        "index": 24
      },
      {
        "videoId": "066dr9Iljb8",
        "title": "Triangulation In Research: The ULTIMATE Credibility Enhancer (Definition, Types & Examples)",
        "url": "https://www.youtube.com/watch?v=066dr9Iljb8",
        "duration": "5:59",
        "durationMinutes": 6,
        "channelName": "Grad Coach",
        "index": 25
      },
      {
        "videoId": "cClsO1xk6GQ",
        "title": "You Need To Understand These Terms (Correctly)",
        "url": "https://www.youtube.com/watch?v=cClsO1xk6GQ",
        "duration": "29:23",
        "durationMinutes": 29,
        "channelName": "Grad Coach",
        "index": 26
      },
      {
        "videoId": "CsvTS_Y_I20",
        "title": "Trustworthiness in Qualitative Studies: Credibility, Transferability, Dependability & Confirmability",
        "url": "https://www.youtube.com/watch?v=CsvTS_Y_I20",
        "duration": "11:17",
        "durationMinutes": 11,
        "channelName": "Grad Coach",
        "index": 27
      },
      {
        "videoId": "meWPPepnt_Q",
        "title": "Qualitative Data Analysis Methods 101: How To Choose The Right One For Your Study",
        "url": "https://www.youtube.com/watch?v=meWPPepnt_Q",
        "duration": "13:20",
        "durationMinutes": 13,
        "channelName": "Grad Coach",
        "index": 28
      },
      {
        "videoId": "PUTuQecOulM",
        "title": "Why You’re STILL Stuck With Your Dissertation",
        "url": "https://www.youtube.com/watch?v=PUTuQecOulM",
        "duration": "30:48",
        "durationMinutes": 31,
        "channelName": "Grad Coach",
        "index": 29
      },
      {
        "videoId": "Ap-Ymw_eALE",
        "title": "How To NOT Wreck Your Research Methodology 🎓",
        "url": "https://www.youtube.com/watch?v=Ap-Ymw_eALE",
        "duration": "5:36",
        "durationMinutes": 6,
        "channelName": "Grad Coach",
        "index": 30
      },
      {
        "videoId": "-jaedg6OEd4",
        "title": "How To Craft Your Research Methodology The SMART Way - 4 Insider \"Hacks\" You Need To Know",
        "url": "https://www.youtube.com/watch?v=-jaedg6OEd4",
        "duration": "43:58",
        "durationMinutes": 44,
        "channelName": "Grad Coach",
        "index": 31
      },
      {
        "videoId": "JgLkOlknOsg",
        "title": "Research Methodology 101 - Full Q&A Workshop For Postgraduate Students",
        "url": "https://www.youtube.com/watch?v=JgLkOlknOsg",
        "duration": "29:04",
        "durationMinutes": 29,
        "channelName": "Grad Coach",
        "index": 32
      },
      {
        "videoId": "wI-d6Mte2V4",
        "title": "What Examiners Look For In A Research Methodology",
        "url": "https://www.youtube.com/watch?v=wI-d6Mte2V4",
        "duration": "2:30",
        "durationMinutes": 3,
        "channelName": "Grad Coach",
        "index": 33
      },
      {
        "videoId": "5JNNmRsfS-8",
        "title": "How to Use Saunders' Research Onion in Your Dissertation",
        "url": "https://www.youtube.com/watch?v=5JNNmRsfS-8",
        "duration": "4:34",
        "durationMinutes": 5,
        "channelName": "Grad Coach",
        "index": 34
      },
      {
        "videoId": "E24z5Uv5Fas",
        "title": "How to Choose the Right Research Methodology",
        "url": "https://www.youtube.com/watch?v=E24z5Uv5Fas",
        "duration": "4:24",
        "durationMinutes": 4,
        "channelName": "Grad Coach",
        "index": 35
      },
      {
        "videoId": "v6qYFTNsaNY",
        "title": "How to Justify Your Research Methodology Clearly",
        "url": "https://www.youtube.com/watch?v=v6qYFTNsaNY",
        "duration": "3:57",
        "durationMinutes": 4,
        "channelName": "Grad Coach",
        "index": 36
      },
      {
        "videoId": "JErWXQ18iPc",
        "title": "What Examiners EXPECT in Interview-Based Research",
        "url": "https://www.youtube.com/watch?v=JErWXQ18iPc",
        "duration": "3:53",
        "durationMinutes": 4,
        "channelName": "Grad Coach",
        "index": 37
      },
      {
        "videoId": "jOTf5sj2RrM",
        "title": "Should I Use Mixed Methods in My Study?",
        "url": "https://www.youtube.com/watch?v=jOTf5sj2RrM",
        "duration": "4:26",
        "durationMinutes": 4,
        "channelName": "Grad Coach",
        "index": 38
      },
      {
        "videoId": "WB3KUzfQI88",
        "title": "AI and Dissertation Writing: What’s Allowed?",
        "url": "https://www.youtube.com/watch?v=WB3KUzfQI88",
        "duration": "4:04",
        "durationMinutes": 4,
        "channelName": "Grad Coach",
        "index": 39
      },
      {
        "videoId": "nH2rFsPF31A",
        "title": "Ontology And Epistemology In Research (Simple Explanation)",
        "url": "https://www.youtube.com/watch?v=nH2rFsPF31A",
        "duration": "4:25",
        "durationMinutes": 4,
        "channelName": "Grad Coach",
        "index": 40
      },
      {
        "videoId": "vuFXXEYo7V8",
        "title": "Get Your Data Analysis RIGHT",
        "url": "https://www.youtube.com/watch?v=vuFXXEYo7V8",
        "duration": "33:03",
        "durationMinutes": 33,
        "channelName": "Grad Coach",
        "index": 41
      },
      {
        "videoId": "KoVqu8XmC_U",
        "title": "P-Value: Statistical Significance vs Practical Significance",
        "url": "https://www.youtube.com/watch?v=KoVqu8XmC_U",
        "duration": "4:07",
        "durationMinutes": 4,
        "channelName": "Grad Coach",
        "index": 42
      },
      {
        "videoId": "VQvB2m44R3I",
        "title": "Which Statistical Test Should I Use?",
        "url": "https://www.youtube.com/watch?v=VQvB2m44R3I",
        "duration": "5:04",
        "durationMinutes": 5,
        "channelName": "Grad Coach",
        "index": 43
      },
      {
        "videoId": "xZJKXAgZ-j0",
        "title": "Do You Really Need Software for Qualitative Coding?",
        "url": "https://www.youtube.com/watch?v=xZJKXAgZ-j0",
        "duration": "2:45",
        "durationMinutes": 3,
        "channelName": "Grad Coach",
        "index": 44
      },
      {
        "videoId": "yEWvAt2vg7c",
        "title": "New To Qualitative Analysis? Watch This FIRST.",
        "url": "https://www.youtube.com/watch?v=yEWvAt2vg7c",
        "duration": "2:12",
        "durationMinutes": 2,
        "channelName": "Grad Coach",
        "index": 45
      },
      {
        "videoId": "ZG8NnPpoUGA",
        "title": "How to Know If Your Qualitative Themes Are Valid",
        "url": "https://www.youtube.com/watch?v=ZG8NnPpoUGA",
        "duration": "3:18",
        "durationMinutes": 3,
        "channelName": "Grad Coach",
        "index": 46
      },
      {
        "videoId": "JKYDhJfpT78",
        "title": "How to Reduce 100+ Qualitative Codes Without Losing Meaning",
        "url": "https://www.youtube.com/watch?v=JKYDhJfpT78",
        "duration": "3:10",
        "durationMinutes": 3,
        "channelName": "Grad Coach",
        "index": 47
      },
      {
        "videoId": "ZdCcAukQufg",
        "title": "Don't Make THIS MISTAKE With Qualitative Research",
        "url": "https://www.youtube.com/watch?v=ZdCcAukQufg",
        "duration": "3:03",
        "durationMinutes": 3,
        "channelName": "Grad Coach",
        "index": 48
      },
      {
        "videoId": "u05x-9nUWfs",
        "title": "How to Handle Statistical Outliers Without Bias",
        "url": "https://www.youtube.com/watch?v=u05x-9nUWfs",
        "duration": "2:02",
        "durationMinutes": 2,
        "channelName": "Grad Coach",
        "index": 49
      },
      {
        "videoId": "OoLBjNQivsw",
        "title": "Coding Your Interview Data Too Early? Avoid This Common Mistake",
        "url": "https://www.youtube.com/watch?v=OoLBjNQivsw",
        "duration": "2:03",
        "durationMinutes": 2,
        "channelName": "Grad Coach",
        "index": 50
      },
      {
        "videoId": "PX__f7TbXuI",
        "title": "Quantitative Data Analysis for Beginners: A Plain-Language Tutorial",
        "url": "https://www.youtube.com/watch?v=PX__f7TbXuI",
        "duration": "2:43",
        "durationMinutes": 3,
        "channelName": "Grad Coach",
        "index": 51
      },
      {
        "videoId": "cOwQlj3suak",
        "title": "What Do You Do With Non-Significant Results?",
        "url": "https://www.youtube.com/watch?v=cOwQlj3suak",
        "duration": "2:43",
        "durationMinutes": 3,
        "channelName": "Grad Coach",
        "index": 52
      },
      {
        "videoId": "5zENPVfXyfc",
        "title": "The Biggest Research Methodology Mistake Students Make",
        "url": "https://www.youtube.com/watch?v=5zENPVfXyfc",
        "duration": "6:00",
        "durationMinutes": 6,
        "channelName": "Grad Coach",
        "index": 53
      },
      {
        "videoId": "sVUjCoSthis",
        "title": "Dissertation Q&A: The Biggest Questions Answered",
        "url": "https://www.youtube.com/watch?v=sVUjCoSthis",
        "duration": "36:08",
        "durationMinutes": 36,
        "channelName": "Grad Coach",
        "index": 54
      },
      {
        "videoId": "FOK6sQIhxgw",
        "title": "How To Structure Your Methodology Chapter For Mixed Methods Research",
        "url": "https://www.youtube.com/watch?v=FOK6sQIhxgw",
        "duration": "4:43",
        "durationMinutes": 5,
        "channelName": "Grad Coach",
        "index": 55
      },
      {
        "videoId": "rBXgcriA838",
        "title": "Systematic Literature Review: Avoid These COSTLY Mistakes",
        "url": "https://www.youtube.com/watch?v=rBXgcriA838",
        "duration": "5:33",
        "durationMinutes": 6,
        "channelName": "Grad Coach",
        "index": 56
      }
    ]
  },
  "biotech_lab": {
    "playlistId": "PLtNHazY8vVemSIXDPLc7kZy42EdpTayFo",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLtNHazY8vVemSIXDPLc7kZy42EdpTayFo",
    "playlistTitle": "Techniques | Complete Lecture Series",
    "channelName": "Vedemy",
    "totalVideos": 27,
    "videos": [
      {
        "videoId": "Cz7pt0VtRA4",
        "title": "Radiolabeling Methods | L27 | Complete Lecture | Techniques | CSIR NET | VEDEMY",
        "url": "https://www.youtube.com/watch?v=Cz7pt0VtRA4",
        "duration": "2:30:01",
        "durationMinutes": 150,
        "channelName": "Vedemy",
        "index": 1
      },
      {
        "videoId": "ILgZBZLcyyU",
        "title": "Eletrophysiological methods | L26 | Complete Lecture | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=ILgZBZLcyyU",
        "duration": "2:35:10",
        "durationMinutes": 155,
        "channelName": "Vedemy",
        "index": 2
      },
      {
        "videoId": "cynNLliL-L8",
        "title": "Microscopy | Part-2 | L25 | Complete Lecture | Techniques | CSIR NET | VEDEMY",
        "url": "https://www.youtube.com/watch?v=cynNLliL-L8",
        "duration": "2:09:20",
        "durationMinutes": 129,
        "channelName": "Vedemy",
        "index": 3
      },
      {
        "videoId": "F10B1ewmjv0",
        "title": "Microscopy | Part-1 | L24 | Complete Lecture | Techniques | CSIR NET | VEDEMY",
        "url": "https://www.youtube.com/watch?v=F10B1ewmjv0",
        "duration": "2:17:18",
        "durationMinutes": 137,
        "channelName": "Vedemy",
        "index": 4
      },
      {
        "videoId": "DxZqqp_udjY",
        "title": "Immunological Techniques | L23 | Complete Lecture | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=DxZqqp_udjY",
        "duration": "2:15:42",
        "durationMinutes": 136,
        "channelName": "Vedemy",
        "index": 5
      },
      {
        "videoId": "DWWB_Qazy-Q",
        "title": "Cytological Techniques | L22 | Complete Lecture | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=DWWB_Qazy-Q",
        "duration": "2:30:02",
        "durationMinutes": 150,
        "channelName": "Vedemy",
        "index": 6
      },
      {
        "videoId": "y8VguGvFgWc",
        "title": "Mass Spectrometry | Part-2 | L21 | Complete Lecture | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=y8VguGvFgWc",
        "duration": "2:31:26",
        "durationMinutes": 151,
        "channelName": "Vedemy",
        "index": 7
      },
      {
        "videoId": "l0Hx0oj3pf4",
        "title": "Mass Spetrometry | Part-1 | L20 | Complete Lecture | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=l0Hx0oj3pf4",
        "duration": "2:26:10",
        "durationMinutes": 146,
        "channelName": "Vedemy",
        "index": 8
      },
      {
        "videoId": "Eo4VuJkgc_c",
        "title": "NMR | L19 | Complete Lecture | Techniques | CSIR NET Life Science | VEDEMY",
        "url": "https://www.youtube.com/watch?v=Eo4VuJkgc_c",
        "duration": "2:59:11",
        "durationMinutes": 179,
        "channelName": "Vedemy",
        "index": 9
      },
      {
        "videoId": "J43WMBuAAmc",
        "title": "Fluorescence | Spectroscopy | L18 | Complete Lecture | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=J43WMBuAAmc",
        "duration": "2:32:55",
        "durationMinutes": 153,
        "channelName": "Vedemy",
        "index": 10
      },
      {
        "videoId": "Z8OJljsvFbE",
        "title": "Spectroscopy | L17 | Complete Lecture | Techniques | CSIR NET Life Science | VEDEMY",
        "url": "https://www.youtube.com/watch?v=Z8OJljsvFbE",
        "duration": "2:43:25",
        "durationMinutes": 163,
        "channelName": "Vedemy",
        "index": 11
      },
      {
        "videoId": "lsfOA19q5-I",
        "title": "Gene Targeting | L16 | Complete lecture | Techniques | CSIR NET Life Science | VEDEMY",
        "url": "https://www.youtube.com/watch?v=lsfOA19q5-I",
        "duration": "2:22:00",
        "durationMinutes": 142,
        "channelName": "Vedemy",
        "index": 12
      },
      {
        "videoId": "7S6L70YG3II",
        "title": "Agrobacterium Mediated Transfer | Transgenics | L15 | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=7S6L70YG3II",
        "duration": "3:09:56",
        "durationMinutes": 190,
        "channelName": "Vedemy",
        "index": 13
      },
      {
        "videoId": "vJbotSiZm5I",
        "title": "Restriction Digestion and Mapping | L14 | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=vJbotSiZm5I",
        "duration": "2:38:14",
        "durationMinutes": 158,
        "channelName": "Vedemy",
        "index": 14
      },
      {
        "videoId": "ARg8rj_JVIY",
        "title": "Gene Cloning Process | L13 | Complete Lecture | Techniques | CSIR NET | VEDEMY",
        "url": "https://www.youtube.com/watch?v=ARg8rj_JVIY",
        "duration": "2:36:45",
        "durationMinutes": 157,
        "channelName": "Vedemy",
        "index": 15
      },
      {
        "videoId": "xZs-XyDEKb8",
        "title": "Restriction Enzyme | L12 | Complete Lecture | Techniques | CSIR NET | VEDEMY",
        "url": "https://www.youtube.com/watch?v=xZs-XyDEKb8",
        "duration": "2:24:05",
        "durationMinutes": 144,
        "channelName": "Vedemy",
        "index": 16
      },
      {
        "videoId": "E6dWXQFzPwg",
        "title": "RDT Basics | L11 | Complete Lecture | Techniques | CSIR NET Life Science | VEDEMY",
        "url": "https://www.youtube.com/watch?v=E6dWXQFzPwg",
        "duration": "3:02:56",
        "durationMinutes": 183,
        "channelName": "Vedemy",
        "index": 17
      },
      {
        "videoId": "k-MkBekKJ-k",
        "title": "Molecular Markers DNA Fingerprinting | L10 | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=k-MkBekKJ-k",
        "duration": "2:07:12",
        "durationMinutes": 127,
        "channelName": "Vedemy",
        "index": 18
      },
      {
        "videoId": "-37TeBkq15U",
        "title": "Protein Hybridization | L9 | Complete Lecture | Techniques | CSIR NET | VEDEMY",
        "url": "https://www.youtube.com/watch?v=-37TeBkq15U",
        "duration": "2:18:07",
        "durationMinutes": 138,
        "channelName": "Vedemy",
        "index": 19
      },
      {
        "videoId": "I5eatDGS240",
        "title": "Blotting Technique | L8 | Complete Lecture | Techniques | CSIR NET Life Science | VEDEMY",
        "url": "https://www.youtube.com/watch?v=I5eatDGS240",
        "duration": "2:22:01",
        "durationMinutes": 142,
        "channelName": "Vedemy",
        "index": 20
      },
      {
        "videoId": "KJjq4OWL4iE",
        "title": "Hybridization of Nucleic Acid and Protein | L7 | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=KJjq4OWL4iE",
        "duration": "2:38:19",
        "durationMinutes": 158,
        "channelName": "Vedemy",
        "index": 21
      },
      {
        "videoId": "7sGk7Xs7h1g",
        "title": "PCR Modification | L6 | Complete Lecture | Techniques | CSIR NET Life Science | VEDEMY",
        "url": "https://www.youtube.com/watch?v=7sGk7Xs7h1g",
        "duration": "2:32:59",
        "durationMinutes": 153,
        "channelName": "Vedemy",
        "index": 22
      },
      {
        "videoId": "8BkB_WcYZRo",
        "title": "Polymerase Chain Reaction | L5 | Complete Lecture | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=8BkB_WcYZRo",
        "duration": "2:13:20",
        "durationMinutes": 133,
        "channelName": "Vedemy",
        "index": 23
      },
      {
        "videoId": "HsQDgBP8x9A",
        "title": "Electrophoresis | Part-2 | L4 | Complete Lecture | Techniques | CSIR-UGC-DBT | VEDEMY",
        "url": "https://www.youtube.com/watch?v=HsQDgBP8x9A",
        "duration": "2:23:17",
        "durationMinutes": 143,
        "channelName": "Vedemy",
        "index": 24
      },
      {
        "videoId": "oDa5v4sA-m8",
        "title": "Electrophoresis | Complete Lecture | L3 | Techniques | CSIR | GATE | VEDEMY",
        "url": "https://www.youtube.com/watch?v=oDa5v4sA-m8",
        "duration": "2:23:08",
        "durationMinutes": 143,
        "channelName": "Vedemy",
        "index": 25
      },
      {
        "videoId": "8Fd2MdtBfRA",
        "title": "DNA & RNA Isolation | Complete Lecture | L2 | Techniques | CSIR | GATE | VEDEMY",
        "url": "https://www.youtube.com/watch?v=8Fd2MdtBfRA",
        "duration": "3:05:02",
        "durationMinutes": 185,
        "channelName": "Vedemy",
        "index": 26
      },
      {
        "videoId": "VVMkeiMwuR0",
        "title": "DNA & RNA Isolation | Complete Lecture | L1 | Techniques | CSIR | GATE | VEDEMY",
        "url": "https://www.youtube.com/watch?v=VVMkeiMwuR0",
        "duration": "2:30:29",
        "durationMinutes": 150,
        "channelName": "Vedemy",
        "index": 27
      }
    ]
  },
  "life_data": {
    "playlistId": "PLe1-kjuYBZ07-9C2ntn_G81g59ZEK7KNc",
    "playlistUrl": "https://www.youtube.com/playlist?list=PLe1-kjuYBZ07-9C2ntn_G81g59ZEK7KNc",
    "playlistTitle": "Python for Bioinformatics - Beginner Level",
    "channelName": "Bioinformatics Coach",
    "totalVideos": 28,
    "videos": [
      {
        "videoId": "uJZLZhRhK90",
        "title": "Bioinformatics for beginners | Course | Python programming  STRINGS  for DNA and Protein sequences",
        "url": "https://www.youtube.com/watch?v=uJZLZhRhK90",
        "duration": "1:21:29",
        "durationMinutes": 81,
        "channelName": "Bioinformatics Coach",
        "index": 1
      },
      {
        "videoId": "JneTsYPmnc0",
        "title": "Bioinformatics for beginners | Course | Python programming | Tutorial |  Intro",
        "url": "https://www.youtube.com/watch?v=JneTsYPmnc0",
        "duration": "4:31",
        "durationMinutes": 5,
        "channelName": "Bioinformatics Coach",
        "index": 2
      },
      {
        "videoId": "aUEPgKS6JMc",
        "title": "Python for Bioinformatics - DataTypes LISTS  for  storing and manipulating DNA and Protein sequences",
        "url": "https://www.youtube.com/watch?v=aUEPgKS6JMc",
        "duration": "1:02:49",
        "durationMinutes": 63,
        "channelName": "Bioinformatics Coach",
        "index": 3
      },
      {
        "videoId": "pNCafgoXs7Y",
        "title": "Python for Bioinformatics for Beginners  | DNA and Protein Sequences Analysis| Part 1",
        "url": "https://www.youtube.com/watch?v=pNCafgoXs7Y",
        "duration": "10:50",
        "durationMinutes": 11,
        "channelName": "Bioinformatics Coach",
        "index": 4
      },
      {
        "videoId": "wFgQFrEJWcs",
        "title": "Python for Bioinformatics #4: Extract subsequences using indexing & slicing",
        "url": "https://www.youtube.com/watch?v=wFgQFrEJWcs",
        "duration": "18:30",
        "durationMinutes": 19,
        "channelName": "Bioinformatics Coach",
        "index": 5
      },
      {
        "videoId": "qYJHDVcfugI",
        "title": "Python for Bioinformatics for Beginners  | Tutorial #5  Data types -  Lists",
        "url": "https://www.youtube.com/watch?v=qYJHDVcfugI",
        "duration": "15:12",
        "durationMinutes": 15,
        "channelName": "Bioinformatics Coach",
        "index": 6
      },
      {
        "videoId": "binMxzgZpSs",
        "title": "Bioinformatics for Beginners | Course | Python Programming | Find the reverse of  sequences",
        "url": "https://www.youtube.com/watch?v=binMxzgZpSs",
        "duration": "14:16",
        "durationMinutes": 14,
        "channelName": "Bioinformatics Coach",
        "index": 7
      },
      {
        "videoId": "6PDAwI8GnD8",
        "title": "Python for Bioinformatics | Beginners | Functions | How to Reuse Codes",
        "url": "https://www.youtube.com/watch?v=6PDAwI8GnD8",
        "duration": "19:31",
        "durationMinutes": 20,
        "channelName": "Bioinformatics Coach",
        "index": 8
      },
      {
        "videoId": "cNir1IitMNo",
        "title": "Bioinformatics for beginners | Course | Python programming | sequence manipulation using Strings| 1",
        "url": "https://www.youtube.com/watch?v=cNir1IitMNo",
        "duration": "22:05",
        "durationMinutes": 22,
        "channelName": "Bioinformatics Coach",
        "index": 9
      },
      {
        "videoId": "JBy6mztTVUA",
        "title": "Python for Bioinformatics | #1  Data Types (Episode 1)",
        "url": "https://www.youtube.com/watch?v=JBy6mztTVUA",
        "duration": "18:07",
        "durationMinutes": 18,
        "channelName": "Bioinformatics Coach",
        "index": 10
      },
      {
        "videoId": "IfP7B-JBbac",
        "title": "r Bioinformatics for Beginners | Counting DNA sequence features in a genbank file  | Part 1",
        "url": "https://www.youtube.com/watch?v=IfP7B-JBbac",
        "duration": "12:59",
        "durationMinutes": 13,
        "channelName": "Bioinformatics Coach",
        "index": 11
      },
      {
        "videoId": "df7XR6tE8Ik",
        "title": "Python for Bioinformatics for beginners | Find the reverse of DNA and protein sequences",
        "url": "https://www.youtube.com/watch?v=df7XR6tE8Ik",
        "duration": "14:16",
        "durationMinutes": 14,
        "channelName": "Bioinformatics Coach",
        "index": 12
      },
      {
        "videoId": "hVKpzlh3UVw",
        "title": "Reading Multiple GenBank Files and Count feature | Python for Bioinformatics for Beginners",
        "url": "https://www.youtube.com/watch?v=hVKpzlh3UVw",
        "duration": "27:08",
        "durationMinutes": 27,
        "channelName": "Bioinformatics Coach",
        "index": 13
      },
      {
        "videoId": "1q3y50lpg40",
        "title": "Python for Bioinformatics for Beginners- How I Generate DNA Sequences",
        "url": "https://www.youtube.com/watch?v=1q3y50lpg40",
        "duration": "24:19",
        "durationMinutes": 24,
        "channelName": "Bioinformatics Coach",
        "index": 14
      },
      {
        "videoId": "H6skN0Thl1c",
        "title": "Python for Bioinformatics | Finding DNA nucleotide sequences and complements using python Codes",
        "url": "https://www.youtube.com/watch?v=H6skN0Thl1c",
        "duration": "28:09",
        "durationMinutes": 28,
        "channelName": "Bioinformatics Coach",
        "index": 15
      },
      {
        "videoId": "GAsuUDAmaaU",
        "title": "Find the reverse of DNA  and Protein sequences with Python | Bioinformatics for Beginners",
        "url": "https://www.youtube.com/watch?v=GAsuUDAmaaU",
        "duration": "23:52",
        "durationMinutes": 24,
        "channelName": "Bioinformatics Coach",
        "index": 16
      },
      {
        "videoId": "IBjPSHDg-Vw",
        "title": "How to run python codes online",
        "url": "https://www.youtube.com/watch?v=IBjPSHDg-Vw",
        "duration": "0:57",
        "durationMinutes": 1,
        "channelName": "Bioinformatics Coach",
        "index": 17
      },
      {
        "videoId": "tfL6m9yE9bI",
        "title": "Bioinformatics for beginners | Python programming | Tutorial |  Numerical data types",
        "url": "https://www.youtube.com/watch?v=tfL6m9yE9bI",
        "duration": "18:07",
        "durationMinutes": 18,
        "channelName": "Bioinformatics Coach",
        "index": 18
      },
      {
        "videoId": "nIJYMagKeF4",
        "title": "Bioinformatics for beginners | Course | Python programming | DNA and Protein sequence manipulation",
        "url": "https://www.youtube.com/watch?v=nIJYMagKeF4",
        "duration": "1:14:18",
        "durationMinutes": 74,
        "channelName": "Bioinformatics Coach",
        "index": 19
      },
      {
        "videoId": "rZv4U3q4big",
        "title": "Bioinformatics for beginners | Course | Python programming | DNA and Protein sequence manipulation",
        "url": "https://www.youtube.com/watch?v=rZv4U3q4big",
        "duration": "1:25:29",
        "durationMinutes": 85,
        "channelName": "Bioinformatics Coach",
        "index": 20
      },
      {
        "videoId": "hb8M3MRmge8",
        "title": "Python for Bioinformatics | Lists  for DNA and Protein sequence manipulation",
        "url": "https://www.youtube.com/watch?v=hb8M3MRmge8",
        "duration": "1:06:02",
        "durationMinutes": 66,
        "channelName": "Bioinformatics Coach",
        "index": 21
      },
      {
        "videoId": "UuFQyXDMwac",
        "title": "Bioinformatics for beginners |Python programming  Complement sequences for DNA and Protein sequences",
        "url": "https://www.youtube.com/watch?v=UuFQyXDMwac",
        "duration": "58:19",
        "durationMinutes": 58,
        "channelName": "Bioinformatics Coach",
        "index": 22
      },
      {
        "videoId": "eAjZAnsg9ek",
        "title": "Pandas Python Tutorial for Beginners  -Introduction - Full Course",
        "url": "https://www.youtube.com/watch?v=eAjZAnsg9ek",
        "duration": "1:10:08",
        "durationMinutes": 70,
        "channelName": "Bioinformatics Coach",
        "index": 23
      },
      {
        "videoId": "GTysPOACK0s",
        "title": "Python Tutorial for Bioinformatics- How to Subset Pandas Dataframes",
        "url": "https://www.youtube.com/watch?v=GTysPOACK0s",
        "duration": "1:06:22",
        "durationMinutes": 66,
        "channelName": "Bioinformatics Coach",
        "index": 24
      },
      {
        "videoId": "8Db-6x_iCNk",
        "title": "Read VCF files with Python Pandas | Python for Bioinformatics  | DNA and Protein Sequences",
        "url": "https://www.youtube.com/watch?v=8Db-6x_iCNk",
        "duration": "22:50",
        "durationMinutes": 23,
        "channelName": "Bioinformatics Coach",
        "index": 25
      },
      {
        "videoId": "6ooufZEVRUk",
        "title": "Python for Bioinformatics for Beginners | Read FASTA files for DNA and Protein Sequences | Part 1",
        "url": "https://www.youtube.com/watch?v=6ooufZEVRUk",
        "duration": "8:31",
        "durationMinutes": 9,
        "channelName": "Bioinformatics Coach",
        "index": 26
      },
      {
        "videoId": "ZolW-o5m2Eo",
        "title": "Python for Bioinformatics for Beginners | Read FASTA files or DNA and Protein Sequences  Part 2",
        "url": "https://www.youtube.com/watch?v=ZolW-o5m2Eo",
        "duration": "19:57",
        "durationMinutes": 20,
        "channelName": "Bioinformatics Coach",
        "index": 27
      },
      {
        "videoId": "pmYyEsRNt98",
        "title": "Bioinformatics for Beginners | How to read Genbank Files",
        "url": "https://www.youtube.com/watch?v=pmYyEsRNt98",
        "duration": "15:37",
        "durationMinutes": 16,
        "channelName": "Bioinformatics Coach",
        "index": 28
      }
    ]
  },
  "sci_project": {
    "playlistId": "PL-W1Hxv8i_Lc5n-uT52HLY2wh8xaiaHzc",
    "playlistUrl": "https://www.youtube.com/playlist?list=PL-W1Hxv8i_Lc5n-uT52HLY2wh8xaiaHzc",
    "playlistTitle": "Research Paper Writing Course",
    "channelName": "Ref-n-Write Academic Software",
    "totalVideos": 9,
    "videos": [
      {
        "videoId": "VIy4A3zmljA",
        "title": "#1 Course Introduction: How to Write a Research paper?",
        "url": "https://www.youtube.com/watch?v=VIy4A3zmljA",
        "duration": "1:48",
        "durationMinutes": 2,
        "channelName": "Ref-n-Write Academic Software",
        "index": 1
      },
      {
        "videoId": "Rw7f32ZiNy4",
        "title": "#2 How to Write the Introduction Paragraph of a Research Paper?",
        "url": "https://www.youtube.com/watch?v=Rw7f32ZiNy4",
        "duration": "7:50",
        "durationMinutes": 8,
        "channelName": "Ref-n-Write Academic Software",
        "index": 2
      },
      {
        "videoId": "eY6vAYzZ3M0",
        "title": "#3 How to Write the Literature Review of a Research Paper?",
        "url": "https://www.youtube.com/watch?v=eY6vAYzZ3M0",
        "duration": "7:56",
        "durationMinutes": 8,
        "channelName": "Ref-n-Write Academic Software",
        "index": 3
      },
      {
        "videoId": "wHkunx8kW5I",
        "title": "#4 How to Formulate Research Questions for a Research Paper?",
        "url": "https://www.youtube.com/watch?v=wHkunx8kW5I",
        "duration": "6:20",
        "durationMinutes": 6,
        "channelName": "Ref-n-Write Academic Software",
        "index": 4
      },
      {
        "videoId": "taa2DDG4z1Q",
        "title": "#5 How to Write the Materials and Methods Section of a Research Paper?",
        "url": "https://www.youtube.com/watch?v=taa2DDG4z1Q",
        "duration": "6:55",
        "durationMinutes": 7,
        "channelName": "Ref-n-Write Academic Software",
        "index": 5
      },
      {
        "videoId": "4QCXf0cwo3w",
        "title": "#6 How to Write the Results Section of a Research Paper?",
        "url": "https://www.youtube.com/watch?v=4QCXf0cwo3w",
        "duration": "8:24",
        "durationMinutes": 8,
        "channelName": "Ref-n-Write Academic Software",
        "index": 6
      },
      {
        "videoId": "DHHYWyoyoCI",
        "title": "#7 How to Write the Discussion Section of a Research Paper?",
        "url": "https://www.youtube.com/watch?v=DHHYWyoyoCI",
        "duration": "9:45",
        "durationMinutes": 10,
        "channelName": "Ref-n-Write Academic Software",
        "index": 7
      },
      {
        "videoId": "Y3rPZ8uEYrQ",
        "title": "#8 How to Write the Conclusion Section of a Research Paper?",
        "url": "https://www.youtube.com/watch?v=Y3rPZ8uEYrQ",
        "duration": "4:04",
        "durationMinutes": 4,
        "channelName": "Ref-n-Write Academic Software",
        "index": 8
      },
      {
        "videoId": "GwytrJUWiJU",
        "title": "#9 How to Write the Abstract Section of a Research Paper?",
        "url": "https://www.youtube.com/watch?v=GwytrJUWiJU",
        "duration": "5:09",
        "durationMinutes": 5,
        "channelName": "Ref-n-Write Academic Software",
        "index": 9
      }
    ]
  }
};
