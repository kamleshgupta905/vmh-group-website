import Link from "next/link";
import {
  BrainCircuit,
  ClipboardCheck,
  HeartPulse,
  UsersRound,
  Video,
} from "lucide-react";
import { recruitmentCapabilities, globalCoverage } from "./content";
import { Reveal } from "./motion";

const icons = [HeartPulse, UsersRound, BrainCircuit, Video, ClipboardCheck];

export function RecruitmentCapabilities({
  detailed = false,
}: {
  detailed?: boolean;
}) {
  return (
    <section
      id="specialist-recruitment"
      className="section recruitment-section"
    >
      <div className="wrap">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">
              PARTICIPANT RECRUITMENT &amp; PRIMARY DATA
            </p>
            <h2>
              Specialist audiences.
              <br />
              Research-ready participants.
            </h2>
          </div>
          <p>
            Recruitment and data collection support for research organisations
            and businesses, including AI-enabled research workflows.
          </p>
        </Reveal>
        <div className="recruitment-grid">
          {recruitmentCapabilities.map((capability, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={capability.id} delay={(index % 2) * 0.08}>
                <div
                  id={capability.id}
                  className={`recruitment-card ${index === 2 ? "ai-capability" : ""}`}
                >
                  <Icon aria-hidden="true" size={27} />
                  <h3>{capability.title}</h3>
                  <p>{capability.text}</p>
                  {detailed && (
                    <ul>
                      {capability.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="recruitment-coverage">
          <div>
            <p className="eyebrow">INTERNATIONAL RESEARCH SUPPORT</p>
            <h3>Global audience access</h3>
            <p>{globalCoverage}</p>
          </div>
          <div>
            <h3>Start with a pilot</h3>
            <p>
              Discuss a pilot project to evaluate recruitment quality,
              feasibility and delivery capabilities.
            </p>
            <Link href="/contact" className="button primary">
              Discuss a Pilot Project
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
