import { howItWorksData } from "@/lib/constants/landingPageData";

const HowItWorksSection = () => {
  return (
    <section className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">How it works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {howItWorksData.map((data) => {
            return (
              <div key={data.id} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded flex items-center justify-center mx-auto mb-6">
                  {<data.icon className="text-blue-600" />}
                </div>
                <h3 className="text-xl font-semibold mb-4">{data.title}</h3>
                <p className="text-gray-600">{data.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
