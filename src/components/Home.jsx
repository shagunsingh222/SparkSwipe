import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="h-screen bg-[url('/background.jpg')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white/70 to-white/30 flex flex-col items-center justify-center text-black text-center px-4">

        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
          Welcome to <span className="text-secondary">SparkSwipe</span>
        </h1>

        <p className="text-lg md:text-xl text-black mb-6">
          Find your perfect match today!
        </p>

        <div className="flex gap-4 justify-center mb-10">
          <Link to="/signup" className="btn btn-primary px-6">
            Sign Up
          </Link>
          <Link to="/login" className="btn btn-outline btn-primary px-6">
            Login
          </Link>
        </div>

        <p className="italic text-sm text-gray-700 mb-6">
          ❤️ Real connections start with a swipe...
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4 max-w-4xl w-full px-4">
          <div className="card bg-base-100 shadow-md rounded-xl p-4">
            <h3 className="card-title text-primary">Smart Matching</h3>
            <p className="text-sm">Our App suggests matches based on your interests and preferences.</p>
          </div>

          <div className="card bg-base-100 shadow-md rounded-xl p-4">
            <h3 className="card-title text-primary">Secure Chats</h3>
            <p className="text-sm">🥰 Enjoy private and safe messaging with verified users only.</p>
          </div>

          <div className="card bg-base-100 shadow-md rounded-xl p-4">
            <h3 className="card-title text-primary">Real Profiles</h3>
            <p className="text-sm">No bots. No spam. Only genuine people looking for love.</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;
