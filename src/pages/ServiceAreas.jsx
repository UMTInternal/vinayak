import Seo from '../components/Seo';
import Icon from '../components/Icon';
import { PageHero, SectionHead, CtaBand } from '../components/sections/Common';
import Areas from '../components/sections/Areas';
import { MapEmbed } from '../components/sections/ContactBlock';
import { company } from '../data/site';

const regions = [
  { icon: 'pin', title: 'Local Indore moves', text: 'Every locality from Rau and Bhawarkua to Vijay Nagar, Nipania and the Super Corridor.' },
  { icon: 'factory', title: 'Industrial belt', text: 'Pithampur, Mhow, Dewas Road and the industrial areas around Indore.' },
  { icon: 'truck', title: 'Bhopal, interstate & Pan-India', text: 'Door-to-door moves from Indore to Bhopal, Bangalore, Mumbai, Delhi, Pune, Hyderabad and other major cities.' },
];

export default function ServiceAreas() {
  return (
    <>
      <Seo
        title="Packers and Movers to Bhopal from Indore"
        description="Looking for packers and movers to Bhopal from Indore? Vinayak Relocation offers household, office and vehicle shifting from Indore to Bhopal and across India."
        path="/service-areas"
      />
      <PageHero
        eyebrow="Service areas"
        title="Packers and Movers to Bhopal from Indore"
        text="Based in Rau, Indore, we handle local moves across Indore and offer door-to-door packers and movers services to Bhopal and destinations across India."
        crumbs={[{ label: 'Service areas' }]}
      />
      <section className="section">
        <div className="wrap">
          <SectionHead center eyebrow="Coverage" title="Local, regional and nationwide" />
          <div className="grid-3">
            {regions.map((r) => (
              <div className="card reveal" key={r.title}>
                <span className="why__ic"><Icon name={r.icon} /></span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Areas title="Find your locality" showCta={false} />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Headquarters" title="Visit our office in Rau" text={company.address} />
          <MapEmbed />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
