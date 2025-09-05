import Sidebar from '../components/Sidebar'

export default function SettingsPage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-48 flex-1 p-6">
        <h1 className="text-2xl font-bold">설정 페이지</h1>
        <p>이곳은 설정 페이지 내용입니다.</p>
    </main>
  </div>
  );
}
