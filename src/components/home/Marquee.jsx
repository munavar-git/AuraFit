const words = [
    "TRAIN HARD.",
    "MOVE WITH PURPOSE.",
    "NO LIMITS.",
    "BUILT DIFFERENT."
];

function Marquee() {
    return (
        <section
            className="overflow-hidden bg-[#000000] text-white border-y border-black/10 py-5 md:py-7"
            aria-label="AURAFIT brand values"
        >
            <div className="marquee-track flex w-max">

                {[0, 1].map(group => (

                    <div
                        key={group}
                        className="flex shrink-0 items-center"
                        aria-hidden={group === 1}
                    >

                        {words.map(word => (

                            <div
                                key={word}
                                className="flex items-center"
                            >

                                <span
                                    style={{
                                        fontFamily: "'Anton', Impact, sans-serif"
                                    }}
                                    className="text-3xl md:text-5xl whitespace-nowrap"
                                >
                                    {word}
                                </span>

                                <span
                                    className="text-3xl md:text-4xl mx-8 md:mx-12"
                                    aria-hidden="true"
                                />
                                    
                                

                            </div>

                        ))}

                    </div>

                ))}

            </div>
        </section>
    );
}

export default Marquee;