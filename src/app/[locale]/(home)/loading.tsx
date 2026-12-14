/** biome-ignore-all lint/suspicious/noArrayIndexKey: <explanation> */
const Loading = () => {
  return (
    <div className="mt-10 space-y-10">
      <div>
        <div className="h-7 w-40 rounded bg-gray-200 mb-5" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, key) => (
            <div
              key={key}
              className="rounded-lg border border-gray-200 bg-white overflow-hidden"
            >
              <div className="aspect-square bg-gray-200" />

              <div className="p-4 space-y-3">
                <div className="h-5 w-1/4 rounded bg-gray-200" />
                <div className="h-4 w-full rounded bg-gray-200" />
                <div className="flex justify-between">
                  <div className="h-7 w-1/3 rounded bg-gray-200" />
                  <div className="h-7 w-1/3 rounded bg-gray-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loading;
