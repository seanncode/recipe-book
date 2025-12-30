function Search() {
  return (
    <>
      <div>
        <form action="" className="">
          <div className="flex justify-center">
            <input
              type="text"
              placeholder="Search recipes"
              className="w-1/3 px-5 py-2.5 bg-neutral-300 rounded-xl"
            />
            <button className="p-3 bg-neutral-500 rounded-2xl mx-2">
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-width="2"
                  d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Search;
