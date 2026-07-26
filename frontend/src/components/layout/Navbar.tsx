import {
  Bell,
  Moon,
  Settings,
  Bot,
  UserCircle2,
} from "lucide-react";
import {useEffect,useState} from "react";

function Navbar() {
  const [time, setTime] = useState("");

useEffect(() => {
  const interval = setInterval(() => {
    setTime(
      new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    );
  }, 1000);

  return () => clearInterval(interval);
}, []);
  return (
    <header className="navbar">

      <div className="navbar-left">

        <div className="navbar-logo">

          <Bot size={28} />

        </div>
        <div className="navbar-title">
          <h1>ULTRON AI</h1>

  <span>Next Generation AI Assistant</span>

  <div className="ai-status">
    🟢 AI Online
  </div>

</div>
</div>

      <div className="navbar-right">
        <div className="clock">

  {time}

</div>

        <div className="nav-icon">
          <Bell size={20} />
        </div>

        <div className="nav-icon">
          <Moon size={20} />
        </div>

        <div className="nav-icon">
          <Settings size={20} />
        </div>

        <div className="profile">

          <UserCircle2 size={34} />

          <div>

            <strong>Aryan</strong>

            <small>Developer</small>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;