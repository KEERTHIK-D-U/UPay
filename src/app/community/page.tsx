import AppLayout from '@/components/layout/app-layout';
import AwarenessChatbot from '@/components/community/awareness-chatbot';

export default function CommunityPage() {
  return (
    <AppLayout>
      <div className="container py-6">
        <AwarenessChatbot />
      </div>
    </AppLayout>
  );
}
