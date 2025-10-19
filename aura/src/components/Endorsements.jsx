export default function Endorsements() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-lemon text-white mb-8 text-center">
        What People Are Saying
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          <p className="text-white/80 mb-4">
            "Aura has completely changed how I think about social media. Finally, a platform that values quality over quantity."
          </p>
          <p className="text-white/60 text-sm">- Sarah M.</p>
        </div>
        <div className="text-center">
          <p className="text-white/80 mb-4">
            "The endorsement system is brilliant. It's refreshing to see real growth metrics instead of vanity metrics."
          </p>
          <p className="text-white/60 text-sm">- Mike R.</p>
        </div>
        <div className="text-center">
          <p className="text-white/80 mb-4">
            "Finally, a social platform where your reputation actually means something. Highly recommend!"
          </p>
          <p className="text-white/60 text-sm">- Alex T.</p>
        </div>
      </div>
    </div>
  );
}

