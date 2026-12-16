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
        // one per → press
        point2: "We have seen how badly this was affecting employees' productivity, putting project deadlines at risk.",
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
                text: "That fit well for both team members and external clients.",
            },
            {
                title: "And make it easily accessible",
                text: "With the help of an AI assistant that finds the right information across the organization.",
            },
            {
                title: "To reduce dependency",
                text: "So every team member can find the answers they need without always relying on others.",
            },
        ],
    },
    question: {
        menuTitle: "Knowledge is changing",
        title: "But the way organizations use their knowledge is ==changing==.",
        // shown in the middle, one per → press (after the title)
        previously:
            "Previously, organizational knowledge helped ==employees== understand and perform their work.",
        now: "Now, ==AI== is becoming part of how that work ==gets done==.",
        context:
            "And through our research, we've come to understand that, the ==effectiveness== of AI depends on the ==knowledge== and ==context== it has access to.",
        // last → press: both lines appear together
        questionLabel: "The biggest question for Yupidoc is:",
        question:
            "How do we help organizations make their knowledge accessible to both ==people== and ==AI==?",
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
        headline:
            "The ==bridge== between the company's knowledge and the systems where ==AI-powered work== happens.",
        cards: [
            {
                title: "It lets any AI agent connect",
                text: "So different AI-powered tools can access the knowledge they need from Yupidoc.",
            },
            {
                title: "It learns from experience",
                text: "It improves its own knowledge through what is discovered during work.",
            },
        ],
    },
    closing: {
        menuTitle: "What's next",
        callToAction: "Let’s find out how Yupidoc works",
    },
    // Last slide: promo with QR code (put your QR image at assets/img/yupi-qrcode.png)
    promo: {
        menuTitle: "yupidoc.com",
        narrative:
            "Where a ==single source of knowledge== serves team members, clients, and AI agents.",
        targets: ["Team members", "Clients", "AI agents"],
        targetsSub: ["Find answers fast", "Clear docs", "Right context"],
        scan: "Scan to visit",
        url: "yupidoc.com",
    },
};
