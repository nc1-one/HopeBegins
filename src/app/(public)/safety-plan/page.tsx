import { hreflang } from '@/lib/hreflang';
import { PageJsonLd } from '@/components/layout/PageJsonLd';
import { pageMetadata } from '@/lib/pageMetadata';
import { SafetyPlanPage } from './SafetyPlanPage';

const PATH = '/safety-plan';
const TITLE = 'Your safety plan: six steps for hard moments';
const DESCRIPTION =
  'A free safety plan for hard moments: your warning signs, what helps, people to call and the crisis line where you are. It stays on your phone.';

export const metadata = pageMetadata(PATH, TITLE, DESCRIPTION, {
  keywords: [
    'safety plan',
    'suicide safety plan',
    'crisis plan',
    'Stanley-Brown safety plan',
    'what to do when you feel suicidal',
  ],
  languages: hreflang(PATH),
});

export default function Page() {
  return (
    <>
      <PageJsonLd
        path={PATH}
        name={TITLE}
        description={DESCRIPTION}
        lang="en"
        crumb="Safety plan"
      />
      <SafetyPlanPage />
    </>
  );
}
