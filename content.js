/* =====================================================================
   PRESENTATION TEXT — edit the words of every slide here.

   This is plain JSON (the part between the outer { } braces).
   It is wrapped in "window.CONTENT = ...;" so it also works offline when
   index.html is opened by double-click (browsers block reading a .json
   file from disk).

   Formatting you can use inside any text:
     **words**   -> bold
     ==words==   -> indigo highlight
     \n          -> line break
   "menuTitle" is the small slide name shown at the bottom-left.
   ===================================================================== */
window.CONTENT = {
    // Shown first on slide 1, hidden on the first → press
    founder: {
        kicker: "Hello, I'm",
        name: "Promesse Kayenga",
        role: "Founder of ==Yupidoc==",
    },
    cover: {
        menuTitle: "Where it all began",
        kicker: "Where it all began",
        description:
            "Yupidoc makes documentation easy to write, access, and understand.",
        // Cover carousel: add, remove or reorder screenshots here
        carousel: [
            {
                label: "Documentation",
                image: "assets/img/all-formatted-docs-support/general-doc.png",
            },
            {
                label: "Courses",
                image: "assets/img/all-formatted-docs-support/courses.png",
            },
            {
                label: "REST API",
                image: "assets/img/all-formatted-docs-support/rest-api.png",
            },
        ],
    },
    story: {
        menuTitle: "Born from a true story",
        kicker: "Born from a true story",
        title: "Many organizations have ==data==, but lack ==accessible information==.",
        point1: "Their knowledge is **scattered across different places**, making it difficult to find the right information when it is needed.",
        point2: "We have seen how badly this affects **tech companies, especially startups** — when onboarding new employees or sharing internal knowledge.",
        conclusion: "That is where ==Yupidoc== comes in.",
    },
    why: {
        menuTitle: "Why Yupidoc exists",
        kicker: "Why Yupidoc exists",
        title: "We wanted to solve this problem by helping organizations…",
        cards: [
            {
                title: "Centralize their knowledge",
                text: "Bring company information together in one place.",
            },
            {
                title: "Make knowledge accessible",
                text: "An AI assistant that finds the right information across the organization.",
            },
            {
                title: "Reduce employee dependency",
                text: "Every employee finds the answers they need without always relying on others.",
            },
            {
                title: "Support different formats",
                text: "Documentation that can fit for internal usage and external clients.",
            },
        ],
        // 5th → press: the cards are replaced by the "everything is live" cycle
        live: {
            kicker: "Live today",
            title: "All these services are ==currently working==.",
            status: "Live",
            services: [
                "Centralized knowledge",
                "AI assistant",
                "Self-service answers",
                "Multiple formats",
            ],
        },
    },
    question: {
        menuTitle: "A major shift",
        kicker: "A major shift",
        intro: "But While we have been working to solve this problem, we have also been observing another major shift in technology: **“Artificial Intelligence”**.",
        statement: "AI is changing the way people are ==working==!",
        question: "How do we help organizations ==adapt==?",
        // labels inside the AI automation illustration
        illustration: {
            inputs: ["Documents", "Emails", "Data"],
            core: "AI",
            outputs: ["Report sent", "Ticket solved", "Code reviewed"],
            status: "Automation running",
        },
    },
    aiEra: {
        menuTitle: "Adapting to the AI era",
        kicker: "Looking ahead",
        title: "Yupidoc adaptation to the ==AI era==",
        stages: [
            {
                label: "Today",
                title: "AI is everywhere",
                text: "AI tools are becoming part of almost every industry.",
            },
            {
                label: "Tomorrow",
                title: "Tasks get automated",
                text: "Looking at where AI is heading, many tasks will increasingly be automated.",
            },
            {
                label: "Always",
                title: "Automation still needs people",
                text: "To collaborate on how these tasks are performed.",
            },
        ],
        peopleProvide: ["Decisions", "Instructions", "The right information"],
        claim: "We believe ==Yupidoc== can become that place for collaboration.",
    },
    yupiBrains: {
        menuTitle: "Introducing YupiBrains",
        kicker: "Introducing",
        title: "==YupiBrains==",
        headline: "The intelligence behind automated tasks.",
        subtitle:
            "A bridge between company knowledge and the places where work happens.",
        cards: [
            {
                title: "Brings knowledge closer to work",
                text: "Provides AI agents, platforms and robots with the right information and instructions.",
            },
            {
                title: "Connects to any platform",
                text: "Lets different AI-powered tools access the knowledge they need from Yupidoc.",
            },
            {
                title: "Learns from experience",
                text: "Brings what's discovered during work back into Yupidoc, so its knowledge keeps growing.",
            },
        ],
    },
    closing: {
        menuTitle: "Thank you",
        title: "Thank ==you==!",
        callToAction: "Let’s find out how YupiBrain works",
    },
};
