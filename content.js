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
        kicker: "What is Yupidoc",
        description:
            "Yupidoc is a content management system that makes Information easy to write, access, and understand.",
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
        kicker: "Born from a true story whereby",
        title: "Many organizations have ==data==, but lack ==accessible information==.",
        point1: "Their knowledge is **scattered across different places**, making it difficult to find the right information when it is needed.",
        point2: "We have seen how badly this was affecting employees' productivity, putting project deadlines at risk.",
        // 3rd → press: the title and points 1–2 are replaced by this line
        emphasis: "Especially for employees!",
        // then, one per → press:
        point3: "Oh, poor employees!",
        point4: "You know, employees are sometimes given an **entire library** just to find **a single document**.",
        conclusion: "And that is where ==Yupidoc== comes in.",
    },
    why: {
        menuTitle: "Why Yupidoc exists",
        kicker: "Why Yupidoc exists",
        title: "We wanted to solve this problem by helping organizations…",
        cards: [
            {
                title: "Centralize their knowledge",
                text: "",
            },
            {
                title: "In very good-looking formats",
                text: "That fit well for both internal use and external clients.",
            },
            {
                title: "And make it easily accessible",
                text: "With the help of an AI assistant that finds the right information across the organization.",
            },
            {
                title: "To reduce employee dependency",
                text: "So employees can find the answers they need without always relying on others.",
            },
        ],
    },
    question: {
        menuTitle: "And that's not all",
        title: "And that's ==not all==!",
        // one per → press
        mindful:
            "Because we are mindful of how AI is changing the way people ==work==!",
        industries:
            "In almost every industry, tasks are being automated. Whether you are in ==finance==, ==software engineering==, ==sales== or elsewhere, this is affecting everybody.",
        context:
            "But for these AI automations to achieve a perfect result, the AI needs perfect ==instructions== and ==context==.",
        // last → press: both lines appear together
        questionLabel: "The biggest question for Yupidoc is:",
        question: "How do we help organizations ==adapt==?",
        // labels inside the AI automation illustration
        illustration: {
            inputs: ["Documents", "Emails", "Data"],
            core: "AI",
            outputs: ["Report sent", "Ticket solved", "Code reviewed"],
            status: "Automation running",
        },
        // illustration labels: experts scene and Yupidoc's question scene
        questionChips: ["Teams", "AI agents", "Knowledge"],
        contextScene: ["Instructions", "Context", "Perfect result", "Expert"],
    },
    yupiBrains: {
        menuTitle: "Introducing Yupi Brain",
        title: "==Yupi Brain==",
        headline: "The intelligence behind automated tasks.",
        subtitle: "Where experts can collaborate on ==context== and ==instructions==.",
        cards: [
            {
                title: "It brings knowledge closer to work",
                text: "Provides AI agents, platforms and robots with the right information and instructions.",
            },
            {
                title: "Connects to any platform",
                text: "Lets different AI-powered tools access the knowledge they need from Yupidoc.",
            },
            {
                title: "It learns from experience",
                text: "Brings back what's discovered during work into Yupidoc, so its knowledge keeps growing.",
            },
        ],
    },
    closing: {
        menuTitle: "Thank you",
        title: "Thank ==you==!",
        callToAction: "Let’s find out how Yupi Brain works",
    },
};
