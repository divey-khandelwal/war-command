import React, { useState, useEffect } from "react";
import {
  Sword,
  Shield,
  Users,
  Zap,
  MapPin,
  Trophy,
  Settings,
  Bell,
  ChevronRight,
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [resources, setResources] = useState({
    gold: 15420,
    troops: 2847,
    energy: 85,
    territory: 12,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setResources((prev) => ({
        ...prev,
        gold: prev.gold + Math.floor(Math.random() * 10),
        energy: Math.min(100, prev.energy + 1),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const missions = [
    {
      id: 1,
      title: "Defend Northern Border",
      reward: "500 Gold",
      difficulty: "Medium",
      status: "active",
    },
    {
      id: 2,
      title: "Recruit Elite Warriors",
      reward: "200 Troops",
      difficulty: "Easy",
      status: "available",
    },
    {
      id: 3,
      title: "Conquer Eastern Fortress",
      reward: "1000 Gold + Territory",
      difficulty: "Hard",
      status: "available",
    },
  ];

  const recentBattles = [
    { opponent: "Shadow Legion", result: "Victory", trophies: "+45", time: "2h ago" },
    { opponent: "Iron Vanguard", result: "Victory", trophies: "+38", time: "5h ago" },
    { opponent: "Storm Raiders", result: "Defeat", trophies: "-22", time: "1d ago" },
  ];

  const difficultyClass = (level) => {
    if (level === "Easy") return "badge badge-easy";
    if (level === "Medium") return "badge badge-medium";
    return "badge badge-hard";
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="header">
        <div>
          <h1 className="header-title">War Command</h1>
          <p className="header-subtitle">Commander&apos;s Dashboard</p>
        </div>
        <div className="header-actions">
          <button className="icon-button">
            <Bell size={18} />
            <span className="notification-dot">3</span>
          </button>
          <button className="icon-button">
            <Settings size={18} />
          </button>
          <div className="avatar">CX</div>
        </div>
      </header>

      {/* Resources */}
      <section className="resource-grid">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Gold</span>
            <Zap size={18} />
          </div>
          <div className="card-value">{resources.gold.toLocaleString()}</div>
          <div className="card-sub">+420 / hour</div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Troops</span>
            <Users size={18} />
          </div>
          <div className="card-value">{resources.troops.toLocaleString()}</div>
          <div className="card-sub">Combat Ready</div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Energy</span>
            <Shield size={18} />
          </div>
          <div className="card-value">{resources.energy}%</div>
          <div className="energy-bar">
            <div
              className="energy-fill"
              style={{ width: `${resources.energy}%` }}
            />
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Territory</span>
            <MapPin size={18} />
          </div>
          <div className="card-value">{resources.territory} Zones</div>
          <div className="card-sub">Rank #247</div>
        </div>
      </section>

      {/* Tabs */}
      <div className="tab-bar">
        {["overview", "missions", "battles", "leaderboard"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={
              "tab " + (activeTab === tab ? "tab-active" : "")
            }
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main grid */}
      <div className="main-grid">
        {/* Active Missions */}
        <section className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <Sword size={20} />
              <span>Active Missions</span>
            </h2>
            <button className="panel-link">
              View All <ChevronRight size={14} />
            </button>
          </div>

          <div className="mission-list">
            {missions.map((mission) => (
              <div key={mission.id} className="mission-card">
                <div className="mission-header">
                  <div>
                    <div className="mission-title">{mission.title}</div>
                    <div className="mission-reward">
                      Reward: {mission.reward}
                    </div>
                  </div>
                  <span className={difficultyClass(mission.difficulty)}>
                    {mission.difficulty}
                  </span>
                </div>

                <div className="mission-footer">
                  {mission.status === "active" ? (
                    <>
                      <div className="progress-track">
                        <div className="progress-fill" />
                      </div>
                      <span className="progress-label">67%</span>
                    </>
                  ) : (
                    <button className="btn-primary">Start Mission</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Battles */}
        <section className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              <Trophy size={20} />
              <span>Recent Battles</span>
            </h2>
          </div>

          <div className="battle-list">
            {recentBattles.map((battle, idx) => (
              <div key={idx} className="battle-card">
                <div className="battle-header">
                  <span>{battle.opponent}</span>
                  <span
                    className={
                      battle.result === "Victory" ? "text-win" : "text-loss"
                    }
                  >
                    {battle.result}
                  </span>
                </div>
                <div className="battle-meta">
                  <span>{battle.time}</span>
                  <span
                    className={
                      battle.result === "Victory" ? "text-win" : "text-loss"
                    }
                  >
                    {battle.trophies} 🏆
                  </span>
                </div>
              </div>
            ))}
          </div>

          <button className="battle-history-btn">Battle History</button>
        </section>
      </div>

      {/* Quick actions */}
      <section className="actions-grid">
        <button className="action-btn">
          <Sword size={22} />
          <span>Attack</span>
        </button>
        <button className="action-btn action-defend">
          <Shield size={22} />
          <span>Defend</span>
        </button>
        <button className="action-btn action-train">
          <Users size={22} />
          <span>Train Troops</span>
        </button>
        <button className="action-btn action-explore">
          <MapPin size={22} />
          <span>Explore Map</span>
        </button>
      </section>
    </div>
  );
}
