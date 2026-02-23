import ChatLayout from '@/Layouts/ChatLayout';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

function Home() {
    return (
        <>
            Message
        </>
    );
}

Home.layout = (page: React.ReactNode) => {
    return (
        <AuthenticatedLayout>
            <ChatLayout children={page}/>
        </AuthenticatedLayout>
    )
}

export default Home;
