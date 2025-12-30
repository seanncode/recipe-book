/* eslint-disable no-unused-vars */
import recipesData from "../data/resep.json";

function RecipesGrid() {
  return (
    <>
      <div>
        <div className="grid grid-rows-3 grid-flow-col gap-4">
          <div classN="row-span-3 ...">01</div>
          <div classN="col-span-2 ...">02</div>
          <div classN="row-span-2 col-span-2 ...">03</div>
        </div>
      </div>
    </>
  );
}

export default RecipesGrid;
