export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Code Review Assistant</h1>
        <p className="text-xl text-gray-400 mb-8">
          AI-powered code review using Claude
        </p>
        <a
          href="/auth/login"
          className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition"
        >
          Sign in with GitHub
        </a>
      </div>
    </main>
  );
}
