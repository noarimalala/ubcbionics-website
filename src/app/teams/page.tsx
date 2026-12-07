"use client";

import Image from "next/image";
import Member from "../components/Member";
import BLANK_PICTURE from "../assets/headshots-old/blank.jpg";
import TeamPhoto from "../assets/team-photo-2.png";

// -- Admin --
import SashaSabourin from "../assets/headshots-old/Sasha Sabourin.jpg";
import JackieChen from "../assets/headshots-new/jackie_2026.jpg";
import NaviTatipelli from "../assets/headshots-new/Navi_Tatipelli.jpg";
import Veronique from "../assets/headshots-new/Veronique_2026.jpg";

// -- Analytics --
import LeticiaCid from "../assets/headshots-old/Leticia Cid.jpg";
import AishwaryaJathan from "../assets/headshots-new/aishu_2026.jpg";
import ThanaphumiKunuthai from "../assets/headshots-new/thanaphumi_2026.jpg";
import FarrelWahyudi from "../assets/headshots-new/farrel_2026.jpg";
import SarahYu from "../assets/headshots-new/Sarah_Yu_2026.jpg";
import NigelGolec from "../assets/headshots-new/Nigel_Golec.jpg";

// -- Electrical --
import EhinomenItua from "../assets/headshots-new/ehi_2026.jpg";
import TakuyaHaji from "../assets/headshots-new/takuya_2026.jpg";
import LeiaChen from "../assets/headshots-new/leia_2026.jpg";
import DerekWei from "../assets/headshots-new/derek_2026.jpg";
import OwenGill from "../assets/headshots-new/OwenGill.png";
import RetterMa from "../assets/headshots-new/Retter_Ma.png";
import AndreasMendezCadrin from "../assets/headshots-new/Andreas_Mendez-Cadrin.png";
import PremKhanvilkar from "../assets/headshots-new/PremKhanvilkar.png";
import IsabellaTai from "../assets/headshots-new/IsabellaTai.jpg";

// -- Mechanical --
import KaylieChen from "../assets/headshots-new/kaylie_2026.jpg";
import KiwiChen from "../assets/headshots-new/kiwi_2026.jpg";
import AnnaKoh from "../assets/headshots-new/anna_2026.jpg";
import AdamWerstiuk from "../assets/headshots-new/Adam_Werstiuk.jpg";
import MarieElise from "../assets/headshots-new/Marie-Elise_2026.webp";
import SashaWinerTakabatake from "../assets/headshots-new/Sasha_Winer-Takabatake.png";

// -- Advisors --
import EmilyFlaschner from "../assets/headshots-old/Emily Flaschner.jpg";
import ManuMadhav from "../assets/headshots-old/Manu Madhav.jpg";
import JohnMadden from "../assets/headshots-old/John Madden.jpg";
import FraserDouglas from "../assets/headshots-old/Fraser Douglas.jpg";
import XiaoliangJin from "../assets/headshots-old/Xiaoliang Jin.jpg";

const Captains = [
  { imageSrc: SashaSabourin, name: "Sasha Sabourin", description: "Co-Captain", link: "https://www.linkedin.com/in/sasha-sabourin/" },
  { imageSrc: JackieChen, name: "Jackie Chen", description: "Co-Captain", link: "https://www.linkedin.com/in/jackielchen", bio: "I like cars" },
];

const Admin = [
  { imageSrc: NaviTatipelli, name: "Vaishnavi Tatipelli", description: "Lead", link: "https://www.linkedin.com/in/vaishnavi-tatipelli-814048189/" },
  { imageSrc: BLANK_PICTURE, name: "Joshua Wong", link: "www.linkedin.com/in/joshuaw9/" },
  { imageSrc: Veronique, name: "Véronique Razafimiandrisoa", link: "https://www.linkedin.com/in/noarimalala/" },
];

const Analytics = [
  { imageSrc: LeticiaCid, name: "Leticia Cid", description: "Lead", link: "https://www.linkedin.com/in/leticia-cid/", bio: "I like brains and computers (and puffins)" },
  { imageSrc: SarahYu, name: "Sarah Yu", description: "Lead", link: "https://www.linkedin.com/in/sarahjxyu/" },
  { imageSrc: AishwaryaJathan, name: "Aishwarya Jathan", link:"https://www.linkedin.com/in/aishwarya-aishu-jathan-398740304/" },
  { imageSrc: NigelGolec, name: "Nigel Golec" },
  { imageSrc: ThanaphumiKunuthai, name: "Thanaphumi Kunuthai", link: "https://www.linkedin.com/in/thanaphumi-kunuthai/" },
  { imageSrc: FarrelWahyudi, name: "Farrel Wahyudi", link: "https://www.linkedin.com/in/farrel-aryo-wahyudi-645133205/" },
];

const Electrical = [
  { imageSrc: AndreasMendezCadrin, name: "Andreas Mendez-Cadrin", description: "Lead", link: "https://www.linkedin.com/in/andreasmendezcadrin/" },
  { imageSrc: DerekWei, name: "Derek Wei", description: "Lead", link: "https://www.linkedin.com/in/derek-jialong-wei/" },
  { imageSrc: EhinomenItua, name: "Ehinomen Itua", link: "https://www.linkedin.com/in/ehi-itua/" },
  { imageSrc: TakuyaHaji, name: "Takuya Haji", link: "https://www.linkedin.com/in/takuya-haji/" },
  { imageSrc: LeiaChen, name: "Leia Chen", link: "https://www.linkedin.com/in/leiahjchen/" },
  
  { imageSrc: OwenGill, name: "Owen Gill", link: "https://www.linkedin.com/in/owen-gill/" },
  { imageSrc: RetterMa, name:"Retter Ma", link: "https://www.linkedin.com/in/retter-ma-03314a2b6/"},
  { imageSrc: PremKhanvilkar, name: "Prem Khanvilkar", link: "https://www.linkedin.com/in/premkhanvilkar14/"},
  { imageSrc: IsabellaTai, name: "Isabella Tai", link: "https://www.linkedin.com/in/isabellatai/" },
];

const Mechanical = [
  { imageSrc: KiwiChen, name: "Kiwi Chen", description: "Lead", link: "https://www.linkedin.com/in/kiwichen", bio: "I like Gundam and volleyball" },
  { imageSrc: KaylieChen, name: "Kaylie Chen", description: "Lead", link: "https://www.linkedin.com/in/kayliecjy", bio: "I am a matcha latte enthusiast" },
  { imageSrc: AnnaKoh, name: "Anna Koh", link: "https://www.linkedin.com/in/annakoh15/", bio: "I like skiing" },
  { imageSrc: AdamWerstiuk, name: "Adam Werstiuk", link: "https://www.linkedin.com/in/adamwerstiuk/" },
  { imageSrc: BLANK_PICTURE, name: "Mayth Al-Rifai"},
  { imageSrc: SashaWinerTakabatake, name: "Sasha Winer-Takabatake", link: "https://www.linkedin.com/in/sasha-winer-takabatake-644608383/" },
  { imageSrc: MarieElise, name: "Marie-Elise Cernelev" },
];

const Advisors = [
  { imageSrc: EmilyFlaschner, name: "Emily Flaschner", description: "Undergraduate Advisor (SBME)" },
  { imageSrc: ManuMadhav, name: "Manu Madhav", description: "Faculty Advisor (SBME)" },
  { imageSrc: JohnMadden, name: "John Madden", description: "Faculty Advisor (ECE)" },
  { imageSrc: FraserDouglas, name: "Fraser Douglas", description: "Graduate Advisor (SBME)" },
  { imageSrc: XiaoliangJin, name: "Xiaoliang Jin", description: "Faculty Advisor (MECH)" },
];

const Teams = () => {
  return (
    <main className="relative flex flex-col items-center justify-center space-y-8">
      {/* Full-page Section */}
      <section className="relative w-full h-screen">
        <Image 
          src={TeamPhoto} 
          alt="Team Photo" 
          layout="fill"
          objectFit="cover"
          className="z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white opacity-100 z-10" style={{background: 'linear-gradient(to bottom, transparent 60%, rgba(255, 255, 255, 0.8) 80%, white 100%)'}} />
      </section>

      {/* Captains Section */}
      <section className="w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-24 place-items-center">
          {Captains.map((member, index) => (
            <Member
              key={index}
              imageSrc={member.imageSrc}
              name={member.name}
              description={member.description}
              link={member.link}
              bio={member.bio}
            />
          ))}
        </div>
      </section>

      {/* Admin Section */}
      <section className="w-full max-w-5xl">
        <h2 className="text-4xl text-center mb-4">Admin</h2>
        <div className="mb-8 items-center justify-center">
          <p className="text-lg font-light text-center px-4">
          The administrative subteam is responsible for overseeing all the team&apos;s logistics, including finances, sponsorship, public relations, content creation, and more. We&apos;re responsible for everything from tracking the annual budget to engaging in community outreach, and we also handle the development of this website. You can often find us on all our social media platforms or at team events we&apos;ve organized! 
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-24 place-items-center">
          {Admin.map((member, index) => (
            <Member
              key={index}
              imageSrc={member.imageSrc}
              name={member.name}
              description={member.description}
              link={member.link}
              bio={member.bio}
            />
          ))}
        </div>
      </section>

      {/* Analytics Section */}
      <section className="w-full max-w-5xl">
        <h2 className="text-4xl text-center mb-4">Analytics</h2>
        <div className="mb-8 items-center justify-center">
          <p className="text-lg font-light text-center px-4">
          The analytics subteam uses data science and machine learning to improve the functionality of our current projects. For GRASP, we are focused on using computer vision (CV) to optimize the prosthetic arm&apos;s grips. For NERV, we are mainly focusing on EEG data analysis. Generally, our work includes programming with Python and performing data analysis on sensor information like EMG, FSR, EEG, etc.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-24 place-items-center">
          {Analytics.map((member, index) => (
            <Member
              key={index}
              imageSrc={member.imageSrc}
              name={member.name}
              description={member.description}
              link={member.link}
              bio={member.bio}
            />
          ))}
        </div>
      </section>

      {/* Electrical Section */}
      <section className="w-full max-w-5xl">
        <h2 className="text-4xl text-center mb-4">Electrical</h2>
        <div className="mb-8 items-center justify-center">
          <p className="text-lg font-light text-center px-4">
          The electrical subteam focuses on developing and engineering the underlying infrastructure that spans from actuating the intended motion of the pilot to making sure the battery delivers energy; and everything in between! In the past, we&apos;ve worked on creating our own custom muscle sensor to convert electric signals in your arm to signals that our processor can read. We coordinate with the subteams to make sure that the arm and hand movement are as seamless as possible.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-24 place-items-center">
          {Electrical.map((member, index) => (
            <Member
              key={index}
              imageSrc={member.imageSrc}
              name={member.name}
              description={member.description}
              link={member.link}
              bio={member.bio}
            />
          ))}
        </div>
      </section>

      {/* Mechanical Section */}
      <section className="w-full max-w-5xl">
        <h2 className="text-4xl text-center mb-4">Mechanical</h2>
        <div className="mb-8 items-center justify-center">
          <p className="text-lg font-light text-center px-4">
          The mechanical subteam is responsible for the structural design of the projects and modeling the devices on CAD software. We research and develop mechanical designs via the engineering design process, prototyping, and use of SolidWorks. Additionally, we&apos;re responsible for the printing and assembly of the GRASP project, and are currently helping out with the headset for the NERV project.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-24 place-items-center">
        {Mechanical.map((member, index) => (
            <Member
              key={index}
              imageSrc={member.imageSrc}
              name={member.name}
              description={member.description}
              link={member.link}
              bio={member.bio}
            />
          ))}
        </div>
      </section>

      {/* Advisors Section */}
      <section className="w-full max-w-5xl">
        <h2 className="text-4xl text-center mb-4">Advisors</h2>
        <div className="mb-8 items-center justify-center">
          <p className="text-lg font-light text-center px-4">
          Our advisors offer invaluable guidance and support, helping us make informed decisions and ensuring that we stay aligned with our goals.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-24 place-items-center">
          {Advisors.map((member, index) => (
            <Member
              key={index}
              imageSrc={member.imageSrc}
              name={member.name}
              description={member.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Teams;