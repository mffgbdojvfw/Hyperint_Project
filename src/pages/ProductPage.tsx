


import { useState } from "react";

import ProductHero from "../components/ProductHero";
import SocialProof from "../components/SocialProof";
import TrustCounters from "../components/TrustCounters";
import ReviewGrid from "../components/ReviewGrid";

import ReviewAnalyticsButton from "../components/ReviewAnalyticsButton";
import ReviewAnalyticsModal from "../components/ReviewAnalyticsModal";

export default function ProductPage() {
  const [analyticsOpen, setAnalyticsOpen] = useState(false);

  return (
    <>
      <div className="bg-gray-50 overflow-visible p-0 m-0 w-full">

        {/* HERO */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <ProductHero />
        </section>

        {/* SOCIAL PROOF */}
        <section className="w-full mx-auto p-0 m-0 -mt-22">
          <SocialProof />
        </section>

        {/* TRUST COUNTERS */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <TrustCounters />
        </section>

        {/* REVIEWS */}
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-6 py-10">
            {/* Header row */}
            <div className="flex flex-col gap-8 items-center justify-center mb-10">
              <h2 className="text-3xl font-bold">
                Loved by Thousands ❤️
              </h2>

              <ReviewAnalyticsButton
                onClick={() => setAnalyticsOpen(true)}
              />
            </div>

            <ReviewGrid />
          </div>
        </section>
      </div>

      {/* ANALYTICS MODAL */}
      <ReviewAnalyticsModal
        open={analyticsOpen}
        onClose={() => setAnalyticsOpen(false)}
      />
    </>
  );
}
