import Typewriter from "typewriter-effect";
import Search from "../components/Search";

function HomePage() {
  return (
    <>
      <section
        className="min-h-screen w-full bg-cover"
        style={{ backgroundImage: "url('/img/HomePage2.jpg')" }}
      >
        <div className="container pt-48">
          <h1 className="font-semibold text-center text-3xl text-slate-100 ">
            Discover Simple & Delicious Recipes
          </h1>

          <h3 className="text-5xl py-4 font-bold text-center text-slate-100">
            <Typewriter
              options={{
                strings: [
                  "Find the recipe you want here",
                  "Cook like a professional",
                ],
                autoStart: true,
                loop: true,
                delay: 75,
              }}
            />
          </h3>
          <Search />

          <div className="mt-36"></div>
          <h3 className="text-center font-medium text-3xl text-slate-300 ">
            Resep Unggulan
          </h3>
        </div>
      </section>
    </>
  );
}

export default HomePage;
