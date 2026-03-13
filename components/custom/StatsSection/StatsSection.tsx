import { statsData } from "@/lib/constants/landingPageData";

const StatsSection = () => {
  return (
    <section className="py-20 bg-blue-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((stat) => {
            return (
              <div key={stat.id} className="text-center mt-4">
                <div className="text-4xl font-bold text-blue-600! mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
