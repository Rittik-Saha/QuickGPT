import React, { useEffect, useState } from "react";
import { dummyPlans } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import Loading from "./Loading";

const Credits = () => {
  const { user, purchasePlan } = useAppContext();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setPlans(dummyPlans);
    setLoading(false);
  }, []);

  const handleBuy = (plan) => {
    const ok = purchasePlan(plan);
    if (ok) {
      setNotice(
        `Added ${plan.credits} credits from the ${plan.name} plan! (Demo checkout)`
      );
      setTimeout(() => setNotice(""), 4000);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="max-w-7xl w-full h-screen overflow-y-auto mx-auto px-4 sm:px-6 lg:px-8 py-12 max-md:pt-16">
      <h2 className="text-3xl font-semibold text-center mb-3 xl:mt-20 text-gray-800 dark:text-white">
        Credit Plans
      </h2>
      <p className="text-center text-sm text-gray-500 dark:text-purple-200 mb-8">
        Current balance:{" "}
        <span className="font-semibold text-purple-600 dark:text-purple-300">
          {user?.credits ?? 0} credits
        </span>
      </p>

      {notice && (
        <div className="max-w-lg mx-auto mb-6 px-4 py-2.5 rounded-md bg-green-50 dark:bg-green-900/30 border border-green-300 dark:border-green-700 text-green-800 dark:text-green-200 text-sm text-center">
          {notice}
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-8">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className={`border border-gray-200 dark:border-purple-700 rounded-lg shadow hover:shadow-lg transition-shadow p-6 min-w-72 flex flex-col ${
              plan._id === "pro"
                ? "bg-purple-50 dark:bg-purple-900"
                : "bg-white dark:bg-transparent"
            }`}
          >
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {plan.name}
              </h3>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-300 mb-4">
                ${plan.price}
                <span className="text-base font-normal text-gray-600 dark:text-purple-200">
                  {" "}
                  / {plan.credits} credits
                </span>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-700 dark:text-purple-200 space-y-1">
                {plan.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => handleBuy(plan)}
              className="mt-6 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-medium py-2 rounded transition-colors cursor-pointer"
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Credits;
