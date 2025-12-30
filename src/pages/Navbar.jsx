import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <>
      <nav className="w-full p-7 z-20 sticky backdrop-blur">
        <div className="flex justify-between p-4">
          <h3 className="font-bold text-xl text-slate-800">ResepKita</h3>

          <div className="flex gap-8 uppercase font-semibold text-slate-800">
            <NavLink className="hover:font-bold" to="/">
              Home
            </NavLink>
            <NavLink className="hover:font-bold" to="/">
              Recipes
            </NavLink>
            <NavLink className="hover:font-bold" to="/">
              Categories
            </NavLink>
            <NavLink className="hover:font-bold" to="/">
              Favorites
            </NavLink>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
