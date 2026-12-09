import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import logo from "@/assets/cerbere-logo.jpeg";

export const Route = createFileRoute("/blog/physical-ai-data-trust")({
  head: () => ({
    meta: [
      { title: "Physical AI Has a Data Trust Problem | Cerbere AG" },
      {
        name: "description",
        content:
          "As robots move into the real world, the integrity, privacy and provenance of their training data need to become verifiable.",
      },
      { property: "og:title", content: "Physical AI Has a Data Trust Problem" },
      { property: "og:description", content: "Why robotic training datasets need verifiable integrity, privacy inspection and provenance." },
      { property: "og:type", content: "article" },
      {
        property: "og:url",
        content: "https://www.cerbereag.site/blog/physical-ai-data-trust",
      },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Post,
});

const LETHE = "https://github.com/chrismsmr-celcom/lethe";

function Post() {
  return (
    <div className="bg-ink text-paper">
      <header className="sticky top-0 z-50 border-b border-line-black bg-ink/85 backdrop-blur-md">
        <div className="wrap flex h-[68px] items-center justify-between">
          <a href="/" className="flex items-center gap-2.5 font-mono text-[17px] font-bold">
            <img src={logo} alt="Cerbere AG logo" className="size-8 shrink-0 border border-amber/40 object-cover" />
            <span>CERBERE<span className="text-amber">&nbsp;AG</span></span>
          </a>
          <Link to="/blog" className="font-mono text-sm text-paper/70 transition-colors hover:text-amber">
            ← Blog
          </Link>
        </div>
      </header>

      <article className="wrap max-w-[720px] py-20 md:py-24">
        <Reveal>
          <span className="eyebrow">physical ai · data infrastructure</span>
          <h1 className="mt-3 text-[clamp(30px,4.6vw,44px)] leading-[1.12]">
            Physical AI Has a Data Trust Problem. We're Building Lethe to Address It.
          </h1>
          <p className="mt-4 max-w-xl text-[17px] text-paper/70">
            As robots move from controlled laboratories into the physical world, the integrity,
            privacy and provenance of their training data become increasingly important.
          </p>
          <p className="mt-5 font-mono text-[12.5px] text-paper/40">December 9, 2026 · engineering perspective</p>
        </Reveal>

        <Reveal className="mt-10 space-y-5 text-paper/80">
          <p>Artificial intelligence is entering a new phase. Robots are learning to manipulate objects, navigate environments, perform repetitive tasks and collaborate with humans. This is the rise of Physical AI.</p>
          <p>But behind every capable robotic system is something that receives far less attention: data. The quality of a robot's training data matters, but so do its integrity, privacy risks and provenance.</p>
          <p>Collecting more data does not automatically mean collecting trustworthy data.</p>
        </Reveal>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">The data behind intelligent robots</h2>
        <p className="mt-4 text-paper/80">Robotic datasets can contain video recordings, depth and camera observations, joint positions, trajectories, IMU measurements, human demonstrations, teleoperation sessions, audio and metadata describing individual episodes.</p>
        <p className="mt-4 text-paper/80">Imagine purchasing thousands of demonstrations for a training pipeline. The files are readable and technically compatible. But has the dataset changed since it was collected? Do recordings expose people, license plates or private screens? What inspection was actually performed? Can another organization independently verify the evidence?</p>
        <p className="mt-4 text-paper/80">A dataset can be technically valid while still presenting serious integrity, privacy or provenance risks.</p>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">The missing layer: dataset trust</h2>
        <p className="mt-4 text-paper/80">A file hash helps establish whether a file has changed. A cryptographic signature can establish that a particular key signed a record. A privacy scanner can identify certain risks in the content it inspects. None of these mechanisms alone establishes complete trust.</p>
        <p className="mt-4 text-paper/80">What is needed is a layer that combines these capabilities into evidence that can be independently checked.</p>

        <Reveal className="mt-10 border-l-2 border-amber bg-black/20 p-6">
          <p className="font-mono text-[15px] text-paper">Verify the data <span className="text-amber">before</span> you train the robot.</p>
        </Reveal>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">Introducing Lethe</h2>
        <p className="mt-4 text-paper/80">Lethe is an independent open-source project building a cryptographic passport for robotic datasets. Its objective is to make Physical AI datasets easier to inspect, verify and assess before they enter training pipelines.</p>
        <p className="mt-4 text-paper/80">It follows a local-first approach: dataset owners should be able to inspect their data and generate signed evidence without being required to upload sensitive datasets to an external service.</p>

        <h2 className="mt-12 text-xl">1. Dataset integrity</h2>
        <p className="mt-3 text-paper/80">Lethe currently uses SHA-256 hashing and Ed25519 signatures to produce verifiable evidence about dataset files. Its passport can be checked against a supplied public key and the signed file inventory.</p>
        <p className="mt-3 text-paper/80">The next engineering challenge is scale. We are working toward streaming inventory generation, Merkle trees and lightweight inclusion proofs, so a verifier can check an individual episode without downloading and re-hashing an entire dataset.</p>

        <h2 className="mt-12 text-xl">2. Privacy inspection</h2>
        <p className="mt-3 text-paper/80">Robotic datasets can expose faces, license plates, private screens, location information and conversations. Lethe has an initial inspection capability, including sampled video-frame analysis and metadata checks. That is a starting point, not comprehensive privacy coverage.</p>
        <p className="mt-3 text-paper/80">The roadmap includes OCR, license-plate detection and optional audio transcription. Inspection reports must make sampling and coverage limits explicit. A dataset that was only partially inspected must never be presented as completely clean.</p>

        <h2 className="mt-12 text-xl">3. Verifiable provenance</h2>
        <p className="mt-3 text-paper/80">Knowing that a dataset has not changed is different from knowing where it came from. Lethe records signed declarations supplied by dataset providers. We are exploring trusted signer identities and optional RFC 3161 timestamps.</p>
        <p className="mt-3 text-paper/80">A timestamp can help establish that a signed record existed by a particular time. It does not prove when the data was collected, nor does a signature by itself prove the legal identity of its owner. Those distinctions must remain explicit.</p>

        <h2 className="mt-12 text-xl">4. Interoperability</h2>
        <p className="mt-3 text-paper/80">Trust infrastructure should not create another isolated ecosystem. We are exploring compatibility with standards such as C2PA and W3C Verifiable Credentials, so evidence can eventually be consumed by external audit systems, dataset marketplaces and robotics pipelines.</p>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">Why local-first matters</h2>
        <p className="mt-4 text-paper/80">Physical AI teams may work with sensitive industrial environments, private homes, healthcare facilities or proprietary demonstrations. Uploading entire datasets to an external verification service is not always acceptable.</p>
        <p className="mt-4 text-paper/80">A local-first architecture lets an organization retain control of its data while producing evidence that can be independently checked. Verification should not depend on trusting a particular cloud provider.</p>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">What Lethe is not</h2>
        <p className="mt-4 text-paper/80">Lethe is not a robotics operating system and it does not train robotic models. It does not guarantee that a dataset is legally compliant. It does not prove that a recording represents a genuine physical event simply because a signature is valid.</p>
        <p className="mt-4 text-paper/80">Cryptography has limits. A valid signature proves control of a signing key; it does not automatically prove consent, legal identity, or the truthfulness of provider declarations. The goal is to make available evidence stronger, more transparent and easier to verify.</p>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">The road ahead</h2>
        <p className="mt-4 text-paper/80">Lethe is still early, and significant engineering work remains. Our immediate priorities are:</p>
        <div className="mt-5 space-y-3">
          {[
            "Streaming inventory and Merkle-based dataset integrity.",
            "Broader multimodal privacy inspection with explicit coverage reporting.",
            "Trusted provenance and timestamp verification.",
            "Interoperability with external standards and more robotic dataset formats.",
          ].map((item) => (
            <div key={item} className="flex gap-4 border-b border-line-black py-3 last:border-b-0">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
              <p className="text-[14.5px] text-paper/70">{item}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-paper/80">The objective is to validate these capabilities against real robotic datasets and make Lethe useful inside existing engineering workflows—not just synthetic demonstrations.</p>

        <h2 className="mt-16 border-t border-line-black pt-8 text-2xl">A different way to think about Physical AI infrastructure</h2>
        <p className="mt-4 text-paper/80">The industry is investing heavily in better robots, better models and larger datasets. That investment is necessary. But as Physical AI becomes more commercially important, the ability to demonstrate the integrity and provenance of training data will become increasingly valuable.</p>
        <p className="mt-4 text-paper/80">We should not only ask whether a robot was trained successfully. We should also ask whether the data used to train it can be inspected and independently verified.</p>
        <p className="mt-6 text-paper"><strong>That is the infrastructure problem we want to solve.</strong></p>

        <div className="mt-16 border-t border-line-black pt-8">
          <p className="text-sm text-paper/60">Lethe is developed as a separate open-source project.</p>
          <a href={LETHE} target="_blank" rel="noopener" className="mt-4 inline-flex items-center rounded-sm border border-line-black px-4 py-2.5 font-mono text-sm transition-colors hover:border-amber hover:text-amber">
            Explore Lethe on GitHub →
          </a>
        </div>
      </article>

      <footer className="border-t border-line-black bg-cream py-10 text-coal">
        <div className="wrap flex flex-wrap items-center justify-between gap-3.5">
          <a href="/blog" className="font-mono text-[13px] opacity-75 hover:opacity-100">← All articles</a>
          <div className="font-mono text-[12.5px] opacity-65">© 2026 Cerbere AG. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
