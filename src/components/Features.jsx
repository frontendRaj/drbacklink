import { CheckCircle2, Palette, FileBarChart, Users, LayoutDashboard, Link2 } from 'lucide-react';
import './Features.css';

const features = [
  {
    title: 'Approval workflow',
    icon: CheckCircle2,
    desc: 'Simplify link approvals. Share placements, gather feedback in one place, and empower clients with secure access for quick review and sign-off.',
    link: 'Automate workflows',
    color: 'blue',
  },
  {
    title: 'White label',
    icon: Palette,
    desc: 'Unlock new revenue streams and impress clients by offering a fully branded link building solution. Customize reports with your branding.',
    link: 'White label now',
    color: 'purple',
  },
  {
    title: 'Branded reports',
    icon: FileBarChart,
    desc: "Showcase your agency's value by sending insightful, branded backlink reports to clients. Easily schedule, export, or email automated reports.",
    color: 'amber',
  },
  {
    title: 'Team collaboration',
    icon: Users,
    desc: 'Bring teams and clients together. Assign custom roles, share link campaigns, and keep everyone aligned with internal notes and content sharing.',
    link: 'Learn more',
    color: 'teal',
  },
  {
    title: 'Workspaces',
    icon: LayoutDashboard,
    desc: "Keep client dashboards separate and organized through dedicated workspaces. From link targets to schedules and team members, everything is sorted.",
    link: 'Learn more',
    color: 'indigo',
  },
  {
    title: 'EasyConnect',
    icon: Link2,
    desc: 'Let your clients securely connect their sites and goals with a simple link. No more back-and-forth emails.',
    color: 'cyan',
  },
];

export default function Features() {
  return (
    <section className="features-cs">
      <div className="container">
        <h2 className="features-cs-title">Built to scale your agency</h2>
        <p className="features-cs-subtitle">
          Manage more clients with ease. From seamless onboarding to organized workspaces and quick approvals, everything is designed to help you scale smoothly.
        </p>
        <div className="features-grid">
          {features.map((f) => {
            const Icon = f.icon;
            return (
            <div key={f.title} className={`feature-card feature-card--${f.color}`}>
              <div className="feature-icon-wrap"><Icon size={24} /></div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
              {f.link && (
                <a href="#" className="feature-link">{f.link} →</a>
              )}
            </div>
          );
          })}
        </div>
      </div>
    </section>
  );
}
