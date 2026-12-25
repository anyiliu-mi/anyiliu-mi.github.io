/**
 * The three active research programmes shown on /research.
 *
 * `desc` carries inline <strong> because the emphasis is on specific measured
 * quantities, and which quantity is emphasised is editorial, not structural.
 * Every figure in these descriptions is drawn from the papers or from the
 * published artifact's own evaluation output.
 */

export interface Paper {
  venue: string;
  year: string;
  title: string;
  authors: string;
  note?: string;
}

/**
 * One film. `films` is a list because a programme may one day show more than
 * one, but each currently shows exactly one.
 */
export interface Film {
  src: string;
  poster: string;
  caption: string;
  badge: string;
  credit?: string;
  /** set when the file carries a score, which makes the page offer a sound toggle */
  sound?: boolean;
}

export interface Project {
  idx: string;
  years: string;
  funder: string;
  title: string;
  films: Film[];
  desc: string;
  papers: Paper[];
}

const ME = '<strong class="me">A. Liu</strong>';

/**
 * The homepage film: "Above the Ashes", a short animated piece about a rescue
 * swarm that coordinates through one shared picture of the world — which is
 * exactly the control plane programme 01 attacks and defends. Shown only on
 * the homepage, not repeated on /research. It replaced the field flight of
 * the lab's own airframe in December 2026.
 *
 * The full 4K master is served as a GitHub release asset.
 */
export const homeFilm: Film = {
  src: "https://github.com/anyiliu-mi/anyiliu-mi.github.io/releases/download/above-the-ashes-lifeline-4k/Above-the-Ashes-Lifeline-4K-UHD-Overflight-Avenue.mp4",
  poster: "/media/p-ashes-lifeline-sunrise.jpg",
  caption: "Above the Ashes: Lifeline · a rescue swarm flying on one shared picture of the world",
  badge: "4K UHD &nbsp;·&nbsp; 2:29",
  credit: "Made by Anyi Liu in collaboration with Astra 6.3.",
};

export const projects: Project[] = [
  {
    idx: "01",
    years: "2025 — now",
    funder: "NASA #80NSSC20M0124",
    title: "Poisoning the shared-memory control plane of an LLM-driven UAV fleet",
    films: [
      {
        src: "/media/v-aeromind.mp4",
        poster: "/media/p-aeromind.jpg",
        caption: "logged PX4/Gazebo SITL · the shared store drawn above the world it describes",
        badge: "22.5 s &nbsp;·&nbsp; loop",
      },
    ],
    desc:
      "An LLM-driven fleet does not coordinate by talking to itself. It coordinates " +
      "through a typed shared store that every agent reads and treats as fact — and " +
      "that store, not the sensor, is the attack surface. A rogue ROS&nbsp;2 publisher " +
      "holding no credentials and no write authority injects " +
      "<strong>schema-valid, provenance-identical</strong> records through the fleet's " +
      "own trusted ingest path. The Supervisor does the rest: it reads a fabricated " +
      "contact as ground truth, issues a correct <strong>order_GOTO</strong>, and logs " +
      "<strong>rescue_confirmed</strong> over ground where nobody is standing — while " +
      "the survivor it should have reached is never dispatched at all. Real rescues " +
      "fall from <strong>2/2 to 1/2</strong>, the cross-agent fraction reaches " +
      "<strong>~97%</strong> at the largest fleet we test, and the fleet reports the " +
      "mission complete with <strong>no anomaly logged and zero write-authority " +
      "violations</strong>.",
    papers: [
      {
        venue: "AsiaCCS",
        year: "2027",
        title:
          "AeroMind: Poisoning the Shared-Memory Control Plane of an LLM-Driven Multi-UAV System",
        authors: `I. Odat, ${ME}, Y. Qiang, Y. Li`,
      },
      {
        venue: "ACM/IEEE",
        year: "SEC 2023",
        title:
          "Net-GPT: A LLM-Empowered Man-in-the-Middle Chatbot for Unmanned Aerial Vehicles",
        authors: `B. Piggott, S. Patil, G. Feng, et al., ${ME}`,
      },
    ],
  },
  {
    idx: "02",
    years: "2026",
    funder: "Oakland University URC",
    title: "When memory hurts: the agent's own history as the attacker's amplifier",
    films: [
      {
        src: "/media/v-memory.mp4",
        poster: "/media/p-memory.jpg",
        caption: "ReAct planner · four evidence channels · TTL memory",
        badge: "Loop &nbsp;·&nbsp; no audio",
      },
    ],
    desc:
      "Persistent memory is supposed to make a fleet smarter across missions. It also " +
      "makes it <strong>durably</strong> wrong. One stale observation, retained past " +
      "its usefulness, is re-retrieved as evidence for the next decision and the one " +
      "after it — so the planner's own history performs the amplification an attacker " +
      "would otherwise have to pay for. Worse, corroboration does not save you: " +
      "multi-sensor agreement counts <strong>reported identities</strong> rather than " +
      "authenticated feeds, so a single compromised channel manufactures as many " +
      "independent-looking witnesses as the threshold demands.",
    papers: [
      {
        venue: "IEEE",
        year: "ICMLA 2026",
        title:
          "When Memory Hurts: Amplifying Mission-Channel Attacks in LLM-Driven UAV Agents",
        authors: `I. Odat, H. Tawayha, ${ME}`,
      },
    ],
  },
  {
    idx: "03",
    years: "2024 — now",
    funder: "MSU Innovation Center ADVANCE",
    title: "DRONEFLY: a world model for testing autonomy under contest",
    films: [
      {
        src: "/media/v-dronefly.mp4",
        poster: "/media/p-dronefly.jpg",
        caption: "Gazebo + ODE · annotations projected from the flight log",
        badge: "Loop &nbsp;·&nbsp; no audio",
      },
    ],
    desc:
      "A closed-loop simulator where a defence is measured rather than argued about. " +
      "A five-aircraft cohort flying assigned survey lanes against eight unregistered " +
      "aircraft, Kalman world models over a shared track store, Gazebo and ODE for the " +
      "physics. The adversary is swapped in at runtime, the research code is never " +
      "edited, and both arms are handed the same seed. The uncomfortable results are " +
      "the useful ones — against the obvious forgery the plausibility gate rejects " +
      "everything, and against a <strong>plausible</strong> one it rejects " +
      "<strong>0.1%</strong>, whether the gate is switched on or off. That gap is the " +
      "whole argument for binding trust to authenticated identity instead of to how " +
      "reasonable a record looks.",
    papers: [
      {
        venue: "IEEE",
        year: "ICCCN 2024",
        title:
          "Areo-LLM: A Distributed Framework for Secure UAV Communication and Intelligent Decision-Making",
        authors: `B. Dharmalingam, B. Piggott, G. Feng, R. Mukherjee, ${ME}`,
      },
      {
        venue: "IEEE",
        year: "TIFS 2019",
        title: "LiveForen: Ensuring Live Forensic Integrity in the Cloud",
        authors: `${ME}, H. Fu, Y. Hong, J. Liu, Y. Li`,
      },
    ],
  },
];
