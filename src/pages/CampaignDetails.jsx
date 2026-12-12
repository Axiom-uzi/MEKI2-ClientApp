
import { useState } from "react";
import { Link } from "react-router-dom";

function CampaignDetails() {
    const [activeTab, setActiveTab] = useState("overview");

    // Temporary campaign data.
    // Later, this will come from the MEKI backend.
    const campaign = {
        id: "MEKI-001",
        category: "COMMUNITY DEVELOPMENT",
        status: "Active",
        title: "Building a better future, together.",
        subtitle:
            "Help us create opportunities and make a lasting difference in our community.",
        raised: 125000,
        target: 200000,
        supporters: 48,
        image:
            "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=1200",
        organiser: "MEKI Community Initiative",
        story: [
            "Every community has the potential to achieve something extraordinary when people come together.",
            "This initiative brings individuals together to support a shared community development goal. Through collective contributions, we can create opportunities, improve lives and build something meaningful for future generations.",
            "Whether you contribute a little or a lot, your participation matters. Every contribution brings us one step closer to our shared goal.",
        ],
    };

    const progress = Math.min(
        Math.round((campaign.raised / campaign.target) * 100),
        100
    );

    // Sample notices for the prototype.
    const notices = [
        {
            id: 1,
            type: "CAMPAIGN ANNOUNCEMENT",
            title: "Our campaign is underway!",
            message:
                "Thank you to everyone who has contributed so far. We are making progress towards our shared goal.",
            date: "Recently published",
        },
        {
            id: 2,
            type: "COMMUNITY NOTICE",
            title: "Help us spread the word.",
            message:
                "Invite friends, family and members of your community to learn about this initiative and participate.",
            date: "Earlier announcement",
        },
    ];

    // Sample supporters for the prototype.
    const supporters = [
        { id: 1, name: "James M.", amount: 5000 },
        { id: 2, name: "Sarah K.", amount: 2500 },
        { id: 3, name: "David O.", amount: 1000 },
        { id: 4, name: "Anonymous", amount: 500 },
    ];

    const tabs = [
        { id: "overview", label: "Overview" },
        { id: "notices", label: "Notice board" },
        { id: "supporters", label: "Supporters" },
    ];

    return (
        <main className="campaign-page">

            {/* PAGE INTRODUCTION */}
            <div className="campaign-page-top">
                <Link to="/campaigns" className="campaign-back-link">
                    ← All campaigns
                </Link>

                <span className="campaign-page-reference">
                    INITIATIVE / {campaign.id}
                </span>
            </div>

            {/* CAMPAIGN HEADER */}
            <section className="campaign-hero">

                <div className="campaign-hero-content">

                    <div className="campaign-labels">
                        <span className="campaign-category">
                            {campaign.category}
                        </span>

                        <span className="campaign-status">
                            <span className="status-dot"></span>
                            {campaign.status}
                        </span>
                    </div>

                    <h1>{campaign.title}</h1>

                    <p>{campaign.subtitle}</p>

                    <div className="campaign-meta">
                        <span>
                            <strong>{campaign.supporters}</strong>
                            {" "}people participating
                        </span>

                        <span>
                            Organised by {campaign.organiser}
                        </span>
                    </div>

                </div>

                <div className="campaign-hero-image">
                    <img
                        src={campaign.image}
                        alt="People working together in a community"
                    />
                </div>

            </section>

            {/* MAIN CAMPAIGN AREA */}
            <section className="campaign-content">

                <div className="campaign-main">

                    {/* CAMPAIGN NAVIGATION */}
                    <div className="campaign-tabs">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                className={
                                    activeTab === tab.id ? "selected" : ""
                                }
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* OVERVIEW */}
                    {activeTab === "overview" && (
                        <div className="campaign-story">

                            <span className="section-eyebrow">
                                ABOUT THIS INITIATIVE
                            </span>

                            <h2>Small contributions. Lasting impact.</h2>

                            {campaign.story.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}

                            <div className="campaign-quote">
                                "Together, we can achieve more than we ever
                                could alone."
                            </div>

                            <div className="campaign-organiser">
                                <span className="organiser-avatar">M</span>

                                <div>
                                    <span>INITIATIVE ORGANISER</span>
                                    <strong>{campaign.organiser}</strong>
                                </div>
                            </div>

                        </div>
                    )}

                    {/* NOTICE BOARD */}
                    {activeTab === "notices" && (
                        <div className="campaign-updates">

                            <div className="campaign-section-heading">
                                <div>
                                    <span className="section-eyebrow">
                                        COMMUNITY COMMUNICATION
                                    </span>

                                    <h2>Notice board</h2>
                                </div>

                                <span className="notice-count">
                                    {notices.length} notices
                                </span>
                            </div>

                            <p className="campaign-section-intro">
                                Announcements, important information and
                                progress updates from the initiative.
                            </p>

                            {notices.map((notice) => (
                                <article
                                    className="update-item"
                                    key={notice.id}
                                >
                                    <span className="update-dot"></span>

                                    <div className="update-content">
                                        <small>{notice.type}</small>

                                        <h4>{notice.title}</h4>

                                        <p>{notice.message}</p>

                                        <span className="update-date">
                                            {notice.date}
                                        </span>
                                    </div>
                                </article>
                            ))}

                        </div>
                    )}

                    {/* SUPPORTERS */}
                    {activeTab === "supporters" && (
                        <div className="campaign-supporters">

                            <span className="section-eyebrow">
                                THE PEOPLE BEHIND THE PROGRESS
                            </span>

                            <h2>Every contribution counts.</h2>

                            <p className="campaign-section-intro">
                                Meet some of the people participating in
                                this initiative.
                            </p>

                            {supporters.map((person) => (
                                <div
                                    className="supporter-item"
                                    key={person.id}
                                >
                                    <div className="supporter-avatar">
                                        {person.name.charAt(0)}
                                    </div>

                                    <div className="supporter-name">
                                        {person.name}
                                    </div>

                                    <strong>
                                        KSh {person.amount.toLocaleString()}
                                    </strong>
                                </div>
                            ))}

                        </div>
                    )}

                </div>

                {/* CONTRIBUTION PANEL */}
                <aside className="campaign-sidebar">

                    <div className="contribution-card">

                        <span className="section-eyebrow">
                            COLLECTIVE PROGRESS
                        </span>

                        <h2>
                            KSh {campaign.raised.toLocaleString()}
                        </h2>

                        <p className="raised-label">
                            raised of KSh {campaign.target.toLocaleString()}
                        </p>

                        <div
                            className="progress-track"
                            role="progressbar"
                            aria-valuenow={progress}
                            aria-valuemin="0"
                            aria-valuemax="100"
                            aria-label="Campaign funding progress"
                        >
                            <div
                                className="progress-fill"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>

                        <div className="progress-details">
                            <strong>{progress}%</strong>
                            <span>of target reached</span>
                        </div>

                        <hr />

                        <div className="campaign-stats">
                            <div>
                                <strong>{campaign.supporters}</strong>
                                <span>Participants</span>
                            </div>

                            <div>
                                <strong>{campaign.id}</strong>
                                <span>Campaign ID</span>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="contribute-button"
                            onClick={() =>
                                alert(
                                    "The contribution process will be connected when we build MEKI's contribution system."
                                )
                            }
                        >
                            Contribute to initiative ↗
                        </button>

                        <p className="secure-note">
                            Every contribution moves the initiative forward.
                        </p>

                    </div>

                    {/* CAMPAIGN INFORMATION */}
                    <div className="campaign-info-card">

                        <span className="section-eyebrow">
                            INITIATIVE DETAILS
                        </span>

                        <div className="info-row">
                            <span>Reference</span>
                            <strong>{campaign.id}</strong>
                        </div>

                        <div className="info-row">
                            <span>Category</span>
                            <strong>Community</strong>
                        </div>

                        <div className="info-row">
                            <span>Organiser</span>
                            <strong>{campaign.organiser}</strong>
                        </div>

                        <div className="info-row">
                            <span>Status</span>
                            <strong className="active-status">
                                {campaign.status}
                            </strong>
                        </div>

                    </div>

                </aside>

            </section>

        </main>
    );
}

export default CampaignDetails;
