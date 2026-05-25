import { useParams, Navigate } from 'react-router';
import { CATEGORIES } from '@/data/dashboardData';
import HeroSection from '@/components/HeroSection';
import HealthPage from './HealthPage';
import FinancePage from './FinancePage';
import GrowthPage from './GrowthPage';
import TimePage from './TimePage';
import RelationshipsPage from './RelationshipsPage';
import LearningPage from './LearningPage';
import EnvironmentPage from './EnvironmentPage';

const ICON_EMOJI: Record<string, string> = {
  heart: '\u2764',
  'dollar-sign': '$',
  target: '\u2605',
  clock: '\u231A',
  users: '\u265F',
  'book-open': '\u270D',
  home: '\u2302',
};

const VALID_CATEGORIES = ['health', 'finance', 'growth', 'time', 'relationships', 'learning', 'environment'];

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const config = CATEGORIES.find(c => c.id === category);

  // Redirect to 404 for invalid categories
  if (!config || !VALID_CATEGORIES.includes(category || '')) {
    return <Navigate to="/not-found" replace />;
  }

  const renderPage = () => {
    switch (category) {
      case 'health': return <HealthPage />;
      case 'finance': return <FinancePage />;
      case 'growth': return <GrowthPage />;
      case 'time': return <TimePage />;
      case 'relationships': return <RelationshipsPage />;
      case 'learning': return <LearningPage />;
      case 'environment': return <EnvironmentPage />;
      default: return <Navigate to="/not-found" replace />;
    }
  };

  return (
    <div>
      <HeroSection
        label={config.label.toUpperCase()}
        title={config.label}
        subtitle={config.subtitle}
        icon={<span style={{ color: config.accentColor }}>{ICON_EMOJI[config.icon] || ''}</span>}
      />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {renderPage()}
      </div>
    </div>
  );
}
