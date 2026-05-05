// ============================================================
// RUBYWELL M1 CONTENT CONFIG
// ============================================================
// This file controls all content in Module 1.
// To update copy, videos, or quiz questions: edit this file only.
// No other files need to be touched.
// After editing, save and push to GitHub — Vercel redeploys automatically.
// ============================================================

const MODULE_CONFIG = {

  id: "M1",
  title: "Welcome to RubyWell",
  subtitle: "Module 1 of 5",
  estimatedTime: "6 min",

  // ── Welcome screen ───────────────────────────────────────
  welcome: {
    tag: "Track 1 — Your Role as a Caregiver",
    title: "Welcome to RubyWell",
    description: "Learn what RubyWell is, who your care navigator is, and how this program works for you.",
    timeEstimate: "About 6 minutes",
    ctaText: "Get Started →"
  },

  // ── Content screens ──────────────────────────────────────
  screens: [
    {
      id: "s1",
      title: "Welcome to RubyWell",
      videoUrl: null,
      videoGated: false,
      body: `
        <div class="module-intro-badge">Track 1 — Your Role as a Caregiver</div>
        <p>Learn what RubyWell is, who your care navigator is, and how this program works for you.</p>
        <p><strong>About 6 minutes</strong></p>
        <div class="outcomes-list">
          <div class="outcome-item">✦ Understand what RubyWell is and why the program exists</div>
          <div class="outcome-item">✦ Know the difference between RubyWell and your JAA home health team</div>
          <div class="outcome-item">✦ Know what your care navigator does and how to reach them</div>
          <div class="outcome-item">✦ Understand how the program works: surveys, huddles, and check-ins</div>
        </div>
      `
    },
    {
      id: "s2",
      title: "Why RubyWell Exists",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // ← replace with Julie's video
      videoTitle: "A Message from Julie — RubyWell Founder & CEO",
      videoGated: true,
      body: `
        <div class="key-idea">
          <div class="key-idea-label">Key Idea</div>
          <p>"Your care navigator is your first call for almost anything. They are not a dead end — they are your personal guide through this program and your direct connection to the care team."</p>
        </div>
      `
    },
    {
      id: "s3",
      title: "Who Does What",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // ← replace with Who Does What video
      videoTitle: "Your Care Team, Explained",
      videoGated: true,
      body: `
        <p>You have a whole team in your corner. Here's who each of them are and what you can expect from them.</p>
        <div class="team-grid">
          <div class="team-card">
            <div class="team-role">JAA Home Health Team</div>
            <div class="team-desc">Your loved one's clinical care team. Nurses, therapists, and skilled care professionals who come to your home. They monitor health conditions, provide hands-on care, and keep you informed about your loved one's treatment. If you have clinical questions about your loved one's health, the JAA team is your first call.</div>
          </div>
          <div class="team-card">
            <div class="team-role">Your Care Navigator</div>
            <div class="team-desc">A real person, assigned specifically to you. They know your name and your situation. Reachable by text, call, email, or video — and proactively reaching out to you, not just waiting for you to call. They're your go-to for questions, support, and connection. They also bridge communication between you and the clinical team.</div>
          </div>
          <div class="team-card">
            <div class="team-role">The RubyWell Team</div>
            <div class="team-desc">The people working behind the scenes to make sure this program runs for you. They handle your onboarding, answer questions about how the program works, and make sure nothing falls through the cracks. JAA is caring for your loved one. RubyWell is here to care for you.</div>
          </div>
        </div>
        <div class="key-idea">
          <div class="key-idea-label">Key Idea</div>
          <p>"Your care navigator is your first call for almost anything. They are not a dead end — they are your personal guide through this program and your direct connection to the care team."</p>
        </div>
      `
    },
    {
      id: "s4",
      title: "Your Care Team at a Glance",
      videoUrl: null,
      videoGated: false,
      body: `
        <p>Here's a quick recap of who does what.</p>
        <div class="recap-grid">
          <div class="recap-card">
            <div class="recap-title">JAA Home Health</div>
            <div class="recap-sub">Your loved one's clinical care partner</div>
            <ul class="recap-list">
              <li>Sends nurses and home health aides to your home</li>
              <li>Provides hands-on clinical care — vitals, wound care, medications, therapy</li>
              <li>Manages the medical side of your loved one's care</li>
              <li>Coordinates with RubyWell to keep everyone aligned</li>
            </ul>
          </div>
          <div class="recap-card">
            <div class="recap-title">Your Care Navigator</div>
            <div class="recap-sub">Your dedicated go-to person</div>
            <ul class="recap-list">
              <li>Assigned specifically to you — knows your name and your situation</li>
              <li>Available by text, call, email, or video</li>
              <li>Helps you navigate questions, concerns, and next steps</li>
              <li>Bridges communication between you and the clinical team</li>
            </ul>
          </div>
          <div class="recap-card">
            <div class="recap-title">RubyWell</div>
            <div class="recap-sub">Your program and support team</div>
            <ul class="recap-list">
              <li>Runs this training program and manages your experience</li>
              <li>Assigns you a personal care navigator</li>
              <li>Checks in monthly to see how things are going</li>
              <li>Provides technical support as needed</li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: "s5",
      title: "What to Expect From the Program",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // ← replace with What to Expect video
      videoTitle: "How the Program Works",
      videoGated: true,
      body: `
        <p>Now that you know who's in your corner — here's what being part of this program actually looks like.</p>
        <div class="expect-list">
          <div class="expect-item">
            <div class="expect-num">1</div>
            <div class="expect-text"><strong>Weekly surveys.</strong> You'll receive a short daily survey — complete it at least 3 times a week. A few minutes covering how you're feeling, how your loved one is doing, and anything your care navigator should know. Your honest responses help them support you better.</div>
          </div>
          <div class="expect-item">
            <div class="expect-num">2</div>
            <div class="expect-text"><strong>Community huddles.</strong> Once a week, your care navigator hosts a group session with other caregivers. It's a space to connect, share what you're going through, and feel less alone. Join at least one per week.</div>
          </div>
          <div class="expect-item">
            <div class="expect-num">3</div>
            <div class="expect-text"><strong>Training modules.</strong> Short, practical, and built specifically for family caregivers. You're in one right now. Each one is designed to help you feel calmer and more confident — not to turn you into a clinician.</div>
          </div>
          <div class="expect-item">
            <div class="expect-num">4</div>
            <div class="expect-text"><strong>Your stipend.</strong> Stipend payments are tied to your active participation — completing trainings, surveys, and check-ins. We'll always make sure you know what's expected so there are no surprises.</div>
          </div>
        </div>
      `
    }
  ],

  // ── Quiz ─────────────────────────────────────────────────
  quiz: {
    passingScore: 0.75, // 75% = 6 out of 7 correct
    passingMessage: "You passed! You're officially on your way through Caregiver 101.",
    failMessage: "You didn't quite reach 75% this time — no worries. Review the module and try again. You've got this.",

    questions: [
      {
        q: "What is RubyWell's primary focus in this program?",
        opts: [
          "Managing your loved one's medical care and appointments",
          "Supporting you, the family caregiver, with resources, connection, and guidance",
          "Replacing the home health agency for clinical visits",
          "Providing billing and insurance support for home health services"
        ],
        correct: 1,
        explanation: "RubyWell's focus is on supporting you, the caregiver. JAA handles your loved one's clinical care. RubyWell handles your support, resources, and connection."
      },
      {
        q: "The person who comes to your loved one's home to check their vitals, help with medications, and provide hands-on care is sent by:",
        opts: [
          "RubyWell",
          "Your care navigator",
          "JAA — your loved one's home health agency",
          "The RubyWell program team"
        ],
        correct: 2,
        explanation: "The nurse or aide who comes to your home for clinical care is from JAA — the home health agency. RubyWell provides your care navigator and program support, but does not send clinical staff."
      },
      {
        q: "You have a question about your loved one's care plan and aren't sure who to call. What should you do?",
        opts: [
          "Look up JAA's main number and call them directly",
          "Call 911 to be safe",
          "Reach out to your care navigator — they will help you figure out the right next step",
          "Wait until your next monthly check-in to ask"
        ],
        correct: 2,
        explanation: "Your care navigator is the right first call when you're unsure. They can answer your question directly or connect you to JAA or another resource. You never have to figure it out alone."
      },
      {
        q: "What are the weekly surveys in the RubyWell program for?",
        opts: [
          "Grading your performance as a caregiver",
          "Collecting data for medical research only",
          "Helping your care navigator stay connected to how you're doing so they can support you better",
          "Tracking your loved one's clinical outcomes for JAA"
        ],
        correct: 2,
        explanation: "Surveys are how your care navigator checks in on you — the caregiver. Your honest responses help them support you more effectively. They are not about grading you or clinical research."
      },
      {
        q: "What is a huddle?",
        opts: [
          "A one-on-one clinical assessment with a nurse",
          "A weekly group session hosted by your care navigator — a space to connect with other caregivers",
          "A required phone call with the JAA clinical team",
          "A monthly review of your loved one's care plan"
        ],
        correct: 1,
        explanation: "Huddles are weekly group sessions hosted by your care navigator. They are not clinical — they're about community, peer support, and connection with other caregivers going through similar experiences."
      },
      {
        q: "How can you reach your care navigator?",
        opts: [
          "Text only — they don't take phone calls",
          "Only through the RubyWell app",
          "Text, call, email, or video call",
          "Through JAA's main phone line"
        ],
        correct: 2,
        explanation: "Your care navigator is reachable by text, call, email, or video call. They are your personal point of contact, not a call center. Text is usually fastest for everyday questions."
      },
      {
        q: "Your participation stipend from RubyWell is based on which of the following?",
        opts: [
          "Whether your loved one's health improves during the program",
          "How often you call your care navigator",
          "Your active engagement — completing training, surveys, and check-ins",
          "Your loved one's hospital readmission rate"
        ],
        correct: 2,
        explanation: "Stipend payments are based on your participation — completing training modules, filling out surveys, and joining check-ins. They are never tied to clinical outcomes for your loved one."
      }
    ]
  },

  // ── Google Sheets backend ────────────────────────────────
  // Paste your deployed Apps Script URL here after setup.
  sheetsWebAppUrl: "https://script.google.com/macros/s/AKfycby8pWmsrx8-uDayhUJiFudNOvcfHu2Gv_CP6NHmtKfS2B2OmSowCTAl05WDfCRMDfTlzw/exec",

};
