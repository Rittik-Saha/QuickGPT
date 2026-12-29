import React from "react";
import { useAppContext } from "../context/AppContext";

const Community = () => {
  const { publishedImages } = useAppContext();

  return (
    <div className="p-6 pt-12 max-md:pt-16 xl:px-12 2xl:px-20 w-full mx-auto h-full overflow-y-auto">
      <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-purple-100">
        Community Images
      </h2>

      {publishedImages.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {publishedImages.map((item, index) => (
            <a
              key={`${item.createdAt || "img"}-${index}`}
              href={item.imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group block rounded-lg overflow-hidden border border-gray-200 dark:border-purple-700 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <img
                src={item.imageUrl}
                alt={item.prompt || `Community creation by ${item.userName}`}
                className="w-full h-48 md:h-52 object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
              />
              <div className="absolute bottom-0 inset-x-0 text-xs bg-black/60 backdrop-blur text-white px-3 py-1.5 opacity-0 group-hover:opacity-100 transition duration-300">
                <p className="truncate font-medium">
                  Created by {item.userName}
                </p>
                {item.prompt && (
                  <p className="truncate text-[11px] text-gray-200">
                    {item.prompt}
                  </p>
                )}
              </div>
            </a>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 dark:text-purple-200 mt-10">
          No images available
        </p>
      )}
    </div>
  );
};

export default Community;
