// ======================================================
// Home Page – Not Your College
// ------------------------------------------------------
// Goal:
// - Clear, honest positioning (not salesy, not flashy)
// - Balanced hero layout (text + real YouTube content)
// - One unified visual system (no random gradients)
// - Clean, readable code for collaboration
// ======================================================

import Navbar from "../components/Navbar";

// Local video thumbnails (screenshots)
import vid1 from "../assets/vid01.png";
import vid2 from "../assets/vid02.png";
import vid3 from "../assets/vid03.png";

const Home = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0e0f11 ]
 text-white">

      {/* ======================================================
         Background Atmosphere
         - Decorative only
         - pointer-events disabled to avoid interaction bugs
      ====================================================== */}

      {/* Warm tone blob (adds depth, not attention) */}
      <div
        className="absolute top-[18%] left-[-15%] w-[420px] h-[420px]
        rounded-full bg-[#abcf2b97] blur-[160px] opacity-35
        pointer-events-none"
      ></div>

      {/* Cool tone blob (balances warmth) */}
      <div
        className="absolute bottom-[12%] right-[-18%] w-[480px] h-[480px]
        rounded-full bg-[#0F2F2A] blur-[180px] opacity-40
        pointer-events-none"
      ></div>

      {/* ======================================================
         Unified Brand Gradient
         - Same color language on left & right
         - Creates one single visual canvas
      ====================================================== */}
     <div
  className="absolute inset-0 pointer-events-none
  bg-[radial-gradient(circle_at_22%_45%,rgba(199,240,0,0.18),transparent_50%),
      radial-gradient(circle_at_78%_50%,rgba(199,240,0,0.18),transparent_50%)]"
></div>


      {/* Subtle dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/70 pointer-events-none"></div>

      {/* Grain texture (very subtle, premium feel) */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none
        bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22140%22 height=%22140%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22/%3E%3C/filter%3E%3Crect width=%22140%22 height=%22140%22 filter=%22url(%23n)%22 opacity=%220.3%22/%3E%3C/svg%3E')]"
      ></div>

      {/* ======================================================
         Navigation
      ====================================================== */}
      <Navbar />

      {/* ======================================================
         Hero Layout
         Left  : Message & CTA
         Right : Real video previews
      ====================================================== */}

      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-24 flex flex-col md:flex-row gap-16">
      
        {/* ================= LEFT : CORE MESSAGE ================= */}
        <div className="md:w-[60%] relative">
          <div className="relative p-5 backdrop-blur-[1px]">
            

            <h1 className="text-4xl md:text-6xl leading-tight font-medium">
              College gives structure,
              <span className="ml-2 text-[#C7F000]">
                we talk about direction.
              </span>
            </h1>

            <p className="mt-6 text-gray-300 max-w-md leading-relaxed">
              Honest conversations about college, confusion,
              pressure and real choices.
              <br />
              No motivation. No selling.
            </p>

            {/* Minimal CTA – not a button, intentional */}
            <a
              href="https://www.youtube.com/@notyourcollege"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-10 text-sm font-medium
              text-white border-b border-white/40
              hover:text-[#C7F000] hover:border-[#C7F000]
              transition"
            >
              Watch on YouTube →
            </a>
          </div>
        </div>

        {/* ================= RIGHT : VIDEO PREVIEWS ================= */}
        <div className="md:w-[40%] relative h-[460px] hidden md:block">

          <VideoCard
            image={vid1}
            link="https://youtu.be/18FwNuDZ2ks"
            top="20"
            left="70"
          />

          <VideoCard
            image={vid2}
            link="https://youtu.be/AQo3joOnPuE"
            top="140"
            left="10"
          />

          <VideoCard
            image={vid3}
            link="https://youtu.be/Jmgpw6B-DsQ"
            top="260"
            left="90"
          />

        </div>
      </main>
      {/* Visual continuation hint */}
<div className="mt-24 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

    </section>
  );
};

export default Home;

// ======================================================
// VideoCard Component
// - Shows real content (no placeholders)
// - Click opens YouTube in new tab
// - Used only for previews, not embeds
// ======================================================
const VideoCard = ({ image, link, top, left }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute rounded-xl overflow-hidden
      shadow-lg shadow-black/40
      hover:scale-[1.04] hover:-translate-y-1 transition"
      style={{
        top: `${top}px`,
        left: `${left}px`,
        width: "260px",
        height: "150px",
      }}
    >
      {/* Thumbnail */}
      <img
        src={image}
        alt="YouTube video preview"
        className="w-full h-full object-cover"
      />

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Play indicator */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white text-3xl">▶</span>
      </div>
    </a>
  );
};
