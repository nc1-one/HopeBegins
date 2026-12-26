import { DevotionsList, devotionsMetadata } from './DevotionViews';

export const metadata = devotionsMetadata('en');

export default function DevotionsPage() {
  return <DevotionsList lang="en" />;
}
