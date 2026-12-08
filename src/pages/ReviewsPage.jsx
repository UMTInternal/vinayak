import Seo from '../components/Seo';
import { PageHero, CtaBand } from '../components/sections/Common';
import Reviews from '../components/sections/Reviews';

export default function ReviewsPage() {
  return (
    <>
      <Seo
        title="Customer Reviews"
        description="Read what families and businesses in Indore say about moving with Vinayak Relocation Packers and Movers."
        path="/reviews"
      />
      <PageHero
        eyebrow="Reviews"
        title="What our clients say"
        text="Thousands of families and businesses have trusted us with their move. Here's what a few of them said."
        crumbs={[{ label: 'Reviews' }]}
      />
      <section className="section section--tint">
        <div className="wrap">
          <Reviews />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
