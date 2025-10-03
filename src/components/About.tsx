export default function About() {
  return (
    <section id="about" className="py-16 container-custom">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div data-aos="fade-right">
          <h2 className="font-bold text-3xl mb-3">About us</h2>
          <p className="text-[#737373] max-w-lg">
            Our passion for exceptional craftsmanship drives us to curate the
            best pieces for every room in your house.
          </p>
        </div>
        <button
          className="bg-[#254d4d] text-white px-4 py-2 rounded"
          data-aos="zoom-in"
        >
          Learn More
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="grid grid-rows-2 gap-6" data-aos="fade-up">
          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4">
              <h3 className="text-3xl font-bold text-primary">1.</h3>
              <h4 className="text-xl font-semibold text-primary">Who we are</h4>
              <p className="text-text-light">
                You get a 2-week free trial to kickstart smart tries. We want
                you to succeed.
              </p>
            </div>

            <div className="p-4">
              <h3 className="text-3xl font-bold text-primary">2.</h3>
              <h4 className="text-xl font-semibold text-primary">
                What do we do
              </h4>
              <p className="text-text-light">
                We give you a free course that guides you through the process.
              </p>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4">
              <h3 className="text-3xl font-bold text-primary">3.</h3>
              <h4 className="text-xl font-semibold text-primary">
                How do we help
              </h4>
              <p className="text-text-light">
                Use our multimedia lectures, videos, and coaching sessions.
              </p>
            </div>

            <div className="p-4">
              <h3 className="text-3xl font-bold text-primary">4.</h3>
              <h4 className="text-xl font-semibold text-primary">
                Create success story
              </h4>
              <p className="text-text-light">
                With access to online learning resources, anyone can transform.
              </p>
            </div>
          </div>
        </div>

        {/* Image second (now right side) */}
        <div className="overflow-hidden" data-aos="fade-left">
          <img src="/assets/about.png" alt="about" />
        </div>
      </div>
    </section>
  );
}
