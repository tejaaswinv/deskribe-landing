const features = [
  {
    title: "Smart summaries",
    desc: "Turn long conversations into clear decisions, action items, blockers, and follow-ups in seconds.",
  },
  {
    title: "Attendance intelligence",
    desc: "Flag who actually needs to attend and reduce low-relevance invitations before time gets wasted.",
  },
  {
    title: "Live shared notes",
    desc: "Combine live attendee notes, recordings, and highlights into one structured meeting memory.",
  },
  {
    title: "Agenda-first planning",
    desc: "Upload files, define the agenda, and make sure every attendee enters with full context.",
  },
  {
    title: "Timestamp recall",
    desc: "Revisit exact moments where tone changed, decisions happened, or multiple people started talking at once.",
  },
  {
    title: "Multilingual capture",
    desc: "Handle mixed-language meetings and still generate one unified, searchable recap for everyone.",
  },
];

const steps = [
  {
    label: "Before",
    title: "Set the meeting up properly",
    desc: "Create the agenda, attach required documents, clarify outcomes, and notify only the most relevant people.",
  },
  {
    label: "During",
    title: "Capture what actually matters",
    desc: "Record the session, detect important moments, collect live notes, and surface what the team should not miss.",
  },
  {
    label: "After",
    title: "Turn talk into execution",
    desc: "Leave with summaries, decisions, owners, timestamps, and searchable context instead of vague memory.",
  },
];

const proof = [
  { value: "52%", label: "less recap friction" },
  { value: "3x", label: "faster post-meeting alignment" },
  { value: "1 hub", label: "for agenda, notes, and recall" },
  { value: "24/7", label: "searchable meeting memory" },
];

const useCases = [
  "Leadership syncs",
  "Project standups",
  "Client reviews",
  "Research discussions",
  "Cross-functional planning",
  "Physical team meetings",
];

const timeline = [
  { time: "00:06", text: "Budget concern raised by finance." },
  { time: "12:42", text: "Balloon vendor and shoot logistics discussed." },
  { time: "18:09", text: "Decision made to move launch shoot to Friday." },
  { time: "24:31", text: "Three attendees marked optional for next sync." },
];

export default function Home() {
  return (
    <main className="page">
      <div className="ambient ambientOne" />
      <div className="ambient ambientTwo" />
      <div className="ambient ambientThree" />

      <div className="container">
        <nav className="nav">
          <div className="brandWrap">
            <div className="brandDot" />
            <div className="brand">DESKRIBE</div>
          </div>
          <div className="navLinks">
            <a href="#features">Features</a>
            <a href="#product">Product</a>
            <a href="#workflow">Workflow</a>
            <a href="#contact">Contact</a>
          </div>
          <button className="primaryButton">Request Demo</button>
        </nav>

        <section className="hero">
          <div className="heroBadge">AI meeting intelligence for real teams</div>
          <h1>
            Meetings should create <span>clarity</span>, not confusion.
          </h1>
          <p className="heroText">
            Deskribe helps teams plan better meetings, capture the discussion,
            and walk away with decisions, owners, searchable notes, and exact
            moments worth revisiting.
          </p>

          <div className="heroButtons">
            <button className="primaryButton">Get Started</button>
            <button className="secondaryButton">See Product Flow</button>
          </div>

          <div className="proofStrip">
            {proof.map((item) => (
              <div className="proofItem" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="heroProduct" id="product">
          <div className="heroPanel heroPanelLarge floatingCard">
            <div className="panelTop">
              <p className="smallLabel">Live meeting cockpit</p>
              <div className="statusPill">Recording live</div>
            </div>

            <div className="mockWindow">
              <div className="mockSidebar">
                <div className="sidebarTitle">Launch Review</div>
                <div className="sidebarItem active">Overview</div>
                <div className="sidebarItem">Agenda</div>
                <div className="sidebarItem">Live Notes</div>
                <div className="sidebarItem">Timeline</div>
                <div className="sidebarItem">Action Items</div>
              </div>

              <div className="mockMain">
                <div className="mockMainHeader">
                  <div>
                    <p className="mockKicker">Today · 11:00 AM</p>
                    <h3>Meeting intelligence dashboard</h3>
                  </div>
                  <div className="avatarStack">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>

                <div className="mockMetricRow">
                  <div className="metricCard">
                    <span>Attendees</span>
                    <strong>12</strong>
                  </div>
                  <div className="metricCard">
                    <span>Action items</span>
                    <strong>8</strong>
                  </div>
                  <div className="metricCard">
                    <span>Decisions made</span>
                    <strong>5</strong>
                  </div>
                </div>

                <div className="summaryCard">
                  <p className="smallLabel">Auto summary</p>
                  <p>
                    The team aligned on shifting the launch shoot to Friday,
                    sourcing balloons through Party City, and removing three
                    low-relevance attendees from the next review.
                  </p>
                </div>

                <div className="timelineList">
                  {timeline.map((item) => (
                    <div className="timelineItem" key={item.time}>
                      <span>{item.time}</span>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="heroSideStack">
            <div className="miniPanel floatingCard delayOne">
              <p className="smallLabel">Invite relevance</p>
              <h4>Optional attendees detected</h4>
              <p>
                4 invitees flagged as low relevance based on agenda-topic fit.
              </p>
            </div>

            <div className="miniPanel floatingCard delayTwo">
              <p className="smallLabel">Collective notes</p>
              <h4>Everyone stays in the loop</h4>
              <p>
                12 attendee notes merged into one readable recap with no manual
                cleanup.
              </p>
            </div>

            <div className="miniPanel floatingCard delayThree">
              <p className="smallLabel">Language capture</p>
              <h4>One recap across languages</h4>
              <p>
                English and Tamil discussion unified into one clean summary.
              </p>
            </div>
          </div>
        </section>

        <section className="section sectionSplit">
          <div className="sectionCopy">
            <p className="eyebrow">Why it hits harder</p>
            <h2>Not just note-taking. Real meeting control.</h2>
            <p className="sectionText">
              Most tools only help after the meeting ends. Deskribe improves the
              meeting before it begins, assists while it is happening, and gives
              teams an actionable memory after it ends.
            </p>
          </div>

          <div className="problemGrid">
            <div className="problemCard darkCard">
              <p className="smallLabel">Without Deskribe</p>
              <ul>
                <li>People join without context</li>
                <li>Too many irrelevant invitees</li>
                <li>Decisions get forgotten</li>
                <li>No one remembers who said what</li>
              </ul>
            </div>

            <div className="problemCard lightAccentCard">
              <p className="smallLabel">With Deskribe</p>
              <ul>
                <li>Agenda and files shared upfront</li>
                <li>Relevance-based attendance signals</li>
                <li>Auto summaries and clear ownership</li>
                <li>Searchable timestamps and recall</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="features">
          <div className="sectionHead">
            <h2>Everything needed before, during, and after the meeting.</h2>
            <p>
              A strong product experience for planning, capturing, reviewing,
              and acting on every discussion.
            </p>
          </div>

          <div className="featureGrid">
            {features.map((feature) => (
              <div className="featureCard interactiveCard" key={feature.title}>
                <div className="featureOrb" />
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="sectionHead">
            <h2>Built for the meetings people actually sit through.</h2>
            <p>
              Whether it is a classroom project review, a research discussion,
              or a team sync in a physical room, the product stays useful.
            </p>
          </div>

          <div className="useCaseRow">
            {useCases.map((item) => (
              <div className="useCaseChip" key={item}>
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="workflow">
          <div className="sectionHead">
            <h2>A flow your team understands instantly.</h2>
            <p>
              Deskribe fits naturally into the meeting lifecycle instead of
              becoming one more tool people forget to use.
            </p>
          </div>

          <div className="stepGrid">
            {steps.map((step) => (
              <div className="stepCard interactiveCard" key={step.label}>
                <p className="stepLabel">{step.label}</p>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section pricingBand">
          <div className="pricingCard">
            <div>
              <p className="smallLabel">What the product feels like</p>
              <h2>One workspace for planning, capture, recall, and follow-through.</h2>
            </div>
            <div className="pricingCopy">
              <p>
                The landing page now sells a stronger story: meeting chaos in,
                team clarity out. It feels more like a proper product launch,
                not just a concept page.
              </p>
              <button className="primaryButton">View Demo Prototype</button>
            </div>
          </div>
        </section>

        <section className="ctaSection" id="contact">
          <div className="ctaCard ctaGlow">
            <p className="eyebrow">Ready to make this look launch-worthy?</p>
            <h2>Turn every meeting into something clear, searchable, and useful.</h2>
            <p>
              Deskribe brings together agenda planning, live capture, shared
              note intelligence, smart summaries, attendance relevance, and
              timestamped recall in one bold product experience.
            </p>
            <div className="heroButtons">
              <button className="primaryButton">Join Waitlist</button>
              <button className="secondaryButton">Book a Demo</button>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div>© 2026 Deskribe</div>
          <div className="footerLinks">
            <a href="#features">Features</a>
            <a href="#product">Product</a>
            <a href="#workflow">Workflow</a>
          </div>
        </footer>
      </div>
    </main>
  );
}
