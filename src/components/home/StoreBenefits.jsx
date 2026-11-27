const benefits = [
    {
        icon: "ri-truck-line",
        title: "DOORSTEP DELIVERY",
        description: "Delivered to your doorstep."
    },
    {
        icon: "ri-bank-card-line",
        title: "FLEXIBLE PAYMENTS",
        description: "Choose your payment method."
    },
    {
        icon: "ri-box-3-line",
        title: "ORDER TRACKING",
        description: "Stay updated on your orders."
    },
    {
        icon: "ri-heart-line",
        title: "SAVE YOUR FAVOURITES",
        description: "Build your personal wishlist."
    }
];

function StoreBenefits() {
    return (
        <section className="bg-[#FAF9F6] border-b border-gray-300">

            <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10">

                    {benefits.map((benefit, index) => (

                        <div
                            key={benefit.title}
                            className={`flex flex-col items-center text-center px-4 ${
                                index !== 0
                                    ? "lg:border-l lg:border-gray-300"
                                    : ""
                            }`}
                        >

                            <i className={`${benefit.icon} text-4xl mb-5`}></i>

                            <h3 className="text-xs font-bold tracking-wider">
                                {benefit.title}
                            </h3>

                            <p className="text-xs text-gray-500 leading-relaxed mt-3">
                                {benefit.description}
                            </p>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default StoreBenefits;